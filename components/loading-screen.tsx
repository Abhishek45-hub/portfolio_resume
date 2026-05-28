"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="text-center"
          >
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-xl font-semibold text-primary shadow-glow">
              AG
            </div>
            <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">Initializing portfolio</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
