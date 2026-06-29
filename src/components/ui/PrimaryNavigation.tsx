import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import { logout } from 'services/auth.service';
import { useAuth } from 'context/AuthContext';
import DarkModeToggle from './DarkModeToggle';

interface NavigationItem {
    label: string;
    path: string;
    icon: string;
    tooltip: string;
    badge?: number;
}

interface PrimaryNavigationProps {
    // Remove onNavigate?: (path: string) => void;
}

const PrimaryNavigation = ({
    // Remove onNavigate,
}: PrimaryNavigationProps) => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { token, clearAuth } = useAuth();
    const navigate = useNavigate();

    const hasAuth = Boolean(token);
    const navigationItems: NavigationItem[] = [
        {
            label: 'Home',
            path: '/',
            icon: 'Home',
            tooltip: 'Home',
        },
        {
            label: 'About us',
            path: '/about',
            icon: 'Info',
            tooltip: 'About us',
        },
        {
            label: 'How MyChallan Works',
            path: '/how-it-works',
            icon: 'HelpCircle',
            tooltip: 'How MyChallan Works',
        },
        {
            label: 'All Challans',
            path: '/all-challans',
            icon: 'clipboard-list',
            tooltip: 'All Challans',
        },
    ];

    const isActivePath = (path: string) => {
        if (path === '/homepage-dashboard') {
            return location.pathname === path || location.pathname === '/challan-search-results';
        }
        if (path === '/payment-history') {
            return (
                location.pathname === path ||
                location.pathname === '/challan-details' ||
                location.pathname === '/payment-method-selection'
            );
        }
        return location.pathname === path;
    };

    const filteredItems = navigationItems.filter(item => {
        if (hasAuth) {
            return item.label !== 'About us' && item.label !== 'How MyChallan Works';
        } else if (!hasAuth) {
            return item.label !== 'All Challans';
        }
    });

    const handleNavClick = (path: string) => {
        setIsMobileMenuOpen(false);
    };

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 animate-fade-in-down bg-primary dark:bg-slate-950 dark:text-foreground"
            >
                <nav className="flex items-center max-w-[1440px] mx-auto h-20 px-5 sm:px-8 ">
                    <Link
                        to="/"
                        className="flex items-center gap-3 sm:gap-3.5 hover:opacity-90 transition-all flex-shrink-0"
                        onClick={() => handleNavClick('/')}
                    >
                        <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-[1.1rem] bg-white/12 shadow-md shadow-black/30 border border-white/25 backdrop-blur-sm dark:bg-primary/10 dark:shadow-primary/20 dark:border-primary/25">
                            <Icon name="Shield" size={26} color="#FFFFFF" className="dark:text-primary" />
                        </div>
                        <div className="sm:flex flex-col leading-tight translate-y-[1px] hidden">
                            <span className="text-xl sm:text-2xl font-extrabold tracking-tight dark:text-foreground">
                                My<span className="text-accent dark:text-primary">Challan</span>
                            </span>
                            <span className="text-[10px] sm:text-[11px] text-slate-100/80 uppercase tracking-[0.18em] dark:text-muted-foreground">
                                Traffic challans, simplified
                            </span>
                        </div>
                    </Link>
                    <div className="hidden md:flex items-center gap-1 ml-auto">
                        {filteredItems.map((item) => {
                            const isActive = isActivePath(item.path);
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => handleNavClick(item.path)}
                                    className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 ${isActive
                                        ? 'bg-white/10 text-white shadow-sm dark:bg-primary dark:text-primary-foreground'
                                        : 'text-slate-100/80 hover:bg-white/10 dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-foreground'
                                        }`}
                                    title={item.tooltip}
                                >
                                    <span className="flex items-center gap-2">
                                        <Icon name={item.icon} size={20} color="#FFFFFF" className={isActive ? "" : "dark:text-current"} />
                                        <span className='flex md:hidden lg:flex'>{item.label}</span>
                                    </span>
                                    {item.badge && item.badge > 0 && (
                                        <span className="absolute -top-2 -right-2 flex items-center justify-center min-w-[24px] h-6 px-1.5 text-xs font-bold bg-error text-error-foreground rounded-full">
                                            {item.badge > 99 ? '99+' : item.badge}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {!hasAuth ? <Link
                        to="/login"
                        className="relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-sm transition-all duration-200 text-slate-100/80 hover:bg-white/10 dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-foreground ml-auto md:ml-2"
                        onClick={() => handleNavClick('/login')}
                    >
                        <Icon name="LogIn" size={16} color="#FFFFFF" className="dark:text-current" />
                        <span className='flex sm:hidden md:flex'>Login</span>
                    </Link> : <button
                        className="relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-sm transition-all duration-200 text-slate-100/80 hover:bg-white/10 dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-foreground ml-auto md:ml-2"
                        onClick={() => logout().then(() => { navigate('/'); clearAuth(); })}
                    >
                        <Icon name="LogOut" size={16} color="#FFFFFF" className="dark:text-current" />
                        <span className='sm:flex md:hidden lg:flex'>Logout</span>
                    </button>}

                    <DarkModeToggle className="ml-5 hidden md:block" />

                </nav>

            </header>

            <div className="fixed bottom-0 left-0 right-0 z-[100] md:hidden bg-card border-t border-border dark:bg-card dark:border-border shadow-lg">
                <div className="flex items-center justify-around h-20 px-2">
                    {filteredItems.map((item) => {
                        const isActive = isActivePath(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => handleNavClick(item.path)}
                                className={`relative flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-md transition-all min-w-[60px] ${isActive ? 'text-primary' : 'text-muted-foreground'
                                    }`}
                            >
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <Icon name={item.icon} size={24} />
                                </div>
                                <span className="text-xs font-medium leading-tight text-center">{item.label}</span>
                                {item.badge && item.badge > 0 && (
                                    <span className="absolute top-0 right-0 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-error text-error-foreground rounded-full">
                                        {item.badge > 9 ? '9+' : item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                    <div className="relative flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-md text-muted-foreground min-w-[60px]">
                        <div className="w-6 h-6 flex items-center justify-center">
                            <DarkModeToggle size="sm" variant="navigation" />
                        </div>
                        <span className="text-xs font-medium leading-tight text-center">Theme</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PrimaryNavigation;