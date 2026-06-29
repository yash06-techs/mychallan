import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/AppIcon';

const HowItWorks = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const steps = [
        {
            id: 1,
            title: "Enter Your Vehicle Number",
            description: "Simply input your vehicle registration number to get started. Our system supports all vehicle types across India.",
            icon: "Car",
            animation: "slide-in-left"
        },
        {
            id: 2,
            title: "Verify Your Number",
            description: "Complete a quick OTP verification to ensure secure access to your challan information.",
            icon: "Shield",
            animation: "fade-in-up"
        },
        {
            id: 3,
            title: "View Your Challans",
            description: "Instantly see all your pending traffic challans with detailed information including amount, violation type, and due date.",
            icon: "FileText",
            animation: "slide-in-right"
        },
        {
            id: 4,
            title: "Pay Hassle-Free",
            description: "Choose from multiple payment options and clear your challans instantly. No paperwork, no queues!",
            icon: "CreditCard",
            animation: "bounce-in"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [steps.length]);

    useEffect(() => {
        setIsAnimating(true);
        const timer = setTimeout(() => setIsAnimating(false), 500);
        return () => clearTimeout(timer);
    }, [activeStep]);

    const getAnimationClass = (stepIndex: number, animationType: string) => {
        if (stepIndex === activeStep) {
            switch (animationType) {
                case 'slide-in-left':
                    return 'animate-slide-in-left';
                case 'slide-in-right':
                    return 'animate-slide-in-right';
                case 'fade-in-up':
                    return 'animate-fade-in-up';
                case 'bounce-in':
                    return 'animate-bounce-in';
                default:
                    return 'animate-fade-in-up';
            }
        }
        return stepIndex < activeStep ? 'opacity-50 scale-95' : 'opacity-30 scale-90';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted overflow-hidden">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/15 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
                <div className="absolute top-40 right-10 w-96 h-96 bg-primary/15 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed"></div>
                <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 py-16 lg:py-24">
                {/* Header */}
                <header className="text-center mb-12 sm:mb-16 animate-fade-in-down">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-4 sm:mb-6 px-2">
                        How MyChallan Works
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed px-4">
                        Pay your traffic challans in 4 simple steps. No paperwork, no queues, just instant digital payments.
                    </p>
                </header>

                {/* Mobile/Tablet Carousel - visible only on screens smaller than lg */}
                <div className="max-w-4xl mx-auto mb-12 sm:mb-20 lg:hidden">
                    <div className="relative">
                        {/* Navigation Arrows */}
                        <button
                            onClick={() => setActiveStep((prev) => (prev - 1 + steps.length) % steps.length)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 shadow-lg hover:shadow-xl flex items-center justify-center transition-all group"
                            aria-label="Previous step"
                        >
                            <Icon name="ChevronLeft" size={24} className="text-primary group-hover:scale-110 transition-transform" />
                        </button>
                        
                        <button
                            onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 shadow-lg hover:shadow-xl flex items-center justify-center transition-all group"
                            aria-label="Next step"
                        >
                            <Icon name="ChevronRight" size={24} className="text-primary group-hover:scale-110 transition-transform" />
                        </button>

                        {/* Carousel Container */}
                        <div className="overflow-hidden rounded-3xl">
                            <div 
                                className="flex transition-transform duration-500 ease-out"
                                style={{ transform: `translateX(-${activeStep * 100}%)` }}
                            >
                                {steps.map((step, index) => (
                                    <div
                                        key={step.id}
                                        className="w-full flex-shrink-0 px-4 sm:px-8"
                                    >
                                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl border-2 border-primary/20 hover:border-primary/40 transition-all h-[420px] sm:h-[480px] flex flex-col">
                                            {/* Step Number Badge */}
                                            <div className="flex items-center justify-center mb-6">
                                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white flex items-center justify-center text-2xl sm:text-3xl font-bold shadow-lg">
                                                    {step.id}
                                                </div>
                                            </div>

                                            {/* Icon */}
                                            <div className="flex justify-center mb-6">
                                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 flex items-center justify-center">
                                                    <Icon name={step.icon} size={48} className="text-primary" />
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="text-center flex-1 flex flex-col justify-center">
                                                <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-primary">
                                                    {step.title}
                                                </h3>
                                                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex justify-center items-center gap-3 sm:gap-4 px-4 mt-8">
                        {steps.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveStep(index)}
                                className={`h-2.5 sm:h-3 rounded-full transition-all duration-500 ease-out ${
                                    index === activeStep
                                        ? 'w-10 sm:w-12 bg-primary shadow-md'
                                        : 'w-2.5 sm:w-3 bg-primary/10 hover:bg-primary/30'
                                }`}
                                aria-label={`Go to step ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Desktop Grid - visible only on lg screens and above */}
                <div className="max-w-6xl mx-auto mb-20 hidden lg:block">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                className={`relative transition-all duration-500 ${getAnimationClass(index, step.animation)}`}
                                onMouseEnter={() => setActiveStep(index)}
                            >
                                <div
                                    className={`group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border-2 transition-all duration-700 ease-out hover:border-primary/30 hover:shadow-md hover:transform hover:scale-[1.01] ${
                                        index === activeStep
                                            ? 'border-primary/60 shadow-lg transform scale-[1.02]'
                                            : 'border-primary/10'
                                    }`}
                                >
                                    {/* Step Number - Now the hover trigger */}
                                    <div 
                                        className={`absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-700 ease-out cursor-pointer ${
                                            index === activeStep
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-primary/10 text-slate-500 hover:bg-primary/20 hover:scale-110 hover:shadow-md'
                                        }`}
                                        onClick={() => setActiveStep(index)}
                                    >
                                        {step.id}
                                    </div>

                                    {/* Icon */}
                                    <div
                                        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-700 ease-out group-hover:shadow-md ${
                                            index === activeStep
                                                ? 'bg-gradient-to-br from-primary to-blue-600 text-white shadow-md transform scale-105'
                                                : 'bg-primary/10 text-slate-500'
                                        }`}
                                    >
                                        <Icon name={step.icon} size={32} />
                                    </div>

                                    {/* Content */}
                                    <h3
                                        className={`text-xl font-bold mb-4 transition-colors duration-700 ease-out ${
                                            index === activeStep ? 'text-primary' : 'text-slate-600'
                                        }`}
                                    >
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Connection Lines */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/10 to-primary/30 transform -translate-y-1/2"></div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex justify-center items-center gap-4">
                        {steps.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveStep(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-700 ease-out ${
                                    index === activeStep
                                        ? 'w-12 bg-primary shadow-md'
                                        : 'bg-primary/10 hover:bg-primary/30'
                                }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Feature Highlights */}
                <div className="max-w-5xl mx-auto mb-20">
                    <h2 className="text-3xl font-bold text-center text-primary mb-12">Why Choose MyChallan?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div
                            className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-700 ease-out hover:-translate-y-1 animate-fade-in-up"
                            style={{ animationDelay: '0.1s' }}
                        >
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="Zap" size={24} color="#10b981" />
                            </div>
                            <h3 className="text-lg font-semibold text-primary mb-3">Instant Processing</h3>
                            <p className="text-slate-500">Get your challan details instantly and pay within minutes. No waiting time.</p>
                        </div>

                        <div
                            className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-700 ease-out hover:-translate-y-1 animate-fade-in-up"
                            style={{ animationDelay: '0.2s' }}
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="Lock" size={24} color="#1E3A8A" />
                            </div>
                            <h3 className="text-lg font-semibold text-primary mb-3">100% Secure</h3>
                            <p className="text-slate-500">Your data is protected with bank-level encryption and secure payment gateways.</p>
                        </div>

                        <div
                            className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-700 ease-out hover:-translate-y-1 animate-fade-in-up"
                            style={{ animationDelay: '0.3s' }}
                        >
                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                                <Icon name="Smartphone" size={24} color="#9333ea" />
                            </div>
                            <h3 className="text-lg font-semibold text-primary mb-3">Mobile Friendly</h3>
                            <p className="text-slate-500">Pay your challans anytime, anywhere from your smartphone or computer.</p>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center animate-fade-in-up">
                    <div className="bg-card dark:bg-slate-900 rounded-3xl p-12 shadow-lg text-card-foreground max-w-4xl mx-auto border border-border">
                        <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Get Started?</h2>
                        <p className="text-xl mb-8 text-muted-foreground">
                            Join thousands of users who have simplified their challan payments with MyChallan.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/"
                                className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-700 ease-out transform hover:scale-105 shadow-md"
                            >
                                Check Your Challans Now
                            </Link>
                            <Link
                                to="/about"
                                className="px-8 py-4 bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/90 transition-all duration-700 ease-out transform hover:scale-105"
                            >
                                Learn More About Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
