import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export default function AnimatedSection({ children, className = '', delay = 0, direction = 'up' }: Props) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const variants: Record<string, { x?: number; y?: number; opacity: number }> = {
    up: { y: 40, opacity: 0 },
    down: { y: -40, opacity: 0 },
    left: { x: -40, opacity: 0 },
    right: { x: 40, opacity: 0 },
    none: { opacity: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={variants[direction]}
      animate={inView ? { x: 0, y: 0, opacity: 1 } : variants[direction]}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ badge, title, description, light = false }: { badge?: string; title: string; description?: string; light?: boolean }) {
  return (
    <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4 ${light ? 'bg-white/10 text-white/90' : 'bg-blue-50 text-blue-700'}`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-serif ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      <div className="section-divider mx-auto mb-6" />
      {description && (
        <p className={`text-lg leading-relaxed ${light ? 'text-white/70' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
