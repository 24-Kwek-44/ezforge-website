// components/ui/FadeIn.tsx
'use client';

import { motion } from 'framer-motion';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
}

export function FadeIn({ children, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} // Start invisible and 30px down
      whileInView={{ opacity: 1, y: 0 }} // Animate to visible and original position
      viewport={{ once: true, margin: "-100px" }} // Trigger animation when 100px into view, and only once
      transition={{ duration: 0.6, ease: "easeInOut" }} // Animation timing
      className={className}
    >
      {children}
    </motion.div>
  );
}