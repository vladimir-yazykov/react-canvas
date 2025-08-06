import { useEffect, useRef } from "react";

export function Smile() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) {
      return;
    }
    const ctx = ref.current.getContext("2d");

    ctx.beginPath();
    ctx.arc(100, 100, 90, 0, 2 * Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(100, 120, 30, 0, Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(50, 70, 10, 0, 2 * Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(150, 70, 10, 0, 2 * Math.PI);
    ctx.stroke();
  }, []);

  return <canvas width={200} height={200} ref={ref} />;
}
