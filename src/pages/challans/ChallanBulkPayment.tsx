import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import { createPaymentOrder, verifyPayment } from 'services/payment.service';
import { toast } from 'react-toastify';
import { calculatePaymentFees } from 'services/challans.service';
import { applyCoupon, fetchCoupons } from 'services/coupons.service';

interface LocationState {
  vehicleNumber?: string;
  phoneNumber?: string;
  selectedIds?: string[];
  challans?: any[];
}

const ChallanBulkPayment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state || {}) as LocationState;
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const challans = state.challans || [];
  const vehicleNumber = state.vehicleNumber;
  const phoneNumber = state.phoneNumber;
  const [fees, setFees] = useState<any>(null);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [coupons, setCoupons] = useState<any[]>([]);
  const [selectedCouponId, setSelectedCouponId] = useState<string | number | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  const hasSelection = challans.length > 0;

  useEffect(() => {
    fetchFees();
  }, [])

  const fetchFees = async () => {
    setPageLoading(true);
    try {
      const ids = challans.map((c) => c.id);
      const base = challans.reduce((sum, c) => sum + (c.amount || 0), 0);
      const res = await calculatePaymentFees(ids, base);
      setFees(res);
      setAppliedCoupon(null);
      setDiscountAmount(0);
      setSelectedCouponId(null);
    } catch (error) {
      console.error("Error calculating fees:", error);
    } finally {
      setPageLoading(false);
    }
  };

  const normalizeCouponsResponse = (data: any) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.coupons)) return data.coupons;
    return [];
  };

  const handleOpenCouponModal = async () => {
    setCouponModalOpen(true);
    if (coupons.length) return;
    setCouponLoading(true);
    try {
      const res = await fetchCoupons();
      const list = normalizeCouponsResponse(res);
      setCoupons(list);
    } catch (error: any) {
      toast.error(error?.response?.data?.detail || "Unable to load coupons");
    } finally {
      setCouponLoading(false);
    }
  };

  const getBasePayable = () => {
    return fees?.final_amount || 0;
  };

  const resolveDiscountFromResponse = (data: any) => {
    return data?.discount_amount ?? 0;
  };

  const handleApplyCoupon = async () => {
    const selected = coupons.find((coupon) => coupon?.id === selectedCouponId) || coupons.find((coupon) => coupon?.code === selectedCouponId);
    if (!selected) {
      toast.error("Please select a coupon");
      return;
    }
    
    // Check minimum amount requirement
    const minAmount = selected?.min_order_amount || selected?.minimum_amount || selected?.min_amount || selected?.min_order_value || selected?.minimum_order_amount || 0;
    const currentAmount = getBasePayable();
    if (minAmount > 0 && currentAmount < minAmount) {
      toast.error(`Minimum amount of ₹${minAmount} required to apply this coupon`);
      return;
    }
    
    setCouponLoading(true);
    const baseAmount = getBasePayable();
    const additionalAmount = fees?.total_additional_fees || 0;
    try {
      const payload: { coupon_id?: string | number; coupon_code?: string; amount: number; additional_amount: number } = {
        amount: baseAmount,
        additional_amount: additionalAmount,
      };
      if (selected?.id) payload.coupon_id = selected.id;
      if (selected?.code) payload.coupon_code = selected.code;
      const res = await applyCoupon(payload);
      
      const discount = Math.min(Math.max(0, resolveDiscountFromResponse(res)), baseAmount);
      const couponName = res?.coupon_applied || selected?.name || selected?.title || selected?.code;
      
      setAppliedCoupon({
        id: selected?.id,
        code: res?.coupon_applied || selected?.code,
        name: couponName,
      });
      setDiscountAmount(discount);
      setCouponModalOpen(false);
      toast.success(`Coupon ${couponName} applied successfully`);
    } catch (error: any) {
      toast.error(error?.response?.data?.detail || "Unable to apply coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setSelectedCouponId(null);
    toast.success("Coupon removed successfully");
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // 1. Create order by backend
      const id = challans.map((challan) => challan.id)
      const total = Math.max(0, totalPayable);
      const apikey = import.meta.env.VITE_PUBLIC_RAZORPAY_KEY_ID;
      const uuid = crypto.randomUUID();
      const orderRes = await createPaymentOrder(id, total, uuid);
      const options = {
        key: apikey, // your key
        amount: orderRes.amount, // must be in paise
        currency: orderRes.currency || "INR",
        name: "E-challan",
        order_id: orderRes.order_id, // important for Razorpay
        handler: async function (response: any) {
          // after payment success navigate to success page
          navigate(`/challans/success`, {
            state: {
              vehicleNumber,
              phoneNumber,
              totalPayable: Math.max(0, totalPayable),
            }
          });
        },
        prefill: {
          name: "",
          contact: phoneNumber,
        },
        theme: {
          color: "#4E87FF",
        },
      };
      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
      razorpay.on("payment.failed", function () {
        toast.error("Payment Failed");
      });
    } catch (error: any) {
      console.error("Payment Error:", error);
      toast.error(error?.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );

  if (pageLoading) {
    return (
      <div className="min-h-[calc(100vh-6rem)] w-full bg-gradient-to-b from-primary/5 to-white py-10 justify-center flex items-center">
        <LoadingSpinner />
      </div>
    );
  }
  if (!hasSelection) {
    return (
      <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10 flex items-center">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-gray-600 mb-4">No challans selected for payment.</p>
          <button
            type="button"
            onClick={() => navigate('/all-challans')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
          >
            <Icon name="ArrowLeft" size={16} />
            <span>Back to Pending Challans</span>
          </button>
        </div>
      </div>
    );
  }

  const totalLegalFees = fees?.total_legal_fees || 0;
  const gstOnLegalFees = fees?.gst_on_legal_fees || 0;
  const basePayable = fees?.final_amount || 0;
  const totalPayable = Math.max(0, basePayable - discountAmount);

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-background py-10">
      <div className="container mx-auto px-4 max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">
              Payment
            </h1>
            {/* <p className="text-sm text-gray-500">
                            Vehicle: <span className="font-mono font-semibold">{vehicleNumber}</span>
                            {phoneNumber && (
                                <>
                                    {' '}• Linked Mobile: <span className="font-mono">+91-{phoneNumber}</span>
                                </>
                            )}
                        </p> */}
          </div>
          <button
            onClick={() =>
              navigate("/all-challans", {
                state: {
                  vehicleNumber,
                  phoneNumber,
                },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-card-foreground hover:bg-muted"
          >
            <Icon name="ArrowLeft" size={18} />
            <span>Back</span>
          </button>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
          <h3 className="text-xl font-bold text-foreground mb-4">
            Selected Challans
          </h3>
          <div className="divide-y divide-gray-100">
            {challans.map((challan) => (
              <div
                key={challan.id}
                className="py-3 flex items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1 flex-1">
                  <span className="font-mono text-sm font-semibold text-foreground">
                    {challan.challanNumber}
                  </span>
                  <span className="text-sm text-foreground">
                    {challan.offense}
                  </span>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-foreground/70">Amount</p>
                  <p className="text-base font-semibold text-foreground">
                    &#8377;{challan.amount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
          <h3 className="text-xl font-bold text-foreground mb-6">
            Payment Summary
          </h3>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-white-600">
                Total Challans ({challans.length})
              </span>
              <span className="font-semibold">&#8377;{fees?.original_amount || 0}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-white-600">Legal Fee</span>
              <span className="font-semibold">
                &#8377;{totalLegalFees}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-white-600">GST on Legal Fee ({fees?.gst_percentage || 18}%)</span>
              <span className="font-semibold">
                &#8377;{gstOnLegalFees}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-white-600">Discount</span>
              <div className="flex items-center gap-3">
                {appliedCoupon && (
                  <span className="font-semibold text-emerald-600">
                    -&#8377;{discountAmount.toFixed(2)}
                  </span>
                )}
                {!appliedCoupon && (
                  <button
                    type="button"
                    onClick={handleOpenCouponModal}
                    className="px-3 py-1 rounded-md border border-border text-xs font-semibold text-card-foreground hover:bg-muted"
                  >
                    Apply Coupon
                  </button>
                )}
              </div>
            </div>
            {appliedCoupon && (
              <div className="flex items-center justify-between py-1">
                <span className="text-xs text-muted-foreground">Coupon Applied</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground bg-muted px-2 py-1 rounded-full">
                    {appliedCoupon.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-xs text-destructive hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
            <div className="flex justify-between items-center py-3">
              <span className="text-base font-semibold text-foreground">
                Total Payable
              </span>
              <span className="text-xl font-bold text-orange-600">
                &#8377;{totalPayable.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/all-challans")}
              disabled={loading}
              className="flex-1 max-w-[200px] px-4 py-2 rounded-lg border border-border text-card-foreground text-sm font-semibold hover:bg-muted flex items-center justify-center gap-2"
            >
              <Icon name="ArrowLeft" size={24} className="stroke-[2.5]" />
              <span>Back to Pending Challans</span>
            </button>
            <button
              type="button"
              className="flex-1 max-w-[200px] px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 flex items-center justify-center gap-2"
              disabled={loading || !fees}
              onClick={handlePayment}
            >
              <Icon name="CreditCard" size={16} />
              <span>{loading ? "Processing..." : "Complete Payment"}</span>
            </button>
          </div>
        </div>
      </div>

      {couponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-card border border-border shadow-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h4 className="text-lg font-semibold text-foreground">Select a Coupon</h4>
              <button
                type="button"
                onClick={() => setCouponModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={18} />
              </button>
            </div>
            <div className="px-6 py-4 max-h-[60vh] overflow-y-auto">
              {couponLoading ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <LoadingSpinner />
                  <span>Loading coupons...</span>
                </div>
              ) : coupons.length === 0 ? (
                <p className="text-sm text-muted-foreground">No coupons available right now.</p>
              ) : (
                <div className="space-y-3">
                  {coupons.map((coupon) => {
                    const displayName = coupon?.name || coupon?.title || coupon?.code || coupon?.id;
                    const description = coupon?.description || coupon?.details;
                    const minAmount = coupon?.min_order_amount || coupon?.minimum_amount || coupon?.min_amount || coupon?.min_order_value || coupon?.minimum_order_amount || 0;
                    const currentAmount = getBasePayable();
                    const isDisabled = minAmount > 0 && currentAmount < minAmount;
                    
                    return (
                      <label
                        key={coupon?.id || coupon?.code}
                        className={`flex items-start gap-3 p-3 rounded-lg border border-border ${
                          isDisabled 
                            ? 'opacity-50 cursor-not-allowed bg-muted/50' 
                            : 'hover:bg-muted cursor-pointer'
                        }`}
                      >
                        <input
                          type="radio"
                          name="coupon"
                          className="mt-1"
                          checked={selectedCouponId === (coupon?.id ?? coupon?.code)}
                          onChange={() => !isDisabled && setSelectedCouponId(coupon?.id ?? coupon?.code)}
                          disabled={isDisabled}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-foreground">{displayName}</p>
                          {description && (
                            <p className="text-xs text-muted-foreground">{description}</p>
                          )}
                          {isDisabled && (
                            <p className="text-xs text-destructive mt-1">
                              Minimum amount required: &#8377;{minAmount.toFixed(2)}
                            </p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-border flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCouponModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-card-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyCoupon}
                disabled={couponLoading || !coupons.length}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Apply Coupon
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallanBulkPayment;

