import { useEffect, useRef } from "react";
import * as THREE from "three";

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

function makeTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function NewBusiness3D({ reduced }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0.25, 7.6);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xfff4dc, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xf3c969, 1.6);
    rim.position.set(-5, 3, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0x9fd8cc, 14, 24);
    fill.position.set(-4, -2, 5);
    scene.add(fill);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc9850c,
      roughness: 0.28,
      metalness: 0.85,
    });
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xfcfbf7,
      roughness: 0.65,
      metalness: 0.02,
    });

    const group = new THREE.Group();
    scene.add(group);

    // 1. Matching Shop Signboard (back/top)
    const boardTex = makeTex(1200, 420, (g, w, h) => {
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#e39a12";
      g.lineWidth = 10;
      g.strokeRect(20, 20, w - 40, h - 40);
      g.fillStyle = "#f3c969";
      g.textAlign = "center";
      g.font = `92px ${SERIF}`;
      g.fillText("NEW SHOP BOARD", w / 2, 185);
      g.fillStyle = "#fcfbf7";
      g.font = `700 40px ${SANS}`;
      g.fillText("LOGO · CARD · FLEX MATCHED", w / 2, 275);
      g.fillStyle = "#e39a12";
      g.fillRect(w / 2 - 160, 315, 320, 8);
    });
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.32, 0.14), [
      goldMat,
      goldMat,
      goldMat,
      goldMat,
      new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.35 }),
      goldMat,
    ]);
    board.position.set(0, 1.15, -0.75);
    board.rotation.set(0.06, -0.14, 0.02);
    group.add(board);

    // 2. Matching Visiting Card (front/left)
    const cardTex = makeTex(900, 520, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, 28, h);
      g.strokeStyle = "#e39a12";
      g.lineWidth = 5;
      g.strokeRect(48, 36, w - 96, h - 72);
      g.fillStyle = "#072e2b";
      g.textAlign = "center";
      g.font = `76px ${SERIF}`;
      g.fillText("YOUR BRAND", w / 2, 225);
      g.fillStyle = "#bf3b1d";
      g.font = `700 34px ${SANS}`;
      g.fillText("VISITING CARD", w / 2, 295);
      g.fillStyle = "#5c665f";
      g.font = `30px ${SANS}`;
      g.fillText("First cards · First impression", w / 2, 375);
    });
    const card = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.48, 0.06), [
      goldMat,
      goldMat,
      goldMat,
      goldMat,
      new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.32 }),
      new THREE.MeshStandardMaterial({ color: 0x0b4f4a, roughness: 0.4 }),
    ]);
    card.position.set(-0.95, -0.58, 0.55);
    card.rotation.set(-0.08, 0.28, -0.05);
    group.add(card);

    // 3. Matching Letterhead Pad (front/right)
    const letterTex = makeTex(700, 920, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, 150);
      g.fillStyle = "#e39a12";
      g.fillRect(0, 150, w, 14);
      g.fillStyle = "#f3c969";
      g.textAlign = "center";
      g.font = `56px ${SERIF}`;
      g.fillText("LETTERHEAD", w / 2, 95);
      g.fillStyle = "#d9d4c4";
      for (let i = 0; i < 7; i++) {
        g.fillRect(75, 250 + i * 72, w - 150, 14);
      }
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, h - 65, w, 65);
    });
    const letterhead = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.95, 0.08), [
      paperMat,
      paperMat,
      paperMat,
      paperMat,
      new THREE.MeshStandardMaterial({ map: letterTex, roughness: 0.45 }),
      paperMat,
    ]);
    letterhead.position.set(1.25, -0.55, 0.15);
    letterhead.rotation.set(-0.04, -0.34, 0.04);
    group.add(letterhead);

    // 4. Spinning Gold Brand Coin Emblem
    const coin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.09, 36),
      goldMat
    );
    coin.rotation.x = Math.PI / 2;
    coin.position.set(0.05, 0.05, 0.95);
    group.add(coin);

    // 5. Orbit ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.025, 12, 96),
      new THREE.MeshStandardMaterial({
        color: 0xe39a12,
        roughness: 0.25,
        metalness: 0.9,
        transparent: true,
        opacity: 0.75,
      })
    );
    ring.position.z = -0.9;
    ring.rotation.set(0.95, 0.25, 0);
    group.add(ring);

    let targetY = 0;
    let targetX = 0;
    let curY = 0;
    let curX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = true;

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      host.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      targetY = Math.max(-1.2, Math.min(1.2, targetY + (e.clientX - lastX) * 0.008));
      targetX = Math.max(-0.5, Math.min(0.5, targetX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 8.6 : 7.6;
      camera.updateProjectionMatrix();
    };
    resize();

    let ro;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(resize);
      ro.observe(host);
    }

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
      });
      io.observe(host);
    }

    const t0 = performance.now();
    let rafId = 0;
    const frame = (now) => {
      rafId = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (now - t0) / 1000;
      if (!reduced) {
        board.position.y = 1.15 + Math.sin(t * 0.9) * 0.08;
        card.position.y = -0.58 + Math.sin(t * 1.15 + 1.2) * 0.1;
        letterhead.position.y = -0.55 + Math.sin(t * 1.0 + 2.4) * 0.09;
        coin.position.y = 0.05 + Math.sin(t * 1.3) * 0.11;
        coin.rotation.z = t * 1.1;
        ring.rotation.z = t * 0.18;
        if (!dragging) {
          targetY = Math.sin(t * 0.45) * 0.28;
          targetX = Math.sin(t * 0.32) * 0.08;
        }
      }
      curY += (targetY - curY) * 0.07;
      curX += (targetX - curX) * 0.07;
      group.rotation.y = curY;
      group.rotation.x = curX;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [reduced]);

  return (
    <div className="week-3d-wrap">
      <div
        ref={hostRef}
        className="week-3d-canvas"
        role="img"
        aria-label="Interactive 3D view of a matching shop board, visiting card, letterhead, and gold brand seal for a new business. Drag to rotate."
      />
      <span className="stage-hint">3D Brand Kit · Drag to rotate</span>
    </div>
  );
}
