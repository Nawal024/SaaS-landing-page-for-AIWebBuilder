import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function CTASection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    toast.success("Thanks for signing up! Check your email for next steps.");
    setEmail("");
  };

  return (
    <section id="signup" className="py-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animation bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10" />
      
      {/* Floating blob shapes */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/15 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-30" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/15 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-30" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 right-10 w-64 h-64 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" style={{ animationDelay: "4s" }} />

      {/* Particle effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-3 h-3 bg-primary rounded-full animate-pulse float-animation" />
        <div className="absolute top-20 right-20 w-2 h-2 bg-accent rounded-full animate-pulse float-animation" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-primary rounded-full animate-pulse float-animation" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-10 right-1/3 w-3 h-3 bg-accent rounded-full animate-pulse float-animation" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 fade-up">
            Ready to Build Your Dream Website?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 fade-up" style={{ animationDelay: "0.1s" }}>
            Join thousands of users who are already creating stunning websites with AI. 
            Start your free trial today—no credit card required.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto fade-up" style={{ animationDelay: "0.2s" }}>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 text-base glass-effect border-0 bg-white/10 backdrop-blur-md placeholder:text-muted-foreground/50 focus:bg-white/20 transition-all"
              aria-label="Email address"
            />
            <Button
              type="submit"
              size="lg"
              className="bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 text-accent-foreground font-semibold group h-12 transition-all"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="text-sm text-muted-foreground mt-4 fade-up" style={{ animationDelay: "0.3s" }}>
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </section>
  );
}
