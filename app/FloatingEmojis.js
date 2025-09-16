"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingEmojis() {
  const [positions, setPositions] = useState([{ top: 0, left: 0 }]);

  useEffect(() => {
    const pos = Array.from({ length: 10 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100
    }));
    setPositions(pos);
  }, []);

  return (
    <>
      {positions.map((p, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", top: `${p.top}%`, left: `${p.left}%` }}
          animate={{ y: [0, -20, 0], x: [0, 15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 6 + i, repeatType: "mirror" }}
          className="text-3xl pointer-events-none"
        >
          🐾
        </motion.div>
      ))}
    </>
  );
}
