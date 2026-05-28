"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackToTop() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.12], [0, 1]);

  return (
    <motion.div style={{ opacity }} className="fixed bottom-5 right-5 z-50">
      <Button asChild size="icon" aria-label="Back to top">
        <a href="#home">
          <ArrowUp className="h-4 w-4" />
        </a>
      </Button>
    </motion.div>
  );
}
