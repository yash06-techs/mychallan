import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import DashboardStats from '../../components/DashboardStats';
import { fetchChallansByVehicle, GetUserChallans, GetUserVehicles, DeleteVehicle, DeleteAllVehicles } from 'services/challans.service';
import { toast } from 'react-toastify';
import { formatDate } from '../../utils/dateFormatter';
import SingleVehicleFilter from 'components/ui/SingleVehicleFilter';
import { enumFormatToCapitalize } from 'utils/capitalize';

interface LocationState {
    vehicleNumber?: string;
    phoneNumber?: string;
    paidChallanId?: string;
    processingIds?: string[];
    activeTab?: 'pending' | 'processing' | 'paid';
}

const PROCESS_FLOW = [
    'Payment Recieved',
    'Lawyer assigned',
    'Fulfil Submitted in Court',
    'Settled in Court',
    'Online Disposed'
] as const;

const stepTooltips = [
    'Payment is received for challan processing.',
    'A lawyer has been assigned to your case.',
    'Required documents are submitted in court.',
    'Case has been settled in court.',
    'Case is finally disposed online.'
];



const PendingChallans: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state || {}) as LocationState;
    // const vehicleNumber = state.vehicleNumber;
    const phoneNumber = state.phoneNumber;
    const processingIdsFromState = state.processingIds || [];
    const [challans, setChallans] = useState<any[]>([]);
    const [allChallans, setAllChallans] = useState<any[]>([]); // full unfiltered list for vehicle filter
    const [loading, setLoading] = useState(true);
    const [challanSourceCounts, setChallanSourceCounts] = useState<{ virtual_count: number; physical_count: number; null_count: number } | null>(null);

    const [inputVehicle, setInputVehicle] = useState(state.vehicleNumber || "");
    const [filterVehicle, setFilterVehicle] = useState(state.vehicleNumber || "");
    const [vehicleNumber, setVehicleNumber] = useState(state.vehicleNumber || "");
    const [searchError, setSearchError] = useState(false);

    const hasQueryVehicle = Boolean(state.vehicleNumber);
    const [vehicleOptions, setVehicleOptions] = useState<any[]>([]);
    const [vehicles, setVehicles] = useState<any[]>([]);
    const isVehicleSearchMode = useRef(false);
    const hasInitialized = useRef(false);

    // Debug logs
    useEffect(() => {
        console.log('PendingChallans - state.vehicleNumber:', state.vehicleNumber);
        console.log('PendingChallans - filterVehicle:', filterVehicle);
        console.log('PendingChallans - hasQueryVehicle:', hasQueryVehicle);
        console.log('PendingChallans - vehicleOptions:', vehicleOptions);
    }, [state.vehicleNumber, filterVehicle, hasQueryVehicle, vehicleOptions]);

    const loadUserChallans = async (filter?: string) => {
        const res = await GetUserChallans(filter !== "All" ? { vehicle_number: filter } : undefined);
        const normalized = res?.challans || [];
        if (res?.court_status_counts) setChallanSourceCounts(res.court_status_counts);
        const mapped = mapChallans(normalized, filter && filter !== "All" ? filter : undefined);
        setChallans(mapped);
        // Only update allChallans when loading without a filter (full list)
        if (!filter || filter === "All") {
            setAllChallans(mapped);
        }
    };

    const loadVehicleChallans = async (vehicle: string) => {
        const res = await fetchChallansByVehicle(vehicle);
        const normalized = res?.challans || [];
        if (res?.court_status_counts) setChallanSourceCounts(res.court_status_counts);
        const mapped = mapChallans(normalized, vehicle);
        setChallans(mapped);
        // Merge into allChallans so vehicle filter buttons remain visible
        setAllChallans((prev) => {
            const existingIds = new Set(prev.map((c) => c.id));
            const newOnes = mapped.filter((c) => !existingIds.has(c.id));
            return [...prev, ...newOnes];
        });
        return mapped.length;
    };

    const mapChallans = (data: any[], searchedVehicle?: string) =>
        data.map((c: any) => {
            const vehicle = vehicles.find((v: any) => v.id === c.vehicle_id);
            // Map status to stageIndex for progress bar
            let stageIndex = c.stage_index ?? 0;
            if (typeof c.status === 'string') {
                switch (c.status.toLowerCase()) {
                    case 'case_disposed_from_rto':
                        stageIndex = PROCESS_FLOW.length; // All steps checked
                        break;
                    case 'case_setted_in_court':
                    case 'case_settled_in_court':
                        stageIndex = 4; // Up to Settled in Court (all before checked)
                        break;
                    case 'case_submitted_in_court':
                        stageIndex = 3; // Up to Fullfill Submitted in Court (all before checked)
                        break;
                    default:
                        // keep original or backend-provided stage_index
                        break;
                }
            }
            return {
                id: c.id,
                challanNumber: c.challan_number,
                date: c.challan_date,
                amount: c.amount,
                status: c.status,
                offense: c.offense_details?.violations?.[0]?.offence ?? "Traffic Violation",
                penalty: c.offense_details?.violations?.[0]?.penalty ?? c.amount,
                location: c.location_challan,
                vehicleId: c.vehicle_id,
                vehicleNumber: vehicle?.vehicle_number || vehicle?.number || searchedVehicle || vehicleNumber || 'N/A',
                evidence: c.evidence_images ?? [],
                stageIndex,
                challanSource: c.challan_search_source,
            };
        });

    const refreshVehicles = async () => {
        try {
            const res = await GetUserVehicles();
            console.log('refreshVehicles raw response:', JSON.stringify(res));
            const normalized = Array.isArray(res)
                ? res
                : res?.vehicles
                ?? res?.data?.vehicles
                ?? res?.data
                ?? res?.results
                ?? res?.items
                ?? [];
            console.log('refreshVehicles normalized:', normalized);
            setVehicleOptions(normalized);
            setVehicles(normalized);
            return normalized;
        } catch (error) {
            console.error("Failed to load vehicles", error);
            return [];
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            refreshVehicles();
        }, 100);
        return () => clearTimeout(timer);
    }, [location.key]);

    useEffect(() => {
        const init = async () => {
            // Wait for vehicles to be loaded before fetching challans
            if (vehicles.length === 0) return;
            // Only run the initial challan load once
            if (hasInitialized.current) return;
            hasInitialized.current = true;

            setLoading(true);
            try {
                if (hasQueryVehicle) {
                    await loadVehicleChallans(state.vehicleNumber!);
                } else {
                    await loadUserChallans();
                }
            } catch (err) {
                if (hasQueryVehicle) {
                    await loadUserChallans();
                }
            } finally {
                setLoading(false);
            }
        };

        init();
    }, [vehicles]);

    const handleRemoveVehicle = async (vehicleId: string) => {
        try {
            await DeleteVehicle(vehicleId);
            toast.success('Vehicle removed successfully');
            const removed = vehicleOptions.find((v: any) => v.id === vehicleId);
            const wasSelected = removed && filterVehicle === removed.vehicle_number;
            if (wasSelected) {
                setFilterVehicle("");
                setVehicleNumber("");
                setInputVehicle("");
            }
            // Always reload fresh data and vehicle list after deletion
            setLoading(true);
            await Promise.all([refreshVehicles(), loadUserChallans()]);
            setLoading(false);
        } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to remove vehicle');
        }
    };

    const handleClearAllVehicles = async () => {
        try {
            const allIds = vehicleOptions
                .filter((v: any) => !v.id?.startsWith('optimistic-'))
                .map((v: any) => v.id);
            await DeleteAllVehicles(allIds);
            toast.success('All vehicles cleared successfully');
            setFilterVehicle("");
            setVehicleNumber("");
            setInputVehicle("");
            setVehicleOptions([]);
            setVehicles([]);
            setChallans([]);
            setAllChallans([]);
            // Reload fresh data after clearing all vehicles
            setLoading(true);
            await loadUserChallans();
            setLoading(false);
        } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to clear all vehicles');
        }
    };

    const handleFilter = async (value: string | null) => {
        setFilterVehicle(value || "");
        setInputVehicle("");
        setVehicleNumber("");

        setLoading(true);
        await loadUserChallans(value || undefined);
        setLoading(false);
    };

    const handleSearch = async () => {
        const cleanVehicle = inputVehicle.trim();

        if (!cleanVehicle) {
            toast.error('Please enter a vehicle number');
            setSearchError(true);
            return;
        }

        setSearchError(false);
        setVehicleNumber(cleanVehicle);
        setInputVehicle("");
        setFilterVehicle(cleanVehicle);

        setLoading(true);

        try {
            // Mark that we are in vehicle search mode so the vehicles-refresh
            // does NOT trigger a /challans/user call via the init effect
            isVehicleSearchMode.current = true;
            // Fetch challans first — only add vehicle to filter list if challans exist
            const challanCount = await loadVehicleChallans(cleanVehicle);

            if (challanCount === 0) {
                // No challans found — revert to showing all challans
                toast.info(`No challans found for ${cleanVehicle}. Showing all challans.`);
                setFilterVehicle("");
                setVehicleNumber("");
                isVehicleSearchMode.current = false;
                await loadUserChallans();
                setLoading(false);
                return;
            }

            // Wait 1.5s for backend to complete any insertion, then refresh real vehicle list
            await new Promise(resolve => setTimeout(resolve, 1500));
            await refreshVehicles();
        } catch (err: any) {
            toast.error(
                err?.response?.data?.message ||
                "Failed to fetch challans for the given vehicle number."
            );
        } finally {
            isVehicleSearchMode.current = false;
            setLoading(false);
        }
    };

    // Only show vehicles that have at least one challan (based on full unfiltered list)
    const filteredVehicleOptions = useMemo(() => {
        const vehicleIdsWithChallans = new Set(allChallans.map((c) => c.vehicleId).filter(Boolean));
        return vehicleOptions.filter((v: any) => vehicleIdsWithChallans.has(v.id));
    }, [vehicleOptions, allChallans]);

    const initialPending = useMemo(
        () =>
            challans.filter(
                (c) => c.status === 'Pending' || c.status === 'Overdue'
            ),
        [challans]
    );
    const initialPaid = useMemo(
        () => challans.filter((c) =>
            c.status === 'Settled' ||
            c.status === "Challan_Settled" ||
            c.status === 'Paid' ||
            c.status === 'Externally_Paid'
        ),
        [challans]
    );
    const initialProcessing = useMemo(
        () => challans.filter(
            (c) => ![
                'Pending',
                'Overdue',
                'Settled',
                'Challan_Settled',
                'Paid',
                'Externally_Paid'
            ].includes(c.status)
        ),
        [challans]
    );
    const [activeTab, setActiveTab] = useState<'pending' | 'processing' | 'paid'>(state.activeTab || 'pending');
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    // Update activeTab when navigating with state
    useEffect(() => {
        if (state.activeTab) {
            setActiveTab(state.activeTab);
        }
    }, [state.activeTab]);
    const [selectedChallan, setSelectedChallan] = useState<any | null>(null);

    const allPendingIds = useMemo(
        () => initialPending.map((c) => c.id),
        [initialPending]
    );
    const isAllSelected =
        allPendingIds.length > 0 &&
        allPendingIds.every((id) => selectedIds.includes(id));

    const handleChallanClick = (challan: any, e?: React.MouseEvent) => {
        if (e) {
            e.stopPropagation();
        }
        setSelectedChallan(challan);
    };

    const handleCloseModal = () => {
        setSelectedChallan(null);
    };

    const toggleSelect = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
        );
    };

    const paySelected = () => {
        if (!selectedIds.length) return;
        // Send user to payment page with selected challans; payment page should
        // redirect back with processingIds to move them into processing.
        const selected = initialPending.filter((c) => selectedIds.includes(c.id));
        navigate('/challans/pay', {
            state: {
                vehicleNumber,
                phoneNumber,
                selectedIds,
                challans: selected
            }
        });
    };
    useEffect(() => {
        if (selectedChallan) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [selectedChallan]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending':
                return 'bg-amber-50 text-amber-600';
            case 'Overdue':
                return 'bg-red-50 text-red-600';
            case 'Processing':
            case 'In_Progress':
                return 'bg-primary/5 text-primary';
            case 'Paid':
            case 'Settled':
            case 'Challan_Settled':
                return 'bg-emerald-50 text-emerald-600';
            default:
                return 'bg-gray-50 text-gray-600';
        }
    };

    const renderChallanCard = (challan: any, index: number, variant: 'pending' | 'processing' | 'paid') => {
        const challanDate = new Date(challan.date);
        const ageInDays = Math.floor((new Date().getTime() - challanDate.getTime()) / (1000 * 60 * 60 * 24));
        const isOlderThan60Days = ageInDays > 60 && (variant === 'pending' || variant === 'processing');

        return (
            <div
                key={challan.id}
                className={`bg-white rounded-2xl shadow-md p-6 border transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl animate-slide-in-right cursor-pointer dark:bg-card flex flex-col h-full ${isOlderThan60Days
                    ? 'border-2 border-red-500 bg-red-50/50 dark:border-red-600 dark:bg-red-950/20'
                    : 'border-gray-100 dark:border-border'
                    }`}
                style={{ animationDelay: `${index * 80}ms` }}
            >
                <div className="flex lg:gap-0 gap-2 sm:flex-row md:flex-col flex-col lg:flex-row items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        {variant === 'pending' && (
                            <input
                                type="checkbox"
                                className="h-4 w-4 text-primary rounded border-gray-300"
                                checked={selectedIds.includes(challan.id)}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    toggleSelect(challan.id);
                                }}
                            />
                        )}
                        <Icon name="FileText" size={18} className="text-primary" />
                        <span className="font-mono text-sm font-semibold truncate line-clamp-1">{challan.challanNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${getStatusColor(challan.status)}`}
                        >
                            {enumFormatToCapitalize(challan.status)}
                        </span>
                        <button
                            onClick={(e) => handleChallanClick(challan, e)}
                            className="text-primary hover:text-primary/80 text-sm font-medium hover:bg-blue-100 px-2 py-0.5 hover:rounded-full"
                        >
                            View Details
                        </button>
                    </div>
                </div>

                <div className="flex-grow mb-4">
                    <p className="text-sm text-gray-600 mb-2 dark:text-gray-400 line-clamp-2 min-h-[40px]">{challan.offense}</p>
                    <p className="text-xs text-gray-500 mb-2 dark:text-gray-400">{challan.issueDescription}</p>
                    {/* Always render the location row for consistent card height, but only show icon/text if location exists */}
                    <p className="text-xs text-gray-400 flex items-center gap-2 line-clamp-1 min-h-[20px]">
                        {challan.location ? <><Icon name="MapPin" size={14} /><span>{challan.location}</span></> : null}
                    </p>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-xs text-gray-400 dark:text-gray-400">Date</p>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{formatDate(challan.date)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 dark:text-gray-400">Amount</p>
                        <p className="text-lg font-bold text-orange-600">₹{challan.amount}</p>
                    </div>
                    {/* No extra buttons; selection is via checkbox only, and processing is backend-driven */}
                </div>

                {variant === 'processing' && (
                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-border">
                        <p className="text-xs text-gray-500 mb-3 dark:text-gray-400">Case progress</p>
                        <div className="relative flex items-center justify-between gap-0" style={{ minHeight: '90px' }}>
                            {/* Continuous connecting line behind all steps */}
                            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-300 z-0" style={{}} />
                            {PROCESS_FLOW.map((step, idx) => {
                                const isDone = challan.stageIndex >= PROCESS_FLOW.length ? true : idx < challan.stageIndex;
                                const isCurrent = challan.stageIndex >= PROCESS_FLOW.length ? idx === PROCESS_FLOW.length - 1 : idx === challan.stageIndex;

                                // Step circle classes

                                let circleClasses = 'flex items-center justify-center h-14 w-14 rounded-full border-2 transition-all duration-200 m-0 p-0';
                                let numberClasses = 'text-xl font-bold';
                                if (isCurrent) {
                                    circleClasses += ' bg-blue-800 border-blue-800 shadow';
                                    numberClasses += ' text-white';
                                } else {
                                    circleClasses += ' bg-white border-gray-300';
                                    numberClasses += ' text-gray-400';
                                }

                                // Step label classes
                                let labelClasses = 'text-xs mt-2 text-center leading-tight transition-all duration-200 font-medium';
                                if (isDone) {
                                    labelClasses += ' text-green-700';
                                } else if (isCurrent) {
                                    labelClasses += ' text-primary';
                                } else {
                                    labelClasses += ' text-gray-400';
                                }

                                return (
                                    <div key={step} className="flex flex-col items-center flex-1 group relative z-10">
                                        <div className={circleClasses}>
                                            <span className={numberClasses}>{idx + 1}</span>
                                        </div>
                                        {/* Tooltip */}
                                        {idx === PROCESS_FLOW.length - 1 ? (
                                            <div
                                                className="absolute -top-12 left-auto right-0 scale-0 group-hover:scale-100 transition-transform duration-200 bg-primary text-white text-xs px-3 py-2 rounded-md shadow-lg text-left z-20"
                                                style={{ maxWidth: '220px', minWidth: '120px', whiteSpace: 'normal', wordBreak: 'break-word' }}
                                            >
                                                {stepTooltips[idx]}
                                            </div>
                                        ) : (
                                            <div
                                                className="absolute -top-12 left-0 scale-0 group-hover:scale-100 transition-transform duration-200 bg-primary text-white text-xs px-3 py-2 rounded-md shadow-lg whitespace-nowrap text-center z-20 ml-1"
                                                style={{ maxWidth: 'none', minWidth: 'fit-content', whiteSpace: 'nowrap' }}
                                            >
                                                {stepTooltips[idx]}
                                            </div>
                                        )}
                                        <span className={labelClasses} style={{ minHeight: 32, display: 'inline-block' }}>{step}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
                {isOlderThan60Days && (
                    <div className="mt-4 flex w-fit items-center gap-2 text-red-600 dark:text-red-500 font-bold bg-red-50 dark:bg-red-900/30 px-3 py-2 rounded-lg border border-red-100 dark:border-red-900/50">
                        <Icon name="AlertTriangle" size={16} />
                        <span className="text-sm">Needs Immediate Attention</span>
                    </div>
                )}
            </div>
        );
    };


    return (
        <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10 animate-fade-in dark:to-background">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-between items-end">
                    <div className="mb-3">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-1 dark:text-foreground">All Challans</h1>
                        </div>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="inline-flex items-center gap-2 px-4 py-1 rounded-lg border border-gray-300 dark:border-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors dark:border-border dark:text-foreground dark:hover:bg-muted"
                        >
                            <Icon name="ArrowLeft" size={16} />
                            <span>Back to search</span>
                        </button>

                    </div>
                    <div className="flex flex-col sm:flex-row justify-end items-start gap-4 mb-3">

                        {/* Search by Vehicle Number */}
                        <div className="flex gap-3">
                            <div className='flex flex-col '>
                                <label className="text-sm font-medium text-gray-700 mb-1 dark:text-foreground">
                                    Search By New Vehicle No.
                                </label>
                                <input
                                    placeholder="MH12AB1234"
                                    className={`border px-4 py-2 rounded-lg w-52 uppercase focus:ring-2 outline-none bg-white dark:bg-card dark:text-foreground ${searchError
                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-500'
                                        : 'border-gray-300 focus:ring-primary focus:border-primary dark:border-border'
                                        }`}
                                    value={inputVehicle}
                                    onChange={(e) => {
                                        setInputVehicle(e.target.value.toUpperCase());
                                        if (searchError) setSearchError(false);
                                    }}
                                />
                            </div>
                            <button
                                onClick={handleSearch}
                                className="px-4 py-2 h-[42px] self-end rounded-lg bg-primary text-white font-medium hover:bg-primary/90"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
                {/* Filter by Vehicle */}
                <div className="flex my-3 flex-col">
                    {/* <label className="text-sm font-medium text-gray-700 mb-1">
                        Filter by Existing Vehicle No.
                    </label> */}
                    <SingleVehicleFilter
                        options={filteredVehicleOptions}
                        selected={filterVehicle}
                        onChange={handleFilter}
                        onRemoveVehicle={handleRemoveVehicle}
                        onClearAllVehicles={handleClearAllVehicles}
                    />

                </div>
                {/* {!vehicleNumber && (
                    <div className="text-end text-gray-500 mb-3">
                        Enter a vehicle number to search challans.
                    </div>
                )} */}
                <DashboardStats
                    challans={challans}
                    challanSourceCounts={challanSourceCounts}
                    onPayAll={() => {
                        const allPending = initialPending;
                        if (allPending.length === 0) return;

                        navigate('/challans/pay', {
                            state: {
                                vehicleNumber,
                                phoneNumber,
                                selectedIds: allPending.map(c => c.id),
                                challans: allPending
                            }
                        });
                    }}
                />

                {/* Slider-like tabs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                    {[
                        { key: 'pending', label: 'Pending Challans', count: initialPending.length },
                        { key: 'processing', label: 'Processing Challans', count: initialProcessing.length },
                        { key: 'paid', label: 'Paid Challans', count: initialPaid.length }
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${activeTab === tab.key
                                ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                                : 'bg-white border-gray-200 text-gray-700 hover:border-primary/30 dark:bg-card dark:border-border dark:text-foreground dark:hover:border-primary/30'
                                }`}
                            onClick={() => setActiveTab(tab.key as any)}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-semibold">{tab.label}</span>
                                <span className="text-sm font-mono">{tab.count}</span>
                            </div>
                        </button>
                    ))}
                </div>
                {activeTab === 'pending' && (
                    <>
                        {initialPending.length > 0 && (
                            <div className="flex sm:items-center justify-between mb-3 flex-col sm:flex-row gap-2">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                    <label className="inline-flex items-center gap-2 text-sm text-gray-600">
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 text-primary rounded border-gray-300"
                                            checked={isAllSelected}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedIds(allPendingIds);
                                                } else {
                                                    setSelectedIds([]);
                                                }
                                            }}
                                        />
                                        <span className="font-medium">Select all</span>
                                    </label>
                                    <p className="text-sm text-gray-500">
                                        Select one or more challans to pay together.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={paySelected}
                                    disabled={!selectedIds.length}
                                    className="inline-flex items-center gap-2 px-4 py-2 w-fit rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed"
                                >
                                    <Icon name="CreditCard" size={16} />
                                    <span>Pay selected</span>
                                </button>
                            </div>
                        )}
                        <div className="grid gap-4 md:grid-cols-2 auto-rows-fr">
                            {initialPending.map((challan, index) => renderChallanCard(challan, index, 'pending'))}
                        </div>
                        {initialPending.length === 0 && (
                            <div className="mt-8 text-center text-gray-500 text-sm">
                                <p>No pending challans found.</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'processing' && (
                    <>
                        <div className="grid gap-4 md:grid-cols-2 auto-rows-fr">
                            {initialProcessing.map((challan, index) => renderChallanCard(challan, index, 'processing'))}
                        </div>
                        {initialProcessing.length === 0 && (
                            <div className="mt-8 text-center text-gray-500 text-sm">
                                <p>No challans in processing. Pay pending challans to move them here.</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'paid' && (
                    <>
                        <div className="grid gap-4 md:grid-cols-2 auto-rows-fr">
                            {initialPaid.map((challan, index) => renderChallanCard(challan, index, 'paid'))}
                        </div>
                        {initialPaid.length === 0 && (
                            <div className="mt-8 text-center text-gray-500 text-sm">
                                <p>No paid challans yet.</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Challan Details Modal */}
            {selectedChallan && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-2 sm:p-4" onClick={handleCloseModal}>
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] flex flex-col dark:bg-card" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between rounded-t-2xl flex-shrink-0 dark:bg-card dark:border-border">
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-foreground">Challan Details</h2>
                            <button
                                onClick={handleCloseModal}
                                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors dark:hover:bg-muted"
                            >
                                <Icon name="X" size={20} className="text-gray-500 dark:text-muted-foreground" />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="px-4 sm:px-6 py-4 sm:py-5 space-y-4 sm:space-y-5 overflow-y-auto flex-1">

                            {/* Challan Number & Status Badge */}
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <p className="text-xs uppercase text-gray-500 dark:text-white font-medium">CHALLAN NUMBER</p>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedChallan.status)}`}>
                                        {enumFormatToCapitalize(selectedChallan.status)}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white break-all">#{selectedChallan.challanNumber}</p>
                                    <span className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white whitespace-nowrap">₹{selectedChallan.amount != null ? Number(selectedChallan.amount).toLocaleString() : '0'}</span>
                                </div>
                            </div>

                            {/* Basic Information Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 dark:bg-muted">
                                    <div className="flex items-center gap-2 text-gray-600 mb-2 dark:text-white">
                                        <Icon name="Car" size={16} className="text-blue-600 dark:text-blue-400" />
                                        <label className="text-xs font-medium">Vehicle Number</label>
                                    </div>
                                    <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">{selectedChallan.vehicleNumber}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 dark:bg-muted">
                                    <div className="flex items-center gap-2 text-gray-600 mb-2 dark:text-white">
                                        <Icon name="Calendar" size={16} className="text-blue-600 dark:text-blue-400" />
                                        <label className="text-xs font-medium">Issue Date</label>
                                    </div>
                                    <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">{formatDate(selectedChallan.date)}</p>
                                </div>
                            </div>

                            {/* Location */}
                            {selectedChallan.location && (
                                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 dark:bg-muted">
                                    <div className="flex items-center gap-2 text-gray-600 mb-2 dark:text-white">
                                        <Icon name="MapPin" size={16} className="text-blue-600 dark:text-blue-400" />
                                        <label className="text-xs font-medium">Location</label>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-900 dark:text-white leading-relaxed">
                                        {selectedChallan.location}
                                    </p>
                                </div>
                            )}

                            {/* Offense Information - Type */}
                            {selectedChallan.offense && (
                                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 dark:bg-muted">
                                    <div className="flex items-center gap-2 text-gray-600 mb-2 dark:text-white">
                                        <Icon name="AlertCircle" size={16} className="text-red-600 dark:text-red-400" />
                                        <label className="text-xs font-medium">Type</label>
                                    </div>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white pl-6">
                                        {selectedChallan.offense}
                                    </p>
                                </div>
                            )}

                            {/* Challan Source Type */}
                            {selectedChallan.challanSource && (
                                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 dark:bg-muted">
                                    <div className="flex items-center gap-2 text-gray-600 mb-2 dark:text-white">
                                        <Icon name="Globe" size={16} className="text-blue-600 dark:text-blue-400" />
                                        <label className="text-xs font-medium">Challan Type</label>
                                    </div>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white pl-6">
                                        {selectedChallan.challanSource.toLowerCase() === 'echallan' ? 'Online' : 'Offline'}
                                    </p>
                                </div>
                            )}

                            {/* Processing Information */}
                            {selectedChallan.status === 'Processing' && selectedChallan.stageIndex !== undefined && (
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
                                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-3">Case Progress</h3>
                                    <div className="relative flex items-center justify-between gap-2">
                                        <div className="absolute left-4 right-4 top-1/2 h-0.5 bg-gray-200 -z-10" />
                                        {PROCESS_FLOW.map((step, idx) => {
                                            const isDone = idx < selectedChallan.stageIndex;
                                            const isCurrent = idx === selectedChallan.stageIndex;

                                            const circleClasses = isDone
                                                ? 'bg-green-500 text-white border-green-500'
                                                : isCurrent
                                                    ? 'bg-primary text-white border-primary'
                                                    : 'bg-white text-gray-400 border-gray-300 dark:bg-card dark:text-muted-foreground dark:border-border';

                                            return (
                                                <div
                                                    key={step}
                                                    className="flex flex-col items-center flex-1"
                                                >
                                                    <div
                                                        className={`flex items-center justify-center h-7 w-7 rounded-full border text-xs shadow-sm ${circleClasses}`}
                                                    >
                                                        {isDone ? (
                                                            <Icon name="Check" size={14} />
                                                        ) : (
                                                            <span>{idx + 1}</span>
                                                        )}
                                                    </div>
                                                    <span className={`mt-1 text-center leading-tight text-[10px] ${isDone ? 'text-green-700 font-medium' : isCurrent ? 'text-primary font-medium' : 'text-gray-400'
                                                        }`}>
                                                        {step}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    {<p className="mt-4 text-sm text-gray-700 dark:text-white">
                                        Current status: <span className="font-medium text-gray-900 dark:text-white">{PROCESS_FLOW[selectedChallan.stageIndex]}</span>
                                    </p>}
                                </div>
                            )}

                            {/* Evidence */}
                            {/* {selectedChallan.evidence && (
                                <div className="border-t border-gray-200 pt-5">
                                    <h3 className="text-base font-bold text-gray-900 mb-3 dark:text-foreground">Evidence</h3>
                                    <div className="bg-gray-50 rounded-lg p-3 dark:bg-muted">
                                        <p className="text-sm text-gray-900 font-mono dark:text-foreground">{selectedChallan.evidence}</p>
                                    </div>
                                </div>
                            )} */}
                        </div>

                        {/* Modal Footer */}
                        <div className="bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row justify-between gap-2 sm:gap-3 rounded-b-2xl flex-shrink-0 dark:bg-card dark:border-border">
                            {selectedChallan.status === 'Pending' && (
                                <button
                                    onClick={() => {
                                        handleCloseModal();
                                        toggleSelect(selectedChallan.id);
                                    }}
                                    className={`flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all font-semibold text-sm sm:text-base ${selectedIds.includes(selectedChallan.id)
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'bg-blue-600 text-white hover:bg-blue-700'
                                        }`}
                                >
                                    {selectedIds.includes(selectedChallan.id) ? 'Deselect' : 'Select for Payment'}
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => {
                                    navigate('/challans/pay', {
                                        state: {
                                            vehicleNumber,
                                            phoneNumber,
                                            selectedIds: [selectedChallan.id],
                                            challans: [selectedChallan]
                                        }
                                    });
                                }}
                                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-gray-300 bg-primary text-primary-foreground transition-all font-semibold text-sm sm:text-base dark:border-border dark:bg-card dark:text-foreground dark:hover:bg-muted"
                            >
                                Pay
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PendingChallans;
