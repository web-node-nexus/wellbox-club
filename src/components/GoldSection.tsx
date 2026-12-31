import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GoldSectionProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

export default function GoldSection({ children, title, subtitle, badge, className = '' }: GoldSectionProps) {
  return (
    <section className={`relative py-20 lg:py-28 overflow-hidden bg-[#FFF8EE] ${className}`}>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <span className="jb-kicker">{badge}</span>
          </motion.div>
        )}

        {title && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-[var(--font-heading)] mb-4 text-[#1C1917]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-[#6B645C] max-w-2xl mx-auto">{subtitle}</p>
            )}
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}
