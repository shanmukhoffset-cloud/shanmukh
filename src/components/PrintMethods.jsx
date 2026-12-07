import { useRef, useState } from "react";
import { PRINT_METHODS } from "../config/shop";

export default function PrintMethods({ reduced }) {
  const cubeRef = useRef(null);
  const sceneRef = useRef(null);
  const [manual, setManual] = useState(false);
  const dragState = useRef({
    dragging: false,
    rx: -16,
    ry: 28,
    cx: 0,
    cy: 0,
  });

  const handlePointerDown = (e) => {
    if (reduced || !cubeRef.current || !sceneRef.current) return;
    const d = dragState.current;
    d.dragging = true;
    d.cx = e.clientX;
    d.cy = e.clientY;
    setManual(true);
    cubeRef.current.style.transform = `rotateX(${d.rx}deg) rotateY(${d.ry}deg)`;
    sceneRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const d = dragState.current;
    if (!d.dragging || !cubeRef.current) return;
    d.ry += (e.clientX - d.cx) * 0.55;
    d.rx = Math.max(-72, Math.min(72, d.rx - (e.clientY - d.cy) * 0.55));
    d.cx = e.clientX;
    d.cy = e.clientY;
    cubeRef.current.style.transform = `rotateX(${d.rx.toFixed(
      1
    )}deg) rotateY(${d.ry.toFixed(1)}deg)`;
  };

  const stopDrag = () => {
    dragState.current.dragging = false;
  };

  return (
    <section className="sec" id="methods">
      <div className="wrap">
        <div className="services-head reveal">
          <div>
            <p className="sec-tag">Print Types</p>
            <h2>
              Four ways to print.
              <br />
              We pick the right one.
            </h2>
          </div>
          <div
            ref={sceneRef}
            className="cube-scene"
            aria-hidden="true"
            title="Drag to spin"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
          >
            <div ref={cubeRef} className={`cube${manual ? " manual" : ""}`}>
              <div className="face f1">DIGITAL</div>
              <div className="face f2">OFFSET</div>
              <div className="face f3">SCREEN</div>
              <div className="face f4">FLEX</div>
              <div className="face f5">CMYK</div>
              <div className="face f6">S</div>
            </div>
          </div>
          <p className="sec-lead">
            You do not need to know the difference. Tell us the job and the
            quantity — the shop matches the press to the work, not the other way
            round.
          </p>
        </div>

        <div className="methods reveal">
          {PRINT_METHODS.map((m) => (
            <div className="method" key={m.title}>
              <div className={`swatch ${m.swatchClass}`} aria-hidden="true" />
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
              <p className="best">{m.best}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
