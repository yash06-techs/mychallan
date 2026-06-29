
import { QuickStat } from '../types';
import Icon from '../../../components/AppIcon';

interface QuickStatsGridProps {
    stats: QuickStat[];
}

const QuickStatsGrid = ({ stats }: QuickStatsGridProps) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat) => (
                <div
                    key={stat.id}
                    className="glass-morphism rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div
                            className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                        >
                            <Icon name={stat.icon} size={24} color="white" />
                        </div>
                        {stat.trend && (
                            <div
                                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${stat.trend.isPositive
                                        ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                                    }`}
                            >
                                <Icon
                                    name={stat.trend.isPositive ? 'TrendingUp' : 'TrendingDown'}
                                    size={14}
                                />
                                <span>{Math.abs(stat.trend.value)}%</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <p className="text-sm text-text-secondary mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default QuickStatsGrid;