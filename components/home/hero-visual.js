"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/icons";

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative isolate mx-auto w-full max-w-[540px]">
      <div className="gradient-ring rounded-[2rem] p-[1px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-[0_24px_65px_rgba(15,23,42,0.12)] sm:p-7">
          <div className="absolute -left-10 -top-20 h-52 w-52 rounded-full bg-emerald-200/60 blur-[80px]" />
          <div className="absolute -right-12 -bottom-24 h-56 w-56 rounded-full bg-sky-200/60 blur-[85px]" />

          <div className="relative grid gap-4">
            <motion.div
              className="surface-glass flex items-center justify-between rounded-2xl px-5 py-4"
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={
                reduceMotion
                  ? {}
                  : {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Monthly Calls</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">+186%</p>
              </div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Icon name="spark" className="h-5 w-5" />
              </span>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-[1.25fr_0.85fr]">
              <div className="surface-glass rounded-2xl p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Booking Trend</p>
                <div className="mt-5 grid grid-cols-4 items-end gap-2">
                  {[38, 64, 54, 92].map((height, index) => (
                    <motion.div
                      key={height}
                      className="rounded-md bg-gradient-to-t from-emerald-500/70 to-emerald-300"
                      style={{ height }}
                      initial={reduceMotion ? false : { scaleY: 0.2, originY: 1 }}
                      whileInView={reduceMotion ? {} : { scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.5 }}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-500">Week-over-week booking trend</p>
              </div>

              <motion.div
                className="surface-glass rounded-2xl p-5"
                animate={
                  reduceMotion
                    ? {}
                    : {
                        y: [0, 8, 0],
                      }
                }
                transition={
                  reduceMotion
                    ? {}
                    : {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              >
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Patients Helped</p>
                <p className="mt-4 text-4xl font-semibold leading-none text-slate-900">2300+</p>
                <div className="mt-5 h-1 w-full rounded-full bg-slate-200">
                  <div className="h-full w-3/4 rounded-full bg-emerald-500" />
                </div>
                <p className="mt-3 text-sm text-slate-500">From active clinic campaigns</p>
              </motion.div>
            </div>

            <motion.div
              className="surface-glass flex items-center justify-between rounded-2xl px-5 py-4"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div>
                <p className="text-sm font-medium text-slate-900">Simple weekly improvements</p>
                <p className="text-sm text-slate-500">We review ads, pages, and follow-up every week.</p>
              </div>
              <Icon name="arrow" className="h-5 w-5 text-slate-700" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
