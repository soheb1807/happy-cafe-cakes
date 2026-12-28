import { useMotionValue, useSpring, useTransform } from "framer-motion";

export default function use3DTilt(maxTilt = 8) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    [`${maxTilt}deg`, `-${maxTilt}deg`],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    [`-${maxTilt}deg`, `${maxTilt}deg`],
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return {
    tiltStyle: {
      rotateX,
      rotateY,
      transformStyle: "preserve-3d",
    },
    handleMouseMove,
    handleMouseLeave,
  };
}
