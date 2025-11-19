import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import NewsletterDialog from './NewsletterDialog';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLive, setIsLive] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const numbersRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set target date to November 30, 2025 at midnight
    const targetDate = new Date('2025-11-30T00:00:00').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsLive(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // GSAP entrance animations
    const ctx = gsap.context(() => {
      // Fade in background
      gsap.from(containerRef.current, {
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
      });

      // Fade in hero text
      gsap.from(heroRef.current, {
        opacity: 0,
        y: -30,
        duration: 1.2,
        delay: 0.3,
        ease: 'power3.out',
      });

      // Slide up countdown numbers
      gsap.from('.countdown-item', {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
        delay: 0.6,
        ease: 'power3.out',
      });

      // Pulsing glow animation on numbers
      gsap.to('.countdown-number', {
        textShadow: '0 0 60px rgba(255, 255, 255, 0.4), 0 0 30px rgba(255, 255, 255, 0.2)',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden"
    >
      {/* Backdrop Image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/backdrop.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Animated gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.05) 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 15s ease infinite',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Text */}
        <div ref={heroRef} className="text-center mb-16 md:mb-24">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8 md:mb-12">
            <img 
              src="/BCA LOGOS-1.png" 
              alt="Blank Canvas Agency Logo" 
              className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 object-contain"
            />
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground/80 font-light italic mt-4 tracking-wide">
              culture architects, shaping african brands one canvas at a time
            </p>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-4 md:mb-6 tracking-tight text-glow font-bodoni">
            Blank Canvas Agency
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-muted-foreground mb-6">
            {isLive ? 'We Are Live!' : 'Launching Soon'}
          </p>
          {!isLive && (
            <Button
              onClick={() => setIsDialogOpen(true)}
              size="lg"
              className="font-bodoni text-lg px-8 py-6 mt-4 bg-transparent border-2 border-white/30 text-white hover:bg-transparent hover:border-white/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
            >
              Notify Me
            </Button>
          )}
        </div>

        {/* Countdown or Live Message */}
        {!isLive ? (
          <div ref={numbersRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12 max-w-5xl mx-auto">
            {[
              { value: timeLeft.days, label: 'Days' },
              { value: timeLeft.hours, label: 'Hours' },
              { value: timeLeft.minutes, label: 'Minutes' },
              { value: timeLeft.seconds, label: 'Seconds' },
            ].map((item, index) => (
              <div key={index} className="countdown-item flex flex-col items-center">
                <div className="countdown-glow bg-secondary/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 lg:p-10 w-full border border-border/50">
                  <div className="countdown-number text-5xl md:text-6xl lg:text-8xl font-black text-foreground tabular-nums">
                    {formatNumber(item.value)}
                  </div>
                </div>
                <div className="text-sm md:text-base lg:text-xl font-light text-muted-foreground mt-4 uppercase tracking-widest">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl md:text-8xl lg:text-9xl font-black text-foreground text-glow animate-pulse-glow">
              We Are Live!
            </div>
          </div>
        )}

        {/* Target Date Info */}
        <div className="text-center mt-16 md:mt-24">
          <p className="text-sm md:text-base text-muted-foreground/70 font-light">
            Launching November 30, 2025 at Midnight
          </p>
          <p className="text-sm md:text-base text-muted-foreground/70 font-light">
            <a href="https://www.anlusi.co.za/" target="_blank" rel="noopener noreferrer" className="underline">
              Developed by Anlusi Labs
            </a>
          </p>
        </div>
      </div>

      {/* Newsletter Dialog */}
      <NewsletterDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
};

export default CountdownTimer;
