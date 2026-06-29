import React from 'react';
import { motion } from 'framer-motion';
import Icon from './AppIcon';

interface DashboardStatsProps {
    challans: any[];
    onPayAll?: () => void;
    challanSourceCounts?: { virtual_count: number; physical_count: number; null_count: number } | null;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ challans, onPayAll, challanSourceCounts }) => {
    const pendingChallans = challans.filter(c => c.status === 'Pending');
    const totalChallans = pendingChallans.length;
    const totalAmount = pendingChallans.reduce((sum, c) => sum + (c.amount || 0), 0);

    const onlineCount = challanSourceCounts?.virtual_count ?? 0;
    const offlineCount = challanSourceCounts?.physical_count ?? 0;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100
            }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >


                {/* Total Challans Card */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                >
                    <div
                        className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                            <Icon name="FileText" size={100} className="text-primary" />
                        </div>
                        <div className="relative z-10">
                            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="Files" size={24} className="text-primary" />
                            </div>
                            <h3 className="text-muted-foreground text-sm font-medium mb-1">Total Challans</h3>
                            <p className="text-4xl font-bold text-foreground">{totalChallans}</p>
                            <p className="text-muted-foreground text-xs mt-2">Pending</p>
                        </div>
                    </div>
                </motion.div>

                {/* Total Amount Card */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                >
                    <div
                        className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:rotate-12 duration-500">
                            <Icon name="CreditCard" size={100} className="text-primary" />
                        </div>
                        <div className="relative z-10">
                            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="IndianRupee" size={24} className="text-primary" />
                            </div>
                            <h3 className="text-muted-foreground text-sm font-medium mb-1">Total Amount</h3>
                            <p className="text-4xl font-bold text-foreground">₹{totalAmount.toLocaleString()}</p>
                            <p className="text-muted-foreground text-xs mt-2">Total fine value</p>
                        </div>
                        {onPayAll && totalAmount > 0 && (
                            <button
                                onClick={onPayAll}
                                className="absolute bottom-4 right-4 px-2.5 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors flex items-center gap-1.5 shadow-sm z-20"
                            >
                                <Icon name="CreditCard" size={14} />
                                <span>Pay All</span>
                            </button>
                        )}
                    </div>
                </motion.div>

                {/* Challan Types Card */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                >
                    <div
                        className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:-translate-x-2 duration-500">
                            <Icon name="Activity" size={100} className="text-primary" />
                        </div>
                        <div className="relative z-10">
                            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="Activity" size={24} className="text-primary" />
                            </div>
                            <h3 className="text-muted-foreground text-sm font-medium mb-1">Challan Types</h3>
                            <div className="flex items-end gap-2 text-foreground">
                                <div>
                                    <span className="text-2xl font-bold">{onlineCount}</span>
                                    <span className="text-xs ml-1 text-muted-foreground">Online</span>
                                </div>
                                <div className="h-8 w-px bg-border mx-2"></div>
                                <div>
                                    <span className="text-2xl font-bold">{offlineCount}</span>
                                    <span className="text-xs ml-1 text-muted-foreground">Offline</span>
                                </div>
                            </div>
                            <p className="text-muted-foreground text-xs mt-2">Distribution</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default DashboardStats;
