"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/menu");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#121212] via-[#0A0A0A] to-black px-6 text-white">

      {/* Background Glow */}
      <div className="absolute left-[-100px] top-[-100px] h-72 w-72 rounded-full bg-[#FFBF00]/10 blur-3xl" />

      <div className="absolute bottom-[-100px] right-[-100px] h-72 w-72 rounded-full bg-[#FFBF00]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >

        {/* Logo */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-[#FFBF00]/10 shadow-[0_0_60px_rgba(255,191,0,0.35)]"
        >
          <div className="h-16 w-16 rounded-2xl bg-[#FFBF00]" />
        </motion.div>

        {/* Title */}
        <h1 className="text-5xl font-extrabold tracking-wide">
          QR<span className="text-[#FFBF00]">Bite</span>
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-lg text-[#A1A1AA]">
          Scan • Order • Enjoy
        </p>

        {/* Loader */}
        <div className="mt-10 flex justify-center gap-2">
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="h-3 w-3 rounded-full bg-[#FFBF00]"
          />

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: 0.2,
            }}
            className="h-3 w-3 rounded-full bg-[#FFBF00]"
          />

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: 0.4,
            }}
            className="h-3 w-3 rounded-full bg-[#FFBF00]"
          />
        </div>
      </motion.div>
    </main>
  );
}