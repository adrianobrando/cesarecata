"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type AnimatedTextProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "h1" | "h2";
};

export default function AnimatedText({
  children,
  className,
  id,
  as = "h2",
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();
  const Heading = as === "h1" ? motion.h1 : motion.h2;

  return (
    <Heading
      id={id}
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </Heading>
  );
}
