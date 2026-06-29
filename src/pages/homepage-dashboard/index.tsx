import { fetchChallansByVehicle } from 'services/challans.service';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import SearchIcon from '@mui/icons-material/Search';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { CHALLAN_EFFICIENCY, CHALLAN_INFO, CHALLAN_STEPS } from './constant';

/**
 * Homepage Dashboard Component
 * Main landing page for the MyChallan application
 * Features vehicle number search, statistics display, and educational content
 * 
 * Flow:
 * 1. User enters vehicle number for challan lookup
 * 2. Validates Indian vehicle number format
 * 3. Navigates to phone verification page with vehicle number
 * 4. Displays quick stats, recent challans, and educational content
 */
const HomepageDashboard = () => {
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [scrollY, setScrollY] = useState(0);
    const [searchAnimationKey, setSearchAnimationKey] = useState(0);
    const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
    const searchSectionRef = useRef<HTMLDivElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const lastScrollYRef = useRef(0);
    const navigate = useNavigate();

    // Scroll position for parallax and detect bottom scroll - optimized with requestAnimationFrame
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;

                    // Only update state if scroll changed significantly (reduce re-renders)
                    if (Math.abs(currentScrollY - lastScrollYRef.current) > 2) {
                        setScrollY(currentScrollY);
                        lastScrollYRef.current = currentScrollY;
                    }

                    // Check if scrolled to bottom (within 100px of bottom)
                    const windowHeight = window.innerHeight;
                    const documentHeight = document.documentElement.scrollHeight;
                    const isNearBottom = currentScrollY + windowHeight >= documentHeight - 100;

                    if (isNearBottom && !hasScrolledToBottom) {
                        setHasScrolledToBottom(true);
                    }

                    // If scrolled back to top (within 300px) after being at bottom, trigger animation
                    if (hasScrolledToBottom && currentScrollY < 300) {
                        // Increment key to retrigger animation
                        setSearchAnimationKey(prev => prev + 1);
                        setHasScrolledToBottom(false);
                    }

                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasScrolledToBottom]);

    // Intersection Observer for scroll animations and search bar re-animation
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-visible');

                    // If search bar comes into view and we've scrolled to bottom before, re-trigger animation
                    if (entry.target === searchSectionRef.current && hasScrolledToBottom) {
                        setSearchAnimationKey(prev => prev + 1);
                    }
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach((el) => observer.observe(el));

        // Also observe the search section specifically
        if (searchSectionRef.current) {
            observer.observe(searchSectionRef.current);
        }

        return () => {
            elements.forEach((el) => observer.unobserve(el));
            if (searchSectionRef.current) {
                observer.unobserve(searchSectionRef.current);
            }
        };
    }, [hasScrolledToBottom]);

    /**
     * Handle vehicle number search form submission
     * Validates Indian vehicle number format (e.g., DL01AB1234, DL8CAR7244)
     * Format: 2 letters (state) + 1-2 digits (district) + 1-3 letters (series) + 4 digits (number)
 * @param e - Form submit event
 */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const cleanVehicle = vehicleNumber.trim().toUpperCase();
        // Updated regex to allow 1-3 letters in series part (e.g., CAR, SUV, etc.)
        const vehicleRegex = /^[A-Z]{2}[0-9]{1,2}[A-Z]{1,3}[0-9]{4}$/;

        if (!cleanVehicle) {
            setError('Please enter your vehicle number');
            return;
        }

        if (!vehicleRegex.test(cleanVehicle)) {
            setError('Invalid vehicle number format. Expected format: XX##XXX#### (e.g., DL8CAR7244)');
            return;
        }

        setError('');
        setSubmitted(true);

        // Call the challan search API before navigation
        try {
            await fetchChallansByVehicle(cleanVehicle);
        } catch (err) {
            // Optionally handle error, but do not block navigation
        }

        const authToken = localStorage.getItem('authToken');

        if (authToken) {
            navigate('/all-challans', {
                state: { vehicleNumber: cleanVehicle, authToken },
            });
            return;
        } else {
            // Store vehicle number for login flow
            localStorage.setItem('pendingVehicleSearch', cleanVehicle);
            navigate('/verify-phone', {
                state: { vehicleNumber: cleanVehicle, authToken },
            });
        }
    };

    return (
        <div className="relative overflow-x-hidden overflow-y-visible w-full mt-0 sm:-mt-28">
            {/* Hero Section - Heading at top, Search bar centered */}
            <section
                className="relative overflow-y-visible pb-4 md:pb-6 rounded-b-2xl sm:rounded-b-[60px] md:rounded-b-[80px] lg:rounded-b-[100px] z-20 bg-blue-900 dark:bg-slate-950 pt-10 sm:pt-20 md:pt-40"
            >
                <div className="relative container mx-auto px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl z-20 pb-16 sm:pb-24">
                    {/* Heading at the top - smaller and higher */}
                    <div className="pt-2 pb-6 sm:pb-12 text-center">
                        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight sm:leading-[1.1] tracking-tight text-gray-900 break-words">
                            <span className="text-primary bg-gradient-to-l from-white via-gray-400 to-white bg-clip-text text-transparent">
                                Everything for your Traffic Challan
                            </span>
                        </h1>
                        <p className="text-sm xs:text-base sm:text-lg md:text-xl text-slate-100 max-w-xs xs:max-w-sm sm:max-w-3xl mx-auto mt-2 leading-relaxed font-medium">
                            <span className="block">Track, understand, and resolve all your traffic challans in minutes.</span>
                            <span className="block mt-1">Search by vehicle number, verify via OTP, and pay securely without visiting any office.</span>
                        </p>
                    </div>

                </div>
                {/* Search bar centered on page */}
                <div className="flex items-center justify-center sm:mt-10">
                    <div
                        key={searchAnimationKey}
                        ref={searchSectionRef}
                        className="sm:max-w-xl mx-auto absolute -bottom-20 z-30 opacity-0 animate-emerge-center "
                        style={{
                            animationDelay: '0.2s',
                        }}
                    >
                        <div className=" bg-white relative rounded-3xl bg-gradient-to-br from-card via-card to-card/95 backdrop-blur-2xl border-2 border-border px-4 sm:px-6 md:px-8 lg:px-9 py-4 sm:py-6 md:py-8 lg:py-9 overflow-hidden group hover:scale-[1.02] transition-all duration-300 mx-2.5 sm:mx-0">
                            {/* Animated border glow */}
                            <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-r from-primary/20 via-blue-400/30 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10" />

                            {/* Decorative corner graphics with animation */}
                            {/* dark:from-card dark:via-card dark:to-card/95 */}
                            <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden dark:from-card dark:via-card dark:to-card/95">
                                {/* Animated corner accent lines */}
                                <div className="absolute top-0 left-0 w-20 h-0.5 bg-gradient-to-r from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute top-0 left-0 w-0.5 h-20 bg-gradient-to-b from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute top-0 right-0 w-20 h-0.5 bg-gradient-to-l from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute top-0 right-0 w-0.5 h-20 bg-gradient-to-b from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute bottom-0 left-0 w-20 h-0.5 bg-gradient-to-r from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute bottom-0 left-0 w-0.5 h-20 bg-gradient-to-t from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute bottom-0 right-0 w-20 h-0.5 bg-gradient-to-l from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />
                                <div className="absolute bottom-0 right-0 w-0.5 h-20 bg-gradient-to-t from-primary/50 via-primary/30 to-transparent group-hover:from-primary/70 group-hover:via-primary/50 transition-all duration-300" />

                                {/* Animated geometric pattern */}
                                <div className="absolute top-5 left-5 w-2.5 h-2.5 bg-primary/30 rounded-sm rotate-45 group-hover:rotate-90 group-hover:bg-primary/50 transition-all duration-500" />
                                <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-primary/30 rounded-sm rotate-45 group-hover:rotate-90 group-hover:bg-primary/50 transition-all duration-500" />
                                <div className="absolute bottom-5 left-5 w-2.5 h-2.5 bg-primary/30 rounded-sm rotate-45 group-hover:rotate-90 group-hover:bg-primary/50 transition-all duration-500" />
                                <div className="absolute bottom-5 right-5 w-2.5 h-2.5 bg-primary/30 rounded-sm rotate-45 group-hover:rotate-90 group-hover:bg-primary/50 transition-all duration-500" />

                                {/* Pulsing dots */}
                                <div className="absolute top-1/2 left-8 w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
                                <div className="absolute top-1/2 right-8 w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                            </div>

                            {/* Animated border highlight */}
                            <div className="absolute inset-0 rounded-3xl border border-primary/20 group-hover:border-primary/40 pointer-events-none transition-all duration-300" />

                            {/* Shimmer effect on hover */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 opacity-0 group-hover:opacity-100" />

                            <div className="relative z-10 space-y-2 sm:space-y-5">
                                <h2 className="w-full text-[20px] sm:text-2xl md:text-3xl font-bold text-foreground text-center group-hover:text-primary transition-colors duration-300 whitespace-nowrap">
                                    Search your challan in seconds
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-3">
                                    <div>
                                        <label
                                            htmlFor="vehicle-number"
                                            className="block text-xs sm:text-sm font-bold text-foreground mb-2"
                                        >
                                            Vehicle Number
                                        </label>
                                        <div className="flex flex-col gap-1.5">
                                            <div className="flex flex-row gap-2 sm:items-start">
                                                <div className={`flex items-center sm:w-full w-[220px] h-[44px] overflow-hidden bg-card rounded-full border-2 px-4 text-base font-bold tracking-widest text-card-foreground placeholder:text-muted-foreground backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-primary/30 hover:ring-4 hover:ring-primary/30 transition-all ${error
                                                    ? 'border-destructive focus:border-destructive'
                                                    : 'border-input focus:border-primary/30'
                                                    }`}>
                                                    <DirectionsCarIcon />
                                                    <input
                                                        id="vehicle-number"
                                                        ref={searchInputRef}
                                                        type="text"
                                                        placeholder="e.g. DL01AB1234"
                                                        value={vehicleNumber}
                                                        onChange={(e) => {
                                                            setVehicleNumber(e.target.value.toUpperCase());
                                                            setError('');
                                                        }}
                                                        maxLength={10}
                                                        className="pl-2 bg-card border-none outline-none focus:outline-none focus:ring-0 h-full w-full py-3 text-card-foreground placeholder:text-muted-foreground"
                                                    />
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="flex gap-1 items-center shrink-0 py-2.5 px-2.5 sm:px-6 rounded-full bg-primary text-sm font-semibold text-white hover:bg-primary/90 active:scale-[0.98] transition-all whitespace-nowrap relative overflow-hidden group"
                                                >
                                                    <SearchIcon />
                                                    <span className="relative z-10 hidden sm:block">Search</span>
                                                    {/* Button shine effect on hover */}
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                                </button>
                                            </div>
                                            {error && (
                                                <p className="text-xs text-red-600 pl-4">
                                                    {error}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-200 line-clamp-2">
                                        <VerifiedUserIcon color='success' fontSize="medium" />
                                        <span>Secure OTP verification · No password required</span>
                                    </div>
                                </form>

                                {submitted && !error && (
                                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 flex items-center gap-3 text-sm text-emerald-800">
                                        <Icon name="Loader2" size={18} className="animate-spin" />
                                        <span>Looking up challans linked to your vehicle…</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* E-Challan Information Section with Animated Cards */}
            <section className="relative pt-0 pb-16 md:pb-24 z-30 overflow-hidden my-8 mx-4 md:mx-8 xl:pt-32 lg:pt-28 md:pt-20 pt-20">

                <div className="relative container mx-auto px-4 md:px-6 lg:px-8 z-30">
                    {/* Section Header */}
                    <div className="text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 relative z-30 backdrop-blur-sm rounded-2xl py-8 px-4">
                        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 relative z-30">
                            Everything you need to know about{' '}
                            <span className="text-primary">e-challans</span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Stay informed about traffic violations, payment methods, and how to manage your challans effectively
                        </p>
                    </div>

                    {/* Animated Cards Grid */}
                    <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-2">
                        {CHALLAN_INFO.map((val) => {
                            return (
                                <div key={val.id} className="group relative overflow-hidden rounded-2xl bg-card/95 backdrop-blur-sm border border-border shadow-lg dark:shadow-[0_12px_20px_-8px_rgba(255,255,255,0.18)] hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-on-scroll opacity-0 dark:bg-gray-800 dark:border-border" style={{ transform: `translateX(${val.styles.translateX})` }} data-animate-direction={val.styles.direction}>
                                    {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" /> */}
                                    <div className="relative p-6 md:p-7 lg:p-8">
                                        <div className="flex items-center gap-4 mb-5">
                                            <div className={`h-12 w-12 md:h-14 md:w-14 rounded-xl bg-gradient-to-br ${val.iconColor} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                                <Icon name={val.icon} size={28} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl md:text-2xl font-bold text-foreground">{val.title}</h3>
                                                <p className="text-sm md:text-base text-muted-foreground">{val.desc}</p>
                                            </div>
                                        </div>
                                        <ul className="space-y-3 text-foreground">
                                            {val.info.map((v) => {
                                                return (
                                                    <li className="flex items-start gap-2">
                                                        <CheckCircleIcon color='success' />
                                                        <span className="text-sm md:text-base">{v}</span>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </div>
                                </div>

                            )
                        })
                        }
                    </div>
                </div>
            </section>

            {/* Features Section with scroll animations */}
            <section
                className="relative py-18 md:py-26 lg:py-30 z-30 my-8 px-4 md:px-8 bg-slate-200 dark:bg-muted"
            >
                {/* Background - solid white with backdrop blur for readability */}
                <div
                    className="absolute inset-0 backdrop-blur-md rounded-3xl"
                />
                <div className="relative container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="mb-16 text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                            Fast discovery, clear status, and{' '}
                            <span className="text-primary">bank‑grade security</span> in every step.
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to manage your traffic challans efficiently
                        </p>
                    </div>
                    <div className="flex gap-5 md:flex-row flex-col text-sm md:text-base">

                        {CHALLAN_EFFICIENCY.map((val) => (
                            <div key={val.id} className="group relative overflow-hidden rounded-3xl bg-card backdrop-blur-xl border border-slate-200/50 shadow-xl shadow-primary/5 dark:shadow-[0_12px_20px_-8px_rgba(255,255,255,0.18)] transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-primary/20 hover:scale-[1.02] md:min-h-[11rem] animate-on-scroll opacity-0 translate-y-12 dark:bg-card/90 dark:border-border">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                <div className="relative flex md:flex-col lg:flex-row items-start gap-5 px-7 py-8 md:py-9">
                                    <div className="relative shrink-0">
                                        <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary/10">
                                            <Icon name={val.icon} size={24} />
                                        </div>
                                        <div className="absolute -right-2 -bottom-2 h-4 w-4 rounded-full bg-primary/80 opacity-80 group-hover:animate-ping" />
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <h3 className="text-lg md:text-xl font-bold text-foreground">
                                            {val.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                                            {val.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How MyChallan works - with parallax background */}
            <section
                className="relative py-18 md:py-26 lg:py-30 overflow-hidden z-30 my-8 mx-4 md:mx-8"
            >
                {/* Background - solid white with backdrop blur for readability */}
                <div
                    className="absolute inset-0 backdrop-blur-md rounded-3xl"
                />

                <div className="relative container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000">
                        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                            Clear your traffic challans in just a{' '}
                            <span className="text-primary">few simple steps</span>.
                        </h2>
                        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
                            No queues, no confusion. Follow this guided flow from vehicle search to successful payment.
                        </p>
                    </div>

                    <div className="grid gap-8 md:gap-10 lg:grid-cols-3">
                        {CHALLAN_STEPS.map((val) => (
                            <div key={val.id} className="group relative overflow-hidden rounded-3xl bg-card/90 dark:bg-gray-800 backdrop-blur-xl border border-border shadow-xl shadow-primary/5 dark:shadow-[0_12px_20px_-8px_rgba(255,255,255,0.18)] transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/20 animate-on-scroll opacity-0 translate-y-12">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                <div className="relative p-8 flex flex-col gap-6">
                                    <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary/15 to-primary/10 border border-primary/20 text-primary px-4 py-2 text-sm font-bold">
                                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-600 text-white text-sm font-bold shadow-lg">
                                            {val.step}
                                        </span>
                                        <span>{val.title}</span>
                                    </div>
                                    <div className="flex items-start gap-5">
                                        <div className="mt-1 shrink-0 h-14 w-14 md:h-16 md:w-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 text-primary shadow-lg dark:shadow-[0_12px_20px_-6px_rgba(255,255,255,0.18)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                            <Icon name={val.icon} size={26} />
                                        </div>
                                        <p className="text-base text-foreground leading-relaxed pt-2">
                                            {val.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section with parallax */}
            <section className="relative py-20 md:py-28 z-10 pb-32 bg-muted ">
                <div className="relative container mx-auto px-4 md:px-6 lg:px-8 ">
                    <div className="rounded-3xl bg-card backdrop-blur-sm border border-border px-8 py-12 md:px-12 md:py-16 text-center text-card-foreground shadow-2xl shadow-border/30 dark:shadow-[0_12px_20px_-8px_rgba(255,255,255,0.18)] overflow-hidden animate-on-scroll opacity-0 translate-y-12">
                        {/* Animated background pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:40px_40px]" />
                        </div>
                        {/* Floating orbs */}
                        <div className="absolute top-0 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float" />
                        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float-delayed" />

                        <div className="relative z-10">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
                                Ready to clear your{' '}
                                <span className="text-primary">
                                    pending challans?
                                </span>
                            </h2>
                            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                                Start by entering your vehicle number above. We will guide you step‑by‑step from challan
                                discovery to successful payment.
                            </p>
                            <button
                                type="button"
                                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-primary px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white shadow-xl hover:bg-primary/90 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 dark:bg-blue-600 dark:hover:bg-blue-700 dark:hover:shadow-blue-600/20 max-w-[90vw]"
                                onClick={() => {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });

                                    if (searchInputRef.current) {
                                        setTimeout(() => {
                                            searchInputRef.current?.focus();
                                        }, 400);
                                    }
                                }}
                            >
                                <Icon name="ArrowRight" size={18} className="flex-shrink-0 group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
                                <span className="text-center leading-tight">Start with your vehicle number</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomepageDashboard;

