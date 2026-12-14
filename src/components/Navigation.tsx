import { useEffect, useState } from "react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Ask AI", href: "#ask" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/JiwiKiwi19", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/jiwon-lee-7614362ab", label: "LinkedIn" },
  { icon: Mail, href: "mailto:ousfame5@gmail.com", label: "Email" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (window.scrollY < 200) setActive("");
    const onScroll = () => { if (window.scrollY < 200) setActive(""); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }); },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const social = (size: number) =>
    socialLinks.map(({ icon: Icon, href, label }) => (
      <a
        key={label}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label={label}
        className="inline-flex h-10 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon size={size} />
      </a>
    ));

  return (
    <nav aria-label="Primary" className="board fixed inset-x-0 top-0 z-50 border-b border-border">
      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
        <div className="flex h-14 items-center justify-between gap-4">
          <a href="#top" className="font-display text-2xl font-black leading-none transition-opacity hover:opacity-70">
            Jiwon Lee
            <span className="sr-only">, back to top</span>
          </a>

          <ul className="ml-auto hidden items-center md:flex">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex h-14 items-center border-b-[3px] border-t-[3px] border-t-transparent px-2.5 text-sm font-bold transition-colors lg:px-3",
                      isActive
                        ? "border-b-primary text-foreground"
                        : "border-b-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-1 md:flex">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary !min-h-9 !px-3">
              Résumé
            </a>
            {social(17)}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="animate-fade-in border-t border-border pb-5 md:hidden">
            <ul>
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block border-b border-border py-3 font-display text-2xl font-extrabold transition-opacity hover:opacity-70"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Résumé
              </a>
              {social(20)}
            </div>
          </div>
        )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
