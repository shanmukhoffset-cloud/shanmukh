import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useMotionEffects(reduced, routeKey = "") {
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    let io;
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    }

    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups = [];

    if (fine && !reduced) {
      document
        .querySelectorAll(
          ".week-row figure,.counter-item,.method,.ticket,.starter"
        )
        .forEach((el) => {
          const onMove = (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            const amt =
              el.classList.contains("ticket") || el.classList.contains("starter")
                ? 4
                : 7;
            el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
            el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
            el.style.transform = `perspective(900px) rotateY(${(x * amt).toFixed(
              2
            )}deg) rotateX(${(-y * amt).toFixed(2)}deg) translateY(-4px)`;
          };
          const onLeave = () => {
            el.style.transform = "";
          };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });

      document
        .querySelectorAll(".job,.rev,.finish-list > div,.score")
        .forEach((el) => {
          const onMove = (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            const amt = el.classList.contains("score") ? 4 : 5;
            el.style.transform = `perspective(950px) rotateY(${(x * amt).toFixed(
              2
            )}deg) rotateX(${(-y * amt).toFixed(2)}deg) translateY(-3px)`;
          };
          const onLeave = () => {
            el.style.transform = "";
          };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });
    }

    if (!reduced) {
      const pImgs = Array.from(
        document.querySelectorAll(".week-row img,.desk figure img")
      );
      const secs = Array.from(document.querySelectorAll(".sec"));
      let tick = false;

      const updateScroll = () => {
        tick = false;
        pImgs.forEach((img) => {
          const r = img.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const pr =
            (r.top + r.height / 2 - window.innerHeight / 2) /
            window.innerHeight;
          img.style.transform = `translateY(${(pr * -26).toFixed(
            1
          )}px) scale(1.14)`;
        });
        secs.forEach((sec) => {
          const r = sec.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const p =
            (r.top + r.height / 2 - window.innerHeight / 2) /
            window.innerHeight;
          sec.style.setProperty("--wm", `${(p * -56).toFixed(1)}px`);
        });
      };

      const onScroll = () => {
        if (!tick) {
          tick = true;
          requestAnimationFrame(updateScroll);
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      updateScroll();
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    return () => {
      if (io) io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [reduced, routeKey]);
}
