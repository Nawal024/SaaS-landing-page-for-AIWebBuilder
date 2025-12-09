import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [count, setCount] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animated counter using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounter();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounter = () => {
    const duration = 2000; // 2 seconds
    const target = 10000;
    const startTime = Date.now();

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * target);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Parallax Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background z-10" />
          <img
            src="/hero-bg.png"
            alt="Modern website builder interface showing design tools and templates"
            className="w-full h-full object-cover opacity-40"
            loading="eager"
            width="2114"
            height="1292"
          />
        </div>

        {/* Hero Content */}
        <div className="container relative z-20 text-center px-4 py-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
            Build Stunning Websites
            <br />
            in Minutes with AI
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            No coding needed. Describe your idea, and AIWebBuilder does the rest.
          </p>
          
          <p className="text-lg md:text-xl font-semibold mb-8">
            Join{" "}
            <span ref={countRef} className="text-primary font-bold">
              {count.toLocaleString()}+
            </span>{" "}
            users!
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6 group"
              onClick={() => {
                const element = document.getElementById("signup");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Start Building Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 group"
              onClick={() => setIsVideoOpen(true)}
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>AIWebBuilder Demo</DialogTitle>
            <DialogDescription>
              See how easy it is to build your dream website with AI
            </DialogDescription>
          </DialogHeader>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Play className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Demo video placeholder</p>
              <p className="text-sm text-muted-foreground mt-2">
                In production, embed your actual demo video here
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
