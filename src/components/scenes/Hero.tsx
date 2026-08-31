"use client";

import { site } from "@/content/site";
import { Container } from "@/components/primitives/Container";
import { NetworkField } from "@/components/diagrams/NetworkField";
import { SceneGrid } from "@/components/SceneGrid";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="gc-dark relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-line-soft py-32 lg:py-24"
    >
      <NetworkField className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-green-deep/10 via-green-deep/30 to-green" />

      <Container className="relative">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:gap-10">
          {/* Left: cover — logo only */}
          <motion.div
            className="flex justify-center lg:w-[48%] lg:justify-start"
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-3xl bg-surface p-10 shadow-2xl md:p-14">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/green-chillis-logo.png"
                alt={site.name}
                className="h-auto w-full max-w-sm object-contain"
              />
            </div>
          </motion.div>

          {/* Right: the 10-scene deck, as small highlighted cards */}
          <div className="lg:w-[52%]">
            <motion.p
              className="gc-eyebrow on-dark mb-4"
              initial={reduce ? undefined : { opacity: 0 }}
              animate={reduce ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              The Deck — Jump to Any Scene
            </motion.p>
            <SceneGrid compact />
          </div>
        </div>
      </Container>
    </section>
  );
}
