"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";

import Box from "@mui/material/Box";

interface LoaderWrapperProps {
  children: React.ReactNode;
}

export default function LoaderWrapper({ children }: LoaderWrapperProps) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  
  // Simulate page loading
 
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300); // adjust delay
    return () => clearTimeout(timer);
  }, [children]);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(255,255,255,0.9)",
            zIndex: 2000,
          }}
        >
          <CircularProgress size={60} />
        </motion.div>
      ) : (
        <motion.div
          key={pathname}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{ width: "100%" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );

}



