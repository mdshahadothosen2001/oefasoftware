import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone, Globe, ShoppingCart, Database, Cloud, Link as LinkIcon,
  Linkedin, Twitter, Github, Instagram,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceItems = [
  { icon: Smartphone, label: "Mobile App Development", href: "/services#mobile" },
  { icon: Globe, label: "Web Development", href: "/services#web" },
  { icon: ShoppingCart, label: "E-commerce", href: "/services#ecommerce" },
  { icon: Database, label: "ERP Systems", href: "/services#erp" },
  { icon: Cloud, label: "SaaS Development", href: "/services#saas" },
  { icon: LinkIcon, label: "API Integration", href: "/services#api" },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
  { icon: Github, label: "GitHub" },
  { icon: Instagram, label: "Instagram" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [showServices, setShowServices] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      if (currentY > 100) {
        setVisible(currentY < lastScrollY.current || currentY < 100);
      } else {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setShowServices(false);
  }, [location]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setShowServices(true);
  };
  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setShowServices(false), 150);
  };

  const isActive = (href: string) => location.pathname === href || (href !== "/" && location.pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled
            ? "bg-navy/95 backdrop-blur-xl border-b border-transparent shadow-lg"
            : "bg-transparent"
        }`}
        style={scrolled ? { borderImage: "linear-gradient(90deg, hsl(187 92% 42%), hsl(221 83% 53%)) 1" } : {}}
      >
        <div className="container mx-auto max-w-7xl h-16 lg:h-[72px] flex items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="w-2.5 h-2.5 rounded-full gradient-bg group-hover:scale-125 transition-transform duration-300" />
            <span className="flex items-baseline gap-1">
              <span className={`font-heading text-2xl font-bold tracking-tight transition-all duration-300 ${scrolled ? "gradient-text" : "text-primary-foreground"}`}>OEFA</span>
              <span className={`font-heading text-xs font-medium tracking-widest uppercase transition-all duration-300 ${scrolled ? "text-muted-foreground" : "text-primary-foreground/50"}`}>Software</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={link.hasDropdown ? handleDropdownEnter : undefined}
                onMouseLeave={link.hasDropdown ? handleDropdownLeave : undefined}
              >
                <Link
                  to={link.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors group ${
                    isActive(link.href) ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1">
                    {link.label}
                    {link.hasDropdown && (
                      <motion.svg
                        animate={{ rotate: showServices ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        width="10" height="6" viewBox="0 0 10 6" fill="none"
                        className="ml-0.5"
                      >
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    )}
                  </span>
                  {/* Underline */}
                  <span className="absolute left-3 right-3 bottom-0.5 h-0.5 gradient-bg origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  {/* Active dot */}
                  {isActive(link.href) && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full gradient-bg" />
                  )}
                </Link>

                {/* Mega dropdown */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {showServices && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                        onMouseEnter={handleDropdownEnter}
                        onMouseLeave={handleDropdownLeave}
                      >
                        <div className="w-[420px] p-4 rounded-card bg-navy/95 backdrop-blur-xl border border-primary-foreground/10 shadow-xl">
                          <div className="grid grid-cols-2 gap-2">
                            {serviceItems.map((item) => (
                              <Link
                                key={item.label}
                                to={item.href}
                                className="flex items-center gap-3 p-3 rounded-button hover:bg-primary-foreground/5 transition-colors group/item"
                              >
                                <div className="w-9 h-9 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                                  <item.icon size={16} className="text-accent-foreground" />
                                </div>
                                <span className="text-sm text-primary-foreground/80 group-hover/item:text-primary-foreground transition-colors">
                                  {item.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-full gradient-bg text-accent-foreground hover:scale-105 transition-transform duration-200"
            >
              Start Project
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen((o) => !o)}
              className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
                className="absolute w-6 h-0.5 bg-primary-foreground rounded-full"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                className="absolute w-6 h-0.5 bg-primary-foreground rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
                className="absolute w-6 h-0.5 bg-primary-foreground rounded-full"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy/95 backdrop-blur-2xl lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.nav
              initial="closed"
              animate="open"
              exit="closed"
              variants={{ open: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } }, closed: {} }}
              className="flex flex-col h-full pt-24 pb-8 px-6"
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
            >
              <div className="flex-1 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.href}
                    variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: -20 } }}
                  >
                    <Link
                      to={link.href}
                      className={`block py-4 text-2xl font-heading font-semibold border-b border-primary-foreground/10 transition-colors ${
                        isActive(link.href) ? "text-accent" : "text-primary-foreground/80 hover:text-primary-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: 0, y: 20 } }} className="mt-8">
                <Link
                  to="/contact"
                  className="block w-full text-center py-4 rounded-full gradient-bg text-accent-foreground font-semibold text-lg"
                >
                  Start Project
                </Link>
              </motion.div>

              <motion.div
                variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
                className="flex items-center justify-center gap-4 mt-8"
              >
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-primary-foreground hover:border-primary-foreground/40 transition-colors"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
