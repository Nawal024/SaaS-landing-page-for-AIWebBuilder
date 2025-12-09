import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Bot, Zap, Palette, BarChart3 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  modalContent: React.ReactNode;
  index: number;
}

function FeatureCard({ icon, title, description, modalContent, index }: FeatureCardProps) {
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
      <Card className="h-full premium-card glass-effect border-0 hover:glow-effect group relative overflow-hidden flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-500" />
        
        <CardHeader className="relative z-10 flex-grow">
          <div className="mb-4 text-primary group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
            {icon}
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent className="relative z-10 mt-auto">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full hover:bg-accent hover:text-accent-foreground transition-all">
                Learn More
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>Detailed information about this feature</DialogDescription>
              </DialogHeader>
              {modalContent}
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}

function CircularProgress({ percentage }: { percentage: number }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-muted"
        />
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-accent transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold">{progress}%</span>
      </div>
    </div>
  );
}

function MiniGallery() {
  const templates = [
    { name: "Modern", color: "bg-blue-500" },
    { name: "Minimal", color: "bg-purple-500" },
    { name: "Bold", color: "bg-pink-500" },
    { name: "Classic", color: "bg-green-500" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {templates.map((template, index) => (
        <div
          key={index}
          className={`${template.color} rounded-lg p-6 text-white font-semibold text-center hover:scale-105 transition-transform cursor-pointer`}
        >
          {template.name}
        </div>
      ))}
    </div>
  );
}

function AnimatedChart() {
  const [bars, setBars] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBars([65, 85, 45, 90]);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-end justify-around h-40 gap-2">
      {bars.map((height, index) => (
        <div
          key={index}
          className="bg-primary rounded-t-lg w-12 transition-all duration-1000 ease-out"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export default function Features() {
  const features = [
    {
      icon: <Bot className="h-12 w-12" />,
      title: "AI-Powered Design",
      description: "Our advanced AI understands your vision and creates beautiful, professional websites tailored to your needs.",
      modalContent: (
        <div className="space-y-4">
          <p>
            AIWebBuilder uses cutting-edge machine learning algorithms to analyze your requirements and generate pixel-perfect designs.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Natural language processing for understanding your vision</li>
            <li>Smart layout generation based on industry best practices</li>
            <li>Automatic color scheme selection and typography pairing</li>
            <li>Responsive design optimization for all devices</li>
          </ul>
        </div>
      ),
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Instant Deployment",
      description: "Go live in seconds with one-click deployment to our global CDN. No server setup or configuration required.",
      modalContent: (
        <div className="space-y-4">
          <p>Deploy your website instantly to our lightning-fast global network.</p>
          <CircularProgress percentage={95} />
          <p className="text-center text-sm text-muted-foreground">
            Average deployment speed: 3.2 seconds
          </p>
        </div>
      ),
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: "Customizable Templates",
      description: "Choose from hundreds of professionally designed templates and customize every aspect to match your brand.",
      modalContent: (
        <div className="space-y-4">
          <p>Explore our extensive template library and make it your own.</p>
          <MiniGallery />
          <p className="text-sm text-muted-foreground">
            All templates are fully responsive and optimized for performance.
          </p>
        </div>
      ),
    },
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "Analytics Dashboard",
      description: "Track your website's performance with real-time analytics and insights to grow your online presence.",
      modalContent: (
        <div className="space-y-4">
          <p>Monitor your website's success with comprehensive analytics.</p>
          <AnimatedChart />
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Real-time visitor tracking</li>
            <li>Conversion rate optimization</li>
            <li>Traffic source analysis</li>
            <li>User behavior insights</li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animation bg-gradient-to-b from-muted/30 via-muted/10 to-background opacity-50" />
      
      {/* Floating blob shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 fade-up">
            Powerful Features for Everyone
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto fade-up" style={{ animationDelay: "0.1s" }}>
            Everything you need to create, launch, and grow your online presence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
