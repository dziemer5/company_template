import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowDown, Star, Waves } from "lucide-react";
import { motion } from "motion/react";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const STATS = [
  { value: "500+", label: "Projects Completed" },
  { value: "20yr", label: "Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "4.9★", label: "Average Rating" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/assets/generated/hero-pool.dim_1400x700.jpg"
          alt="Luxury pool by AquaVision"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container flex-1 flex flex-col justify-center py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5 bg-accent/90 text-accent-foreground border-0 font-semibold tracking-wide px-3 py-1">
              <Star className="w-3.5 h-3.5 mr-1.5 fill-current" />
              Rated #1 Aquatic Design Studio
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Breathtaking <span className="text-accent">Water Spaces</span>{" "}
            Crafted for Life
          </motion.h1>

          <motion.p
            className="text-white/85 text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            From concept to completion — AquaVision designs and builds luxury
            pools, spas, and water features that transform your outdoor living
            experience.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-7 h-12"
              onClick={() => scrollToSection("gallery")}
              data-ocid="hero.gallery_cta_button"
            >
              <Waves className="w-5 h-5 mr-2" />
              See Transformations
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white bg-white/10 hover:bg-white/20 font-semibold text-base px-7 h-12 backdrop-blur-sm"
              onClick={() => scrollToSection("contact")}
              data-ocid="hero.contact_cta_button"
            >
              Get a Free Quote
            </Button>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20"
            >
              <div className="font-display font-bold text-2xl text-white">
                {stat.value}
              </div>
              <div className="text-white/70 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("services")}
        className="relative mx-auto mb-8 flex flex-col items-center gap-1 text-white/60 hover:text-white/90 transition-colors"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        aria-label="Scroll to services"
        data-ocid="hero.scroll_button"
      >
        <span className="text-xs font-medium tracking-widest uppercase">
          Explore
        </span>
        <ArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
