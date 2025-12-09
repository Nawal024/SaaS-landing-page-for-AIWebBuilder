import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState, useEffect } from "react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Founder",
    company: "TechStart Inc.",
    content: "AIWebBuilder transformed our online presence in just days. The AI understood exactly what we needed and delivered a stunning website that converted 3x better than our old one.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "GrowthLabs",
    content: "I was skeptical about AI-generated websites, but AIWebBuilder exceeded all expectations. The customization options are endless, and the deployment was instant. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Small Business Owner",
    company: "Artisan Bakery",
    content: "As someone with zero coding experience, AIWebBuilder was a game-changer. I built a professional website in under an hour, and my customers love it. The analytics dashboard helps me understand my audience better.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animation bg-gradient-to-b from-background via-accent/5 to-muted/30 opacity-50" />
      
      {/* Floating blob shapes */}
      <div className="absolute top-10 right-20 w-80 h-80 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" />
      <div className="absolute bottom-10 left-20 w-80 h-80 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" style={{ animationDelay: "3s" }} />

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 fade-up">
            Loved by Thousands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto fade-up" style={{ animationDelay: "0.1s" }}>
            See what our users have to say about their experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-4">
          <div className="relative">
            {/* Testimonial Card */}
            <div
              className="overflow-visible"
              role="region"
              aria-live="polite"
              aria-label="Customer testimonials"
            >
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <Card className="premium-card glass-effect border-0 glow-effect relative overflow-hidden">
                      {/* Gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                      
                      <CardContent className="pt-8 pb-8 relative z-10">
                        <div className="flex gap-1 mb-4 justify-center">
                          {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                          ))}
                        </div>
                        <blockquote className="text-lg md:text-xl text-center mb-6 italic">
                          "{testimonial.content}"
                        </blockquote>
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {testimonial.name.charAt(0)}
                          </div>
                          <p className="font-semibold text-lg">{testimonial.name}</p>
                          <p className="text-muted-foreground">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                aria-label="Previous testimonial"
                className="rounded-full hover:bg-accent hover:text-accent-foreground transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-primary"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                aria-label="Next testimonial"
                className="rounded-full hover:bg-accent hover:text-accent-foreground transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
