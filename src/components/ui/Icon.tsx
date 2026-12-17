import {
  ArrowRight, Award, BadgeCheck, BedDouble, Boxes, Brush, ChefHat, Droplets, Eye, Factory, FileText, FlaskConical,
  Gauge, GraduationCap, Handshake, HeartHandshake, Leaf, Lightbulb, Package, ScrollText, ShieldCheck, Stethoscope,
  Target, Truck, Users, UtensilsCrossed, WashingMachine, Wind, Wrench, Zap, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  ArrowRight, Award, BadgeCheck, BedDouble, Boxes, Brush, ChefHat, Droplets, Eye, Factory, FileText, FlaskConical,
  Gauge, GraduationCap, Handshake, HeartHandshake, Leaf, Lightbulb, Package, ScrollText, ShieldCheck, Stethoscope,
  Target, Truck, Users, UtensilsCrossed, WashingMachine, Wind, Wrench, Zap,
};

export function Icon({ name, className, strokeWidth = 1.6 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = icons[name] ?? ArrowRight;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}
