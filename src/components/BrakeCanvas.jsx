import { useEffect, useRef, useState } from "react";
import { createBrakeScene } from "../three/brakeScene.js";
// Mounts the Three.js scene; shows `fallback` (and never blocks the page) if WebGL is unavailable.
export default function BrakeCanvas({ state, fallback }) {
  const ref = useRef();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let s;
    try {
      s = createBrakeScene(ref.current, {
        state,
        onFail: () => setFailed(true),
      });
    } catch {
      s = null;
    }
    if (!s) setFailed(true);
    return () => s?.dispose();
  }, [state]);
  return (
    <>
      {failed ? (
        fallback
      ) : (
        <canvas
          ref={ref}
          tabIndex={0}
          role="img"
          aria-label="Interactive 3D brake disc. Drag or use arrow keys to rotate."
        />
      )}
      {!failed && (
        <span
          className="mono"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            fontSize: ".72rem",
            color: "var(--steel)",
          }}
        >
          Drag to rotate · procedural 3D demo model
        </span>
      )}
    </>
  );
}
