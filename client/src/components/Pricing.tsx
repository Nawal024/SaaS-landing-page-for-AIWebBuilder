import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out AIWebBuilder",
    features: [
      "1 website",
      "Basic templates",
      "Community support",
      "AIWebBuilder branding",
      "Basic analytics",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "Best for professionals and growing businesses",
    features: [
      "Unlimited websites",
      "Premium templates",
      "Priority support",
      "Custom domain",
      "Advanced analytics",
      "No AIWebBuilder branding",
      "SEO optimization",
      "A/B testing",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "For large teams and organizations",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Custom integrations",
      "API access",
      "White-label solution",
      "Advanced security",
      "SLA guarantee",
      "Training & onboarding",
    ],
    cta: "Contact Sales",
  },
];

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

function PricingCard({ plan, index }: PricingCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-800 stagger-${index + 1} ${
        isVisible ? "opacity-100 translate-y-0 fade-up" : "opacity-0 translate-y-8"
      }`}
    >
      <Card
   className={`relative transition-all duration-300 premium-card group overflow-visible flex flex-col min-h-[600px] ${
    plan.popular
      ? "border-0 shadow-2xl glow-effect"
      : "glass-effect border-0"
  }`}
      >
        {/* Gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${
          plan.popular
            ? "from-primary/10 via-accent/5 to-transparent"
            : "from-muted/5 via-transparent to-muted/5"
        } group-hover:from-primary/15 group-hover:to-accent/10 transition-all duration-500`} />

        {plan.popular && (
          <div className="absolute -top2 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
              <Sparkles className="h-4 w-4" />
              Most Popular
            </div>
          </div>
        )}

        <CardHeader className="text-center pb-8 pt-8 relative z-10">
          <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
          <div className="mb-2">
            <span className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {plan.price}
            </span>
            <span className="text-muted-foreground ml-2">/ {plan.period}</span>
          </div>
          <CardDescription className="text-base">
            {plan.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="relative z-10 flex-grow">
          <ul className="space-y-3">
            {plan.features.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-start gap-3 group/item">
                <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="relative z-10 mt-auto">
          <Button
            className={`w-full font-semibold transition-all ${
              plan.popular
                ? "bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105"
                : "bg-accent hover:bg-accent/90"
            }`}
            size="lg"
            onClick={() => {
              const element = document.getElementById("signup");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {plan.cta}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animation bg-gradient-to-b from-muted/20 via-background to-accent/10 opacity-50" />
      
      {/* Floating blob shapes */}
      <div className="absolute top-40 left-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" />
      <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" style={{ animationDelay: "4s" }} />

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 fade-up">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto fade-up" style={{ animationDelay: "0.1s" }}>
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8 fade-up" style={{ animationDelay: "0.2s" }}>
          All plans include SSL certificate, 99.9% uptime guarantee, and automatic backups.
        </p>
      </div>
    </section>
  );
}
