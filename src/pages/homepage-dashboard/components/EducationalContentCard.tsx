import { EducationalContent } from '../types';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

interface EducationalContentCardProps {
    content: EducationalContent;
}

const EducationalContentCard = ({ content }: EducationalContentCardProps) => {
    return (
        <div className="glass-morphism rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group min-w-[280px] sm:min-w-[320px]">
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={content.image}
                    alt={content.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                        {content.category}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon name={content.icon} size={20} className="text-primary" />
                    </div>
                    <span className="text-xs text-text-secondary flex items-center gap-1">
                        <Icon name="Clock" size={12} />
                        {content.readTime}
                    </span>
                </div>

                <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                    {content.title}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-3">{content.description}</p>

                <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                    <span>Read More</span>
                    <Icon name="ArrowRight" size={16} />
                </div>
            </div>
        </div>
    );
};

export default EducationalContentCard;