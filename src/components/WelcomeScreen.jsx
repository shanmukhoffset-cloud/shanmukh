import { useEffect, useRef, useState } from "react";

const HIGHLIGHTS = [
  "Visiting & Business Cards",
  "Flex Banners & Shop Boards",
  "Wedding Invitations",
  "Stickers, Flyers & Logo Design",
];

export default function WelcomeScreen({ reduced }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const cardRef = useRef(null);

  useEffect(() => {
    const fadeDelay = reduced ? 700 : 3600;
    const hideDelay = reduced ? 850 : 4300;

    const fadeTimer = setTimeout(() => setFading(true), fadeDelay);
    const hideTimer = setTimeout(() => setVisible(false), hideDelay);

    const cycleTimer = reduced
      ? null
      : setInterval(() => {
          setHighlightIdx((i) => (i + 1) % HIGHLIGHTS.length);
        }, 900);

    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter") {
        setFading(true);
        setTimeout(() => setVisible(false), reduced ? 0 : 650);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      if (cycleTimer) clearInterval(cycleTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduced]);

  if (!visible) return null;

  const dismiss = () => {
    setFading(true);
    setTimeout(() => setVisible(false), reduced ? 0 : 650);
  };

  const handleMove = (e) => {
    if (reduced || !cardRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${(
      x * 8
    ).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  const letters = "SHANMUKH".split("");

  return (
    <div
      className={`welcome-screen${fading ? " fading" : ""}`}
      role="dialog"
      aria-label="Welcome to Shanmukh Graphics & Prints"
      onClick={dismiss}
    >
      <div className="welcome-curtain welcome-curtain-l" aria-hidden="true" />
      <div className="welcome-curtain welcome-curtain-r" aria-hidden="true" />

      <div className="welcome-bg-orbs" aria-hidden="true">
        <span className="wo wo-c" />
        <span className="wo wo-m" />
        <span className="wo wo-y" />
        <span className="wo wo-g" />
      </div>

      <div className="welcome-float-tags" aria-hidden="true">
        <span className="wt wt1">OFFSET</span>
        <span className="wt wt2">CMYK</span>
        <span className="wt wt3">DIGITAL</span>
        <span className="wt wt4">FLEX &amp; VINYL</span>
      </div>

      <div
        ref={cardRef}
        className="welcome-card"
        onClick={(e) => e.stopPropagation()}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <span className="crop crop-tl" aria-hidden="true" />
        <span className="crop crop-tr" aria-hidden="true" />
        <span className="crop crop-bl" aria-hidden="true" />
        <span className="crop crop-br" aria-hidden="true" />
        <span className="reg-mark reg-l" aria-hidden="true">
          ⊕
        </span>
        <span className="reg-mark reg-r" aria-hidden="true">
          ⊕
        </span>

        <div className="welcome-seal" aria-hidden="true">
          <b>4.9 ★</b>
          <span>13 YRS</span>
        </div>

        <div className="welcome-shimmer" aria-hidden="true" />

        <div className="cmyk-bar" aria-hidden="true">
          <span className="c-cyan" />
          <span className="c-magenta" />
          <span className="c-yellow" />
          <span className="c-key" />
        </div>

        <p className="welcome-est">Est. 2013 · Shapur Nagar, Hyderabad</p>

        <div className="welcome-stage-mark">
          <div className="plate plate-c" aria-hidden="true">
            C
          </div>
          <div className="plate plate-m" aria-hidden="true">
            M
          </div>
          <div className="plate plate-y" aria-hidden="true">
            Y
          </div>
          <div className="plate plate-k" aria-hidden="true">
            K
          </div>
          <div className="welcome-logo-wrap">
            <div className="welcome-logo-halo" aria-hidden="true" />
            <img
              className="welcome-logo"
              src="/assets/logo.jpg"
              alt="Shanmukh Graphics & Prints logo"
            />
          </div>
        </div>

        <p className="welcome-tag">Welcome to</p>
        <h2 className="welcome-title">
          {reduced
            ? "SHANMUKH"
            : letters.map((ch, i) => (
                <span key={i} style={{ "--wi": i }}>
                  {ch}
                </span>
              ))}
        </h2>
        <p className="welcome-sub">Graphics &amp; Prints</p>
        <p className="welcome-motto">Multi Colour Designing &amp; Printing</p>

        <p className="welcome-cycle" aria-live="polite">
          <span>Now Printing:</span> {HIGHLIGHTS[highlightIdx]}
        </p>

        <div className="welcome-stats">
          <div>
            <b>★ 4.9</b>
            <span>24 Ratings</span>
          </div>
          <div>
            <b>13+ Yrs</b>
            <span>Experience</span>
          </div>
          <div>
            <b>100%</b>
            <span>In-House</span>
          </div>
        </div>

        <div className="welcome-progress" aria-hidden="true">
          <span />
        </div>

        <button
          type="button"
          className="btn btn-marigold welcome-btn"
          onClick={dismiss}
        >
          Enter Print Studio →
        </button>
      </div>
    </div>
  );
}
