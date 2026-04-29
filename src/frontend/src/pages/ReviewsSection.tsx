import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useReviews } from "@/hooks/useQueries";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const STATIC_REVIEWS = [
  {
    id: 1n,
    clientName: "Rebecca & James Thornton",
    titleOrCompany: "Homeowners, Naples FL",
    quote:
      "AquaVision turned our tired backyard into something we see on magazine covers. The attention to detail is second to none — our neighbors can't stop asking who built it.",
    starRating: 5n,
    createdAt: 0n,
  },
  {
    id: 2n,
    clientName: "Marco Vega",
    titleOrCompany: "Owner, Casa del Sol Resort",
    quote:
      "We hired AquaVision to renovate our resort pool complex. They delivered on time, on budget, and the results absolutely exceeded our expectations. Guests consistently comment on the pool.",
    starRating: 5n,
    createdAt: 0n,
  },
  {
    id: 3n,
    clientName: "Sarah & Tom Brightwell",
    titleOrCompany: "Homeowners, Sarasota FL",
    quote:
      "From the first design consultation to the final walkthrough, the whole team was professional, communicative, and genuinely passionate about their craft. Highly recommend.",
    starRating: 5n,
    createdAt: 0n,
  },
  {
    id: 4n,
    clientName: "Dr. Alicia Chambers",
    titleOrCompany: "Medical Professional & Homeowner",
    quote:
      "The infinity pool they designed for us is simply breathtaking. The weekly maintenance team is prompt and thorough. Total peace of mind from start to finish.",
    starRating: 5n,
    createdAt: 0n,
  },
  {
    id: 5n,
    clientName: "Derek & Fiona Walsh",
    titleOrCompany: "Homeowners, Bonita Springs FL",
    quote:
      "We've worked with two other pool companies before. AquaVision is in a completely different league. The smart automation system alone is worth every penny.",
    starRating: 5n,
    createdAt: 0n,
  },
  {
    id: 6n,
    clientName: "Lucinda Hart",
    titleOrCompany: "Interior Designer & Client",
    quote:
      "As a designer myself, I have very high standards. AquaVision not only met them — they pushed the design further than I imagined. The water feature is a true piece of art.",
    starRating: 5n,
    createdAt: 0n,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-4 h-4 ${n <= count ? "text-accent fill-accent" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { data: backendReviews, isLoading } = useReviews();
  const reviews =
    backendReviews && backendReviews.length > 0
      ? backendReviews
      : STATIC_REVIEWS;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (idx: number, dir?: number) => {
      const next = (idx + reviews.length) % reviews.length;
      setDirection(dir ?? (next > activeIndex ? 1 : -1));
      setActiveIndex(next);
    },
    [activeIndex, reviews.length],
  );

  const prev = useCallback(
    () => goTo(activeIndex - 1, -1),
    [activeIndex, goTo],
  );
  const next = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    if (isPaused || isLoading) return;
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((i) => (i + 1) % reviews.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, isLoading, reviews.length]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section
      id="reviews"
      className="py-20 bg-muted/30"
      data-ocid="reviews.section"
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
            Client Stories
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Over 500 families and businesses trust AquaVision to deliver
            flawless results — and they love to share their experience.
          </p>
        </motion.div>

        {/* Overall rating banner */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10 p-5 bg-card rounded-2xl border shadow-card max-w-sm mx-auto"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center">
            <div className="font-display text-4xl font-bold text-foreground">
              4.9
            </div>
            <StarRating count={5} />
            <div className="text-xs text-muted-foreground mt-1">
              Based on 200+ reviews
            </div>
          </div>
          <div className="w-px h-14 bg-border" />
          <div className="text-center">
            <div className="font-display text-4xl font-bold text-foreground">
              500+
            </div>
            <div className="text-sm text-muted-foreground">Projects</div>
            <div className="text-xs text-muted-foreground">Since 2004</div>
          </div>
        </motion.div>

        {/* Carousel */}
        {isLoading ? (
          <Card className="border shadow-card max-w-2xl mx-auto">
            <CardContent
              className="p-8 space-y-4"
              data-ocid="reviews.loading_state"
            >
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-24 w-full" />
              <div className="flex items-center gap-2 pt-2">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3 w-36" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div
            className="relative max-w-2xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Card viewport */}
            <div className="overflow-hidden px-1 py-2">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  data-ocid={`reviews.item.${activeIndex + 1}`}
                >
                  <Card className="border shadow-card">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <StarRating
                          count={Number(reviews[activeIndex]?.starRating ?? 5n)}
                        />
                        <Quote className="w-6 h-6 text-primary/25 flex-shrink-0" />
                      </div>
                      <p className="text-foreground text-base leading-relaxed mb-6 min-h-[5rem]">
                        "{reviews[activeIndex]?.quote}"
                      </p>
                      <div className="flex items-center gap-3 pt-4 border-t">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-sm text-primary flex-shrink-0">
                          {reviews[activeIndex]?.clientName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-foreground truncate">
                            {reviews[activeIndex]?.clientName}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {reviews[activeIndex]?.titleOrCompany}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                aria-label="Previous review"
                data-ocid="reviews.prev_button"
                className="rounded-full"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              {/* Dot indicators */}
              <div className="flex gap-2" data-ocid="reviews.dots">
                {reviews.map((review, i) => (
                  <button
                    type="button"
                    key={String(review.id)}
                    onClick={() => goTo(i)}
                    aria-label={`Go to review ${i + 1}`}
                    data-ocid={`reviews.dot.${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "bg-primary w-5"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={next}
                aria-label="Next review"
                data-ocid="reviews.next_button"
                className="rounded-full"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
