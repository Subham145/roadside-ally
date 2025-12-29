import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

const FeatureCard = ({ icon: Icon, title, description, index = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-card rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-accent/30"
    >
      <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
      <div className="relative">
        <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
          <Icon className="w-7 h-7 text-accent" />
        </div>
        <h3 className="font-display font-semibold text-xl text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
