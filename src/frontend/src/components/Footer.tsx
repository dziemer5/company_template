import { Waves } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const SOCIAL_LINKS = [
  { icon: SiFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: SiX, href: "https://x.com", label: "X Twitter" },
  { icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
];

const FOOTER_LINKS = [
  {
    title: "Services",
    items: [
      { label: "Aquatic Design", href: "#services" },
      { label: "Pool Renovation", href: "#services" },
      { label: "Water Features", href: "#services" },
      { label: "Maintenance", href: "#services" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "#" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#reviews" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

function scrollToSection(href: string) {
  if (href === "#") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t" data-ocid="footer.section">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => scrollToSection("#")}
              className="flex items-center gap-2 font-display font-bold text-xl text-foreground mb-3"
              data-ocid="footer.logo"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Waves className="w-4 h-4 text-primary-foreground" />
              </div>
              <span>AquaVision</span>
            </button>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Transforming ordinary water spaces into extraordinary aquatic
              experiences. Serving clients since 2004.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-5">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  data-ocid={`footer.${label.toLowerCase().replace(/[^a-z0-9]/g, "_")}_link`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-ocid={`footer.${item.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} AquaVision. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
