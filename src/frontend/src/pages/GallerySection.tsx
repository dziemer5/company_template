import { Badge } from "@/components/ui/badge";
import type { BeforeAfterItem } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const GALLERY_ITEMS: BeforeAfterItem[] = [
  {
    title: "Lakeside Pool Renovation",
    beforeLabel: "Neglected & Dated",
    afterLabel: "Luxury Retreat",
    beforeImage: "/assets/generated/pool-before-1.dim_800x500.jpg",
    afterImage: "/assets/generated/pool-after-1.dim_800x500.jpg",
    description:
      "A 1980s pool with cracked plaster and outdated features transformed into a resort-style showpiece with glass tile, LED lighting, and a new water feature.",
  },
  {
    title: "Backyard Oasis Creation",
    beforeLabel: "Plain Backyard",
    afterLabel: "Dream Oasis",
    beforeImage: "/assets/generated/pool-before-2.dim_800x500.jpg",
    afterImage: "/assets/generated/pool-after-2.dim_800x500.jpg",
    description:
      "An unused backyard space converted into a fully custom outdoor living destination complete with a freeform pool, waterfall, fire bowls, and outdoor kitchen.",
  },
];

interface SliderProps {
  item: BeforeAfterItem;
  index: number;
}

function BeforeAfterSlider({ item, index }: SliderProps) {
  const [position, setPosition] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-animate: sweep from 100 → 50 on first visibility
  useEffect(() => {
    if (hasAnimated) return;
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          setHasAnimated(true);
          const delay = 300 + index * 200;
          setTimeout(() => {
            setPosition(100);
            // Trigger RAF-based smooth sweep to 50
            const start = performance.now();
            const duration = 1500;
            const from = 100;
            const to = 50;
            function step(now: number) {
              const elapsed = now - start;
              const t = Math.min(elapsed / duration, 1);
              // ease-in-out cubic
              const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
              setPosition(from + (to - from) * eased);
              if (t < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          }, delay);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, index]);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(
      2,
      Math.min(98, ((clientX - rect.left) / rect.width) * 100),
    );
    setPosition(pct);
  }, []);

  const onMouseDown = useCallback(() => setIsDragging(true), []);
  const onMouseUp = useCallback(() => setIsDragging(false), []);
  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDragging) updatePosition(e.clientX);
    },
    [isDragging, updatePosition],
  );

  const onTouchStart = useCallback(() => setIsDragging(true), []);
  const onTouchEnd = useCallback(() => setIsDragging(false), []);
  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (isDragging && e.touches[0]) updatePosition(e.touches[0].clientX);
    },
    [isDragging, updatePosition],
  );

  useEffect(() => {
    const up = () => setIsDragging(false);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-card rounded-2xl overflow-hidden border shadow-card"
      data-ocid={`gallery.item.${index + 1}`}
    >
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative select-none overflow-hidden cursor-col-resize"
        style={{ aspectRatio: "8/5" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        data-ocid={`gallery.slider.${index + 1}`}
        aria-label={`Before and after slider for ${item.title}`}
      >
        {/* After image (full) */}
        <img
          src={item.afterImage}
          alt={`After: ${item.title}`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            width: `${position}%`,
            transition: isDragging ? "none" : "width 0.02s linear",
          }}
        >
          <img
            src={item.beforeImage}
            alt={`Before: ${item.title}`}
            className="absolute inset-0 h-full object-cover"
            style={{ width: `${(100 / position) * 100}%`, maxWidth: "none" }}
            draggable={false}
          />
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] z-10"
          style={{
            left: `${position}%`,
            transition: isDragging ? "none" : "left 0.02s linear",
          }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-hover flex items-center justify-center gap-0.5 z-20">
            <ChevronLeft className="w-3.5 h-3.5 text-foreground" />
            <ChevronRight className="w-3.5 h-3.5 text-foreground" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-foreground/70 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {item.beforeLabel}
          </span>
        </div>
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-accent/90 backdrop-blur-sm text-accent-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
            {item.afterLabel}
          </span>
        </div>
      </div>

      {/* Caption */}
      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-foreground mb-1.5">
          {item.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {item.description}
        </p>
        <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
          <span className="w-4 h-0.5 bg-primary/40 rounded-full inline-block" />
          Drag the slider to reveal the transformation
        </p>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20 bg-background"
      data-ocid="gallery.section"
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
            Before &amp; After
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            See the Transformation
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Drag the slider to reveal the stunning difference our work makes.
            Every project tells a story of renewal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {GALLERY_ITEMS.map((item, i) => (
            <BeforeAfterSlider key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
