"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

const Counter = ({ from, to }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration: 5, ease: "easeOut" });
    return controls.stop;
  }, [count, to]);

  return <motion.span>{rounded}</motion.span>;
};

const Stats = () => {
  const statsData = [
    { value: 10000, label: "Active Users", suffix: "+" },
    { value: 500, label: "Total Events", suffix: "+" },
    { value: 99, label: "Satisfaction", suffix: "%" },
    { value: 24, label: "Support", suffix: "/7" },
  ];

  return (
    <section className="py-10 bg-[#050505] relative z-20 -mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/5">
            {statsData.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="px-4"
              >
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 font-mono">
                  <Counter from={0} to={stat.value} />
                  {stat.suffix}
                </h3>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
