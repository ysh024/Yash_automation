"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label[for], [data-cursor="pointer"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const hasMovedRef = useRef(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const ringX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const hasFinePointer =
      window.matchMedia("(any-pointer: fine)").matches ||
      window.matchMedia("(pointer: fine)").matches;

    if (!hasFinePointer) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const handleMove = (e: PointerEvent | MouseEvent) => {
      if ("pointerType" in e && e.pointerType === "touch") {
        setIsVisible(false);
        return;
      }

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        mouseX.jump(e.clientX);
        mouseY.jump(e.clientY);
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }

      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      setIsHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleLeave = () => {
      hasMovedRef.current = false;
      setIsVisible(false);
    };
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [mouseX, mouseY, ringX, ringY]);

  if (!enabled || !isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer position wrapper (no scale conflict) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -ml-4 -mt-4 h-8 w-8"
      >
        <motion.div
          animate={{
            scale: isPressed ? 0.82 : isHovering ? 1.55 : 1,
            backgroundColor: isHovering
              ? "rgba(124, 58, 237, 0.16)"
              : "rgba(124, 58, 237, 0)",
            borderColor: isHovering
              ? "rgba(167, 139, 250, 0.95)"
              : "rgba(167, 139, 250, 0.65)",
          }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="h-full w-full rounded-full border-2 shadow-[0_0_16px_rgba(124,58,237,0.3)]"
        />
      </motion.div>

      {/* Inner precision dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2"
      >
        <motion.div
          animate={{
            opacity: isHovering ? 0.6 : 1,
            scale: isPressed ? 0.75 : isHovering ? 0.6 : 1,
          }}
          transition={{ duration: 0.1 }}
          className="h-full w-full rounded-full bg-white shadow-[0_0_10px_rgba(167,139,250,1)]"
        />
      </motion.div>
    </div>
  );
}
