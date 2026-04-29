import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Leaf,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Waves,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  {
    icon: Waves,
    title: "Custom Pool Design",
    description:
      "From freeform naturalistic designs to sleek geometric pools — every detail tailored to your vision, property, and lifestyle.",
    features: [
      "3D rendering previews",
      "Structural engineering",
      "Material selection",
    ],
    color: "text-primary",
    bg: "bg-primary/8",
  },
  {
    icon: Sparkles,
    title: "Pool Renovation",
    description:
      "Breathe new life into an aging pool. We resurface, retile, replumb, and modernize with today's most luxurious materials.",
    features: [
      "Full resurfacing",
      "Tile & coping upgrade",
      "Equipment replacement",
    ],
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    icon: Leaf,
    title: "Water Features",
    description:
      "Cascading waterfalls, serene fountains, fire-and-water bowls, grottos, and infinity edges that create unforgettable spaces.",
    features: ["Waterfalls & grottos", "Fire & water bowls", "Infinity edges"],
    color: "text-primary",
    bg: "bg-primary/8",
  },
  {
    icon: Wrench,
    title: "Maintenance Plans",
    description:
      "Keep your investment pristine year-round with our comprehensive weekly and monthly pool service programs.",
    features: [
      "Weekly chemical service",
      "Equipment inspections",
      "Seasonal openings",
    ],
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    icon: ShieldCheck,
    title: "Safety Upgrades",
    description:
      "Modern safety barriers, anti-entrapment drain covers, pool alarms, and automation systems for peace of mind.",
    features: ["Safety fencing", "Automation controls", "LED lighting"],
    color: "text-primary",
    bg: "bg-primary/8",
  },
  {
    icon: Lightbulb,
    title: "Smart Pool Systems",
    description:
      "Control heating, lighting, water chemistry, and more from your smartphone with cutting-edge automation technology.",
    features: [
      "App-based control",
      "Auto chemical dosing",
      "Energy optimization",
    ],
    color: "text-accent",
    bg: "bg-accent/8",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 bg-muted/30"
      data-ocid="services.section"
    >
      <div className="container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Badge
            variant="outline"
            className="mb-4 text-primary border-primary/30 font-semibold"
          >
            What We Do
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            End-to-end aquatic design and construction — from initial concept
            through final splash and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                data-ocid={`services.item.${i + 1}`}
              >
                <Card className="h-full border shadow-card hover:shadow-hover transition-smooth group">
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-xl ${svc.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}
                    >
                      <Icon className={`w-6 h-6 ${svc.color}`} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {svc.description}
                    </p>
                    <ul className="space-y-1">
                      {svc.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${svc.color.replace("text-", "bg-")}`}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
