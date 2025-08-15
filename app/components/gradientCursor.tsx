"use client";

import { useEffect, useState } from "react";

export default function GradientCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updatePosition);
    return () => window.removeEventListener("mousemove", updatePosition);
  }, []);

  return (
    <div
      className="fixed w-40 h-40 pointer-events-none rounded-full"
      style={{
        left: position.x - 80, // Offset by half width
        top: position.y - 80, // Offset by half height
        background: "radial-gradient(circle, rgba(0,255,0,0.4) 0%, transparent 70%)",
        filter: "blur(20px)", // Softens edges
        transition: "transform 0.1s linear",
      }}
    />
  );
}