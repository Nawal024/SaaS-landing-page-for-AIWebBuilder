import { Facebook, Twitter, Linkedin, Github, Package, Building2, Shield, Headphones } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "FAQ", href: "#faq" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Blog", href: "#blog" },
      { name: "Contact", href: "#contact" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
    ],
    support: [
      { name: "Help Center", href: "#help" },
      { name: "Documentation", href: "#docs" },
      { name: "API Reference", href: "#api" },
      { name: "Status", href: "#status" },
    ],
  };

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#facebook", label: "Facebook" },
    { icon: <Twitter className="h-5 w-5" />, href: "#twitter", label: "Twitter" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#linkedin", label: "LinkedIn" },
    { icon: <Github className="h-5 w-5" />, href: "#github", label: "GitHub" },
  ];

  const sectionIcons = {
    product: <Package className="h-5 w-5 mr-2" />,
    company: <Building2 className="h-5 w-5 mr-2" />,
    legal: <Shield className="h-5 w-5 mr-2" />,
    support: <Headphones className="h-5 w-5 mr-2" />,
  };

  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animation bg-gradient-to-b from-muted/40 via-background to-muted/60 opacity-60" />
      
      {/* Floating blob shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl blob-animation opacity-20" style={{ animationDelay: "3s" }} />

      <div className="container py-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-2 md:col-span-1 fade-up">
            <h3 className="text-xl font-bold gradient-text mb-4">
              AIWebBuilder 🚀
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Build stunning websites in minutes with the power of AI. No coding required.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="fade-up" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-semibold mb-4 flex items-center text-accent">
              {sectionIcons.product}
              Product
            </h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="fade-up" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-semibold mb-4 flex items-center text-accent">
              {sectionIcons.company}
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="fade-up" style={{ animationDelay: "0.3s" }}>
            <h4 className="font-semibold mb-4 flex items-center text-accent">
              {sectionIcons.legal}
              Legal
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="fade-up" style={{ animationDelay: "0.4s" }}>
            <h4 className="font-semibold mb-4 flex items-center text-accent">
              {sectionIcons.support}
              Support
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 fade-up" style={{ animationDelay: "0.5s" }}>
            <p className="text-sm text-muted-foreground">
              © {currentYear} AIWebBuilder. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground text-center md:text-right">
              We respect your privacy and handle your data in accordance with GDPR and other applicable regulations.
              <br />
              Your data is encrypted and stored securely. We never sell your information to third parties.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
