import { motion } from "framer-motion";
import { useTheme } from "../hooks/useTheme";

const ORBS = [
  {
    size: "w-[700px] h-[700px]",
    lightColor: "rgba(59,130,246,0.35)",
    darkColor: "rgba(59,130,246,0.18)",
    initial: { x: "-25%", y: "-25%" },
    animate: {
      x: ["-25%", "5%", "-15%", "-25%"],
      y: ["-25%", "10%", "-5%", "-25%"],
    },
    duration: 20,
  },
  {
    size: "w-[550px] h-[550px]",
    lightColor: "rgba(139,92,246,0.3)",
    darkColor: "rgba(139,92,246,0.15)",
    initial: { x: "65%", y: "55%" },
    animate: {
      x: ["65%", "45%", "70%", "65%"],
      y: ["55%", "35%", "60%", "55%"],
    },
    duration: 25,
  },
  {
    size: "w-[450px] h-[450px]",
    lightColor: "rgba(14,165,233,0.28)",
    darkColor: "rgba(14,165,233,0.14)",
    initial: { x: "75%", y: "-15%" },
    animate: {
      x: ["75%", "55%", "80%", "75%"],
      y: ["-15%", "15%", "0%", "-15%"],
    },
    duration: 18,
  },
  {
    size: "w-[380px] h-[380px]",
    lightColor: "rgba(99,102,241,0.28)",
    darkColor: "rgba(99,102,241,0.14)",
    initial: { x: "5%", y: "65%" },
    animate: {
      x: ["5%", "25%", "0%", "5%"],
      y: ["65%", "50%", "70%", "65%"],
    },
    duration: 22,
  },
];

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${orb.size}`}
          style={{
            left: 0,
            top: 0,
            background: isDark ? orb.darkColor : orb.lightColor,
          }}
          initial={orb.initial}
          animate={orb.animate}
          transition={{
            duration: orb.duration,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        />
      ))}

      {/* Grid overlay — dark mode only */}
      {isDark && (
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      )}
    </div>
  );
}
