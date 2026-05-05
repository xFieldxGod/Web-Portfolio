import { useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";
import { useTheme } from "../hooks/useTheme";

interface VantaInstance {
  destroy: () => void;
}

type VantaNetFactory = (options: Record<string, unknown>) => VantaInstance;

export default function VantaBackground() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<VantaInstance | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (vantaEffect.current) vantaEffect.current.destroy();

    const rawNetModule = NET as unknown as {
      default?: VantaNetFactory;
    } & Partial<VantaNetFactory>;
    const netFactory =
      typeof rawNetModule === "function"
        ? (rawNetModule as VantaNetFactory)
        : rawNetModule.default;

    const isDark = theme === "dark";

    if (vantaRef.current && typeof netFactory === "function") {
      vantaEffect.current = netFactory({
        el: vantaRef.current,
        THREE,
        mouseControls: false,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1.0,
        scaleMobile: 1.0,
        color: isDark ? 0x2b2a66 : 0x94a3b8,
        backgroundColor: isDark ? 0x23153c : 0xf8fafc,
        points: isDark ? 10 : 7,
        maxDistance: isDark ? 16 : 13,
        spacing: isDark ? 26 : 32,
        showDots: isDark,
      });
    } else {
      vantaEffect.current = null;
    }

    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, [theme]);

  return (
    <>
      <div ref={vantaRef} className="fixed inset-0 z-0" />
    </>
  );
}
