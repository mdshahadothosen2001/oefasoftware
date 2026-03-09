import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}

const SectionWrapper = ({ children, className = "", dark = false, id }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 px-4 ${dark ? "bg-navy text-primary-foreground" : "bg-background"} ${className}`}
    >
      <div className="container mx-auto max-w-7xl">{children}</div>
    </section>
  );
};

export default SectionWrapper;

export const FadeIn = ({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);
