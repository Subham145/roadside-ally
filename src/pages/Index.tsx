import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";
import StepCard from "@/components/StepCard";
import TestimonialCard from "@/components/TestimonialCard";
import StatCard from "@/components/StatCard";
import heroImage from "@/assets/hero-image.jpg";
import {
  Car,
  Wrench,
  Clock,
  MapPin,
  Shield,
  Phone,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Smartphone,
  CreditCard,
  Headphones,
  Star,
  Truck,
  Battery,
  Fuel,
  Key,
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock assistance whenever you need it. Our team is always ready to help, day or night.",
    },
    {
      icon: MapPin,
      title: "GPS Location Tracking",
      description: "Automatic location detection ensures help finds you quickly, even in unfamiliar areas.",
    },
    {
      icon: Zap,
      title: "Quick Response Time",
      description: "Average response time of under 30 minutes. Get back on the road faster than ever.",
    },
    {
      icon: Shield,
      title: "Verified Mechanics",
      description: "All service providers are thoroughly vetted, certified, and background-checked for your safety.",
    },
    {
      icon: CreditCard,
      title: "Transparent Pricing",
      description: "No hidden fees or surprises. See the exact cost before confirming your service request.",
    },
    {
      icon: Headphones,
      title: "Live Support",
      description: "Real-time tracking and communication with your assigned mechanic throughout the service.",
    },
  ];

  const howItWorks = [
    {
      icon: Smartphone,
      title: "Request Assistance",
      description: "Open the app, select your vehicle type and describe the issue. Your location is detected automatically.",
    },
    {
      icon: Users,
      title: "Get Matched",
      description: "Our system instantly connects you with the nearest available and qualified service provider.",
    },
    {
      icon: Truck,
      title: "Track in Real-Time",
      description: "Watch your mechanic's progress on the map and receive live updates on their ETA.",
    },
    {
      icon: CheckCircle,
      title: "Problem Solved",
      description: "Get your vehicle fixed on-site or towed safely. Pay securely through the app.",
    },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Wrench, value: "2,000+", label: "Verified Mechanics" },
    { icon: Clock, value: "<30min", label: "Avg Response Time" },
    { icon: Star, value: "4.9", label: "App Rating" },
  ];

  const services = [
    { icon: Wrench, title: "Mechanical Repairs", description: "On-spot fixes for common mechanical issues" },
    { icon: Truck, title: "Towing Service", description: "Safe transport to the nearest garage" },
    { icon: Battery, title: "Battery Jump Start", description: "Quick battery revival to get you moving" },
    { icon: Fuel, title: "Fuel Delivery", description: "Emergency fuel when you run dry" },
    { icon: Key, title: "Lockout Assistance", description: "Locked out? We'll get you back in" },
    { icon: Car, title: "Flat Tire Change", description: "Rapid tire replacement service" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Daily Commuter",
      content: "RoadRescue saved me when my car broke down at midnight on a deserted highway. The mechanic arrived in 20 minutes and fixed the issue on the spot. Absolutely lifesaving!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Business Owner",
      content: "As a fleet manager, having reliable roadside assistance is crucial. RoadRescue's quick response time and professional service have made them our go-to solution.",
      rating: 5,
    },
    {
      name: "Emily Williams",
      role: "Road Trip Enthusiast",
      content: "Got a flat tire during our family road trip. The app was so easy to use, and help arrived faster than expected. The kids barely had time to get bored!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Roadside Assistance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-4 h-4" />
                Fast & Reliable Roadside Assistance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
            >
              Stranded on the Road?{" "}
              <span className="text-gradient-accent">Help is Minutes Away</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed"
            >
              Connect instantly with verified mechanics near you. Whether it's a flat tire, dead battery, or engine trouble – we've got you covered 24/7.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/auth/signup">
                  Get Help Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <Link to="/auth/login?role=mechanic">
                  <Wrench className="w-5 h-5" />
                  Join as Mechanic
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-6 mt-12"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-accent-foreground text-sm font-bold border-2 border-background"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Trusted by 50,000+ drivers
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-hero border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={stat.label} {...stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
              Everything You Need for{" "}
              <span className="text-gradient-accent">Peace of Mind</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              From the moment you request help to getting back on the road, we ensure a seamless experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Our Services
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
              Comprehensive Roadside{" "}
              <span className="text-gradient-accent">Solutions</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Whatever the issue, we have the right service to get you moving again.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border/50 flex items-start gap-4 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
                How It Works
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                Get Help in{" "}
                <span className="text-gradient-accent">4 Simple Steps</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our streamlined process ensures you get the help you need as quickly as possible.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/auth/signup">
                  Start Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>

            <div>
              {howItWorks.map((step, index) => (
                <StepCard
                  key={step.title}
                  {...step}
                  step={index + 1}
                  isLast={index === howItWorks.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Testimonials
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
              What Our Customers{" "}
              <span className="text-gradient-accent">Say</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Join thousands of satisfied customers who trust RoadRescue for their roadside needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.name} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-primary rounded-3xl p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-4">
                Ready to Hit the Road with Confidence?
              </h2>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
                Download RoadRescue today and never worry about breakdowns again. Your safety is just a tap away.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  size="xl"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow"
                  asChild
                >
                  <Link to="/auth/signup">
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Phone className="w-5 h-5" />
                  Call 1-800-RESCUE
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
