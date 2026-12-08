import { useEffect, useRef } from "react";
import * as THREE from "three";

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

function makeTexture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function Stage3D({ selectedService, onSelectService, reduced }) {
  const hostRef = useRef(null);
  const focusMapRef = useRef({});
  const focusedObjRef = useRef(null);
  const onSelectRef = useRef(onSelectService);
  onSelectRef.current = onSelectService;

  useEffect(() => {
    const o = focusMapRef.current[selectedService];
    if (o) focusedObjRef.current = o;
  }, [selectedService]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const fine = window.matchMedia("(pointer: fine)").matches;

    const cardFront = makeTexture(1024, 600, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, 26, h);
      g.strokeStyle = "#e39a12";
      g.lineWidth = 5;
      g.strokeRect(48, 42, w - 96, h - 84);
      g.fillStyle = "#072e2b";
      g.textAlign = "center";
      g.font = `92px ${SERIF}`;
      g.fillText("SHANMUKH", w / 2, 238);
      g.fillStyle = "#c9850c";
      g.font = `600 44px ${SANS}`;
      g.fillText("G R A P H I C S  &  P R I N T S", w / 2, 322);
      g.fillStyle = "#e39a12";
      g.fillRect(w / 2 - 130, 362, 260, 6);
      g.fillStyle = "#5c665f";
      g.font = `40px ${SANS}`;
      g.fillText("Shapur Nagar · Hyderabad", w / 2, 452);
    });

    const cardBack = makeTexture(1024, 600, (g, w, h) => {
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#e39a12";
      g.lineWidth = 5;
      g.strokeRect(48, 42, w - 96, h - 84);
      g.fillStyle = "#f3c969";
      g.textAlign = "center";
      g.font = `220px ${SERIF}`;
      g.fillText("S", w / 2, h / 2 + 78);
    });

    const inviteFront = makeTexture(720, 1024, (g, w, h) => {
      g.fillStyle = "#fdf6e3";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#c9850c";
      g.lineWidth = 6;
      g.strokeRect(36, 36, w - 72, h - 72);
      g.lineWidth = 2;
      g.strokeRect(58, 58, w - 116, h - 116);
      g.fillStyle = "#bf3b1d";
      g.textAlign = "center";
      g.font = `54px ${SERIF}`;
      g.fillText("✦", w / 2, 190);
      g.fillStyle = "#7a4a08";
      g.font = `64px ${SERIF}`;
      g.fillText("Wedding", w / 2, 420);
      g.fillText("Invitation", w / 2, 505);
      g.fillStyle = "#e39a12";
      g.fillRect(w / 2 - 90, 555, 180, 5);
      g.fillStyle = "#5c665f";
      g.font = `36px ${SANS}`;
      g.fillText("Designed & printed", w / 2, 660);
      g.fillText("with the family", w / 2, 712);
      g.fillStyle = "#bf3b1d";
      g.font = `54px ${SERIF}`;
      g.fillText("✦", w / 2, 870);
    });

    const bannerTex = makeTexture(1400, 460, (g, w, h) => {
      g.fillStyle = "#e39a12";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#072e2b";
      g.fillRect(0, h - 92, w, 92);
      g.textAlign = "center";
      g.fillStyle = "#241a02";
      g.font = `800 150px ${SANS}`;
      g.fillText("FLEX · BANNER", w / 2, 215);
      g.font = `600 58px ${SANS}`;
      g.fillText("SHOP BOARDS · VINYL PRINTING", w / 2, 312);
      g.fillStyle = "#f3c969";
      g.font = `600 46px ${SANS}`;
      g.fillText("READ IT FROM THE ROAD", w / 2, h - 32);
    });

    const stickerTex = makeTexture(640, 640, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      const cols = ["#0b4f4a", "#e39a12", "#bf3b1d", "#14665e"];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          g.fillStyle = cols[(r + c) % 4];
          g.beginPath();
          g.arc(120 + c * 200, 120 + r * 200, 78, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#fcfbf7";
          g.font = `72px ${SERIF}`;
          g.textAlign = "center";
          g.fillText("S", 120 + c * 200, 146 + r * 200);
        }
      }
    });

    const flyerTex = makeTexture(720, 1024, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#bf3b1d";
      g.fillRect(0, 0, w, 300);
      g.textAlign = "center";
      g.fillStyle = "#fff";
      g.font = `800 96px ${SANS}`;
      g.fillText("GRAND", w / 2, 140);
      g.fillText("OPENING", w / 2, 248);
      g.fillStyle = "#072e2b";
      g.font = `72px ${SERIF}`;
      g.fillText("Flyers &", w / 2, 470);
      g.fillText("Pamphlets", w / 2, 560);
      g.fillStyle = "#e39a12";
      g.fillRect(w / 2 - 110, 610, 220, 7);
      g.fillStyle = "#5c665f";
      g.font = `38px ${SANS}`;
      g.fillText("Offers that reach", w / 2, 710);
      g.fillText("the whole street", w / 2, 764);
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, h - 110, w, 110);
      g.fillStyle = "#f3c969";
      g.font = `600 44px ${SANS}`;
      g.fillText("SHANMUKH PRINTS", w / 2, h - 42);
    });

    const mugTex = makeTexture(1024, 512, (g, w, h) => {
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#e39a12";
      g.fillRect(0, 54, w, 10);
      g.fillRect(0, h - 64, w, 10);
      g.textAlign = "center";
      g.fillStyle = "#fcfbf7";
      g.font = `104px ${SERIF}`;
      g.fillText("SHANMUKH", w / 2, 252);
      g.fillStyle = "#f3c969";
      g.font = `600 44px ${SANS}`;
      g.fillText("G R A P H I C S  &  P R I N T S", w / 2, 336);
    });
    mugTex.wrapS = THREE.RepeatWrapping;
    mugTex.offset.x = 0.5;

    const calendarTex = makeTexture(720, 900, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, 190);
      g.textAlign = "center";
      g.fillStyle = "#f3c969";
      g.font = `84px ${SERIF}`;
      g.fillText("Calendar", w / 2, 122);
      g.font = `40px ${SANS}`;
      g.fillStyle = "#5c665f";
      let d = 1;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          if (d > 31) break;
          if (d === 14) {
            g.fillStyle = "#bf3b1d";
            g.beginPath();
            g.arc(78 + c * 94, 268 + r * 112, 42, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = "#fff";
          }
          g.fillText(String(d), 78 + c * 94, 282 + r * 112);
          g.fillStyle = "#5c665f";
          d++;
        }
      }
      g.fillStyle = "#e39a12";
      g.fillRect(60, h - 70, w - 120, 8);
    });

    const envelopeTex = makeTexture(1024, 632, (g, w, h) => {
      g.fillStyle = "#fcfbf7";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#d9d4c4";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(w / 2, h * 0.58);
      g.lineTo(w, 0);
      g.stroke();
      g.beginPath();
      g.moveTo(0, h);
      g.lineTo(w * 0.42, h * 0.46);
      g.stroke();
      g.beginPath();
      g.moveTo(w, h);
      g.lineTo(w * 0.58, h * 0.46);
      g.stroke();
      g.fillStyle = "#0b4f4a";
      g.fillRect(w - 196, 44, 132, 158);
      g.strokeStyle = "#f3c969";
      g.lineWidth = 4;
      g.strokeRect(w - 180, 60, 100, 126);
      g.fillStyle = "#f3c969";
      g.textAlign = "center";
      g.font = `88px ${SERIF}`;
      g.fillText("S", w - 130, 162);
      g.fillStyle = "#072e2b";
      g.font = `64px ${SERIF}`;
      g.fillText("Letterheads & Envelopes", w / 2, h - 118);
      g.fillStyle = "#c9850c";
      g.font = `600 36px ${SANS}`;
      g.fillText("S H A P U R   N A G A R", w / 2, h - 58);
    });

    const diaryTex = makeTexture(720, 1024, (g, w, h) => {
      g.fillStyle = "#0b4f4a";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#072e2b";
      g.fillRect(0, 0, 86, h);
      g.strokeStyle = "#e39a12";
      g.lineWidth = 5;
      g.strokeRect(126, 52, w - 178, h - 104);
      g.textAlign = "center";
      g.fillStyle = "#f3c969";
      g.font = `240px ${SERIF}`;
      g.fillText("S", w / 2 + 30, 440);
      g.font = `84px ${SERIF}`;
      g.fillText("Diary", w / 2 + 30, 610);
      g.fillStyle = "#fcfbf7";
      g.font = `600 38px ${SANS}`;
      g.fillText("CALENDARS · DIARIES", w / 2 + 30, 700);
      g.fillStyle = "#e39a12";
      g.fillRect(w / 2 - 70, 748, 260, 7);
    });

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x072e2b, 13.5, 30);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0.35, 10.4);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xfff2d8, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 6, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xf3c969, 1.5);
    rim.position.set(-6, 3, -4);
    scene.add(rim);
    const fill = new THREE.PointLight(0x9fd8cc, 18, 30);
    fill.position.set(-5, -2, 6);
    scene.add(fill);
    const spot = new THREE.SpotLight(0xf3c969, 60, 40, 0.55, 0.6);
    spot.position.set(2, 7, 6);
    scene.add(spot);

    const goldEdge = new THREE.MeshStandardMaterial({
      color: 0xc9850c,
      roughness: 0.32,
      metalness: 0.85,
    });
    const paperEdge = new THREE.MeshStandardMaterial({
      color: 0xf3ead2,
      roughness: 0.7,
      metalness: 0,
    });
    function card(w, h, front, back, edge) {
      const mats = [
        edge,
        edge,
        edge,
        edge,
        new THREE.MeshStandardMaterial({
          map: front,
          roughness: 0.38,
          metalness: 0.08,
        }),
        new THREE.MeshStandardMaterial({
          map: back,
          roughness: 0.42,
          metalness: 0.08,
        }),
      ];
      return new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), mats);
    }

    const group = new THREE.Group();
    group.position.y = 0.42;
    scene.add(group);

    const visiting = card(3.7, 2.17, cardFront, cardBack, goldEdge);
    visiting.position.set(-0.55, 0.72, 0.55);
    visiting.rotation.set(-0.06, -0.3, -0.045);
    group.add(visiting);

    const invite = card(1.85, 2.63, inviteFront, cardBack, paperEdge);
    invite.position.set(1.95, 0.55, -0.55);
    invite.rotation.set(0.04, 0.42, 0.05);
    group.add(invite);

    const stickers = card(1.55, 1.55, stickerTex, cardBack, paperEdge);
    stickers.position.set(-2.35, -1.15, -0.7);
    stickers.rotation.set(0.1, 0.5, -0.12);
    group.add(stickers);

    bannerTex.wrapS = THREE.RepeatWrapping;
    bannerTex.repeat.x = -1;
    const banner = new THREE.Mesh(
      new THREE.CylinderGeometry(
        3.4,
        3.4,
        1.18,
        48,
        1,
        true,
        Math.PI * 0.78,
        Math.PI * 0.44
      ),
      new THREE.MeshStandardMaterial({
        map: bannerTex,
        roughness: 0.5,
        metalness: 0.05,
        side: THREE.DoubleSide,
      })
    );
    banner.position.set(0.25, -1.95, -1.15);
    banner.rotation.y = 0.12;
    group.add(banner);

    const flyer = card(1.3, 1.85, flyerTex, cardBack, paperEdge);
    flyer.position.set(-0.18, -1.72, 1.0);
    flyer.rotation.set(-0.1, -0.2, 0.07);
    group.add(flyer);

    const calendar = card(1.2, 1.5, calendarTex, cardBack, paperEdge);
    calendar.position.set(-2.08, 1.28, -1.0);
    calendar.rotation.set(0.05, 0.52, -0.06);
    group.add(calendar);

    const mug = new THREE.Group();
    const mugBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.45, 1.06, 44),
      [
        new THREE.MeshStandardMaterial({
          map: mugTex,
          roughness: 0.28,
          metalness: 0.05,
        }),
        new THREE.MeshStandardMaterial({ color: 0xfcfbf7, roughness: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0x0b4f4a, roughness: 0.4 }),
      ]
    );
    mug.add(mugBody);
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.33, 0.085, 14, 30, Math.PI),
      new THREE.MeshStandardMaterial({
        color: 0x0b4f4a,
        roughness: 0.3,
        metalness: 0.05,
      })
    );
    handle.position.x = 0.52;
    handle.rotation.z = -Math.PI / 2;
    mug.add(handle);
    mug.position.set(1.92, -1.6, 0.85);
    mug.rotation.y = -0.35;
    group.add(mug);

    const envelope = card(1.78, 1.1, envelopeTex, cardBack, paperEdge);
    envelope.position.set(2.0, 1.82, -1.35);
    envelope.rotation.set(-0.04, -0.38, 0.07);
    group.add(envelope);

    const diary = card(1.02, 1.45, diaryTex, cardBack, goldEdge);
    diary.position.set(-2.28, 0.5, -1.15);
    diary.rotation.set(0.06, 0.55, -0.08);
    for (let ri = 0; ri < 6; ri++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.075, 0.018, 10, 22),
        goldEdge
      );
      ring.position.set(-0.53, -0.58 + ri * 0.23, 0);
      ring.rotation.y = Math.PI / 2;
      diary.add(ring);
    }
    group.add(diary);

    const gift = new THREE.Group();
    const giftBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.74, 0.74, 0.74),
      new THREE.MeshStandardMaterial({
        color: 0xe39a12,
        roughness: 0.34,
        metalness: 0.18,
      })
    );
    gift.add(giftBox);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xbf3b1d,
      roughness: 0.4,
      metalness: 0.1,
    });
    gift.add(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.77, 0.77), ribbonMat));
    gift.add(new THREE.Mesh(new THREE.BoxGeometry(0.77, 0.77, 0.18), ribbonMat));
    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.055, 12, 26),
      ribbonMat
    );
    bow.position.y = 0.45;
    bow.rotation.x = Math.PI / 2.4;
    gift.add(bow);
    gift.position.set(2.28, -0.62, -0.12);
    gift.rotation.y = -0.42;
    group.add(gift);

    const pedestal = new THREE.Group();
    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.85, 3.02, 0.2, 56),
      new THREE.MeshStandardMaterial({
        color: 0x0a3d39,
        roughness: 0.32,
        metalness: 0.45,
      })
    );
    pedBase.position.y = -2.68;
    pedestal.add(pedBase);
    const pedTop = new THREE.Mesh(
      new THREE.CylinderGeometry(2.42, 2.42, 0.07, 56),
      new THREE.MeshStandardMaterial({
        color: 0x0b4f4a,
        roughness: 0.28,
        metalness: 0.35,
      })
    );
    pedTop.position.y = -2.55;
    pedestal.add(pedTop);
    const pedRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.88, 0.042, 12, 90),
      goldEdge
    );
    pedRim.rotation.x = Math.PI / 2;
    pedRim.position.y = -2.58;
    pedestal.add(pedRim);
    for (let di = 0; di < 14; di++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 14, 10),
        goldEdge
      );
      const da = (di / 14) * Math.PI * 2;
      dot.position.set(Math.cos(da) * 2.64, -2.5, Math.sin(da) * 2.64);
      pedestal.add(dot);
    }
    pedestal.position.z = -0.55;
    group.add(pedestal);

    const beams = [];
    [
      [1.9, 0.34],
      [-2.1, -0.3],
    ].forEach((b) => {
      const beam = new THREE.Mesh(
        new THREE.ConeGeometry(1.7, 5.4, 32, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xf3c969,
          transparent: true,
          opacity: 0.06,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      beam.position.set(b[0], 2.1, -2.0);
      beam.rotation.z = b[1];
      group.add(beam);
      beams.push(beam);
    });

    const confetti = [];
    const confGeo = new THREE.PlaneGeometry(0.15, 0.21);
    const confMats = [0x0099c6, 0xd6336c, 0xe39a12, 0xfcfbf7, 0x14665e].map(
      (c) =>
        new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.55,
          metalness: 0.05,
          side: THREE.DoubleSide,
        })
    );
    for (let ci = 0; ci < 44; ci++) {
      const piece = new THREE.Mesh(confGeo, confMats[ci % confMats.length]);
      piece.position.set(
        (Math.random() - 0.5) * 6.4,
        -2.6 + Math.random() * 5.4,
        -2.2 + Math.random() * 3.0
      );
      piece.rotation.set(
        Math.random() * 3,
        Math.random() * 3,
        Math.random() * 3
      );
      piece.userData = {
        s: 0.14 + Math.random() * 0.26,
        ph: Math.random() * 6.28,
        rs: (Math.random() - 0.5) * 2.2,
      };
      scene.add(piece);
      confetti.push(piece);
    }

    const orbs = [];
    [
      [0x0099c6, -2.62, 0.05, 0.7, 0.19],
      [0xd6336c, 2.68, 1.5, -0.4, 0.17],
      [0xe39a12, -1.5, 2.15, -0.8, 0.15],
      [0x16211e, 2.5, -0.35, 0.9, 0.14],
      [0xf3c969, 0.4, 2.42, -0.6, 0.12],
      [0xfcfbf7, -2.85, -1.85, 0.3, 0.11],
    ].forEach((o) => {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(o[4], 32, 24),
        new THREE.MeshStandardMaterial({
          color: o[0],
          roughness: 0.14,
          metalness: 0.25,
        })
      );
      orb.position.set(o[1], o[2], o[3]);
      orb.userData.baseY = o[2];
      group.add(orb);
      orbs.push(orb);
    });

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe39a12,
      roughness: 0.25,
      metalness: 0.9,
      transparent: true,
      opacity: 0.85,
    });
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.032, 12, 110),
      ringMat
    );
    ring1.position.z = -1.7;
    ring1.rotation.set(1.12, 0.3, 0);
    group.add(ring1);
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.024, 12, 100),
      ringMat
    );
    ring2.position.z = -2.0;
    ring2.rotation.set(0.42, -0.6, 0);
    group.add(ring2);

    const N = 320;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6.4;
      pos[i * 3 + 2] = -2.4 + Math.random() * 3.4;
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const sprite = makeTexture(64, 64, (g) => {
      const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, "rgba(243,201,105,1)");
      grad.addColorStop(1, "rgba(243,201,105,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
    });
    const dust = new THREE.Points(
      pgeo,
      new THREE.PointsMaterial({
        size: 0.11,
        map: sprite,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    scene.add(dust);

    const shadowTex = makeTexture(512, 256, (g, w, h) => {
      const grad = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
      grad.addColorStop(0, "rgba(0,0,0,.55)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    });
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 3.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.85;
    scene.add(shadow);

    const focusables = [
      visiting,
      invite,
      stickers,
      banner,
      flyer,
      mug,
      calendar,
      envelope,
      diary,
      gift,
    ];
    focusables.forEach((o) => {
      o.userData.baseZ = o.position.z;
      o.userData.baseRotY = o.rotation.y;
      o.userData.curRotY = o.rotation.y;
    });
    [
      [visiting, "Visiting / Business Cards"],
      [invite, "Wedding Invitations"],
      [stickers, "Stickers / Labels"],
      [banner, "Flex / Banner / Vinyl Printing"],
      [flyer, "Brochures / Flyers / Pamphlets"],
      [mug, "Binding / Corporate Gifts"],
      [calendar, "Calendars / Diaries"],
      [envelope, "Letterheads / Envelopes"],
      [diary, "Calendars / Diaries"],
      [gift, "Binding / Corporate Gifts"],
    ].forEach(([obj, service]) => {
      obj.userData.service = service;
    });

    const map = {
      "Visiting / Business Cards": visiting,
      "Bill Books": diary,
      "Logo / Graphic Design": visiting,
      "Flex / Banner / Vinyl Printing": banner,
      "Wedding Invitations": invite,
      "Brochures / Flyers / Pamphlets": flyer,
      "Stickers / Labels": stickers,
      "Calendars / Diaries": calendar,
      "Letterheads / Envelopes": envelope,
      "Binding / Corporate Gifts": gift,
      "Photo Frames": calendar,
      "ID Cards": visiting,
      "Stamps": stickers,
    };
    focusMapRef.current = map;
    focusedObjRef.current = map[selectedService] || visiting;

    let baseCamZ = 10.4;
    let targetY = -0.16;
    let targetX = 0.05;
    let curY = targetY;
    let curX = targetX;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let lastInteract = performance.now();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      downX = e.clientX;
      downY = e.clientY;
      lastInteract = performance.now();
      host.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e) => {
      lastInteract = performance.now();
      const r = host.getBoundingClientRect();
      if (dragging) {
        targetY = Math.max(
          -1.6,
          Math.min(1.6, targetY + (e.clientX - lastX) * 0.006)
        );
        targetX = Math.max(
          -0.55,
          Math.min(0.55, targetX + (e.clientY - lastY) * 0.004)
        );
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (fine) {
        targetY = -0.16 + ((e.clientX - r.left) / r.width - 0.5) * 0.55;
        targetX = 0.05 + ((e.clientY - r.top) / r.height - 0.5) * 0.3;
      }
    };
    const stopDrag = () => {
      dragging = false;
    };

    const raycaster = new THREE.Raycaster();
    const onPointerUp = (e) => {
      stopDrag();
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 7) return;
      const r = host.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(focusables, true);
      if (!hits.length) return;
      let obj = hits[0].object;
      while (obj && focusables.indexOf(obj) === -1) obj = obj.parent;
      if (!obj) return;
      focusedObjRef.current = obj;
      lastInteract = performance.now();
      onSelectRef.current?.(obj.userData.service);
    };

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", stopDrag);
    host.addEventListener("pointerleave", stopDrag);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const s = w < 520 ? 0.86 : w < 760 ? 1 : 1.14;
      group.scale.set(s, s, s);
      baseCamZ = w < 520 ? 11.6 : 10.4;
      camera.updateProjectionMatrix();
    };
    resize();

    let ro;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(resize);
      ro.observe(host);
    }
    window.addEventListener("resize", resize);

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
      });
      io.observe(host);
    }

    const t0 = performance.now();
    let lastDraw = 0;
    let rafId = 0;

    const frame = (now) => {
      rafId = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - lastDraw < 33) return;
      lastDraw = now;
      const t = (now - t0) / 1000;
      if (!reduced) {
        visiting.position.y = 0.72 + Math.sin(t * 1.05) * 0.13;
        invite.position.y = 0.55 + Math.sin(t * 0.9 + 1.4) * 0.11;
        stickers.position.y = -1.15 + Math.sin(t * 1.2 + 2.6) * 0.09;
        banner.position.y = -1.95 + Math.sin(t * 0.8 + 0.7) * 0.06;
        flyer.position.y = -1.72 + Math.sin(t * 1.15 + 0.4) * 0.09;
        calendar.position.y = 1.28 + Math.sin(t * 0.85 + 2.1) * 0.08;
        mug.position.y = -1.6 + Math.sin(t * 1.0 + 3.2) * 0.08;
        envelope.position.y = 1.82 + Math.sin(t * 0.95 + 1.1) * 0.09;
        diary.position.y = 0.5 + Math.sin(t * 1.1 + 2.9) * 0.08;
        gift.position.y = -0.62 + Math.sin(t * 1.25 + 0.8) * 0.09;
        orbs.forEach((orb, i) => {
          orb.position.y =
            orb.userData.baseY + Math.sin(t * 1.35 + i * 1.7) * 0.12;
        });
        ring1.rotation.z = t * 0.12;
        ring2.rotation.z = -t * 0.09;
        pedestal.rotation.y = t * 0.18;
        beams.forEach((beam, i) => {
          beam.material.opacity = 0.05 + Math.sin(t * 1.4 + i * 2.2) * 0.022;
        });
        confetti.forEach((piece) => {
          piece.position.y -= piece.userData.s * 0.033;
          piece.position.x += Math.sin(t * 2 + piece.userData.ph) * 0.0016;
          piece.rotation.x += piece.userData.rs * 0.02;
          piece.rotation.y += piece.userData.rs * 0.016;
          if (piece.position.y < -2.9) piece.position.y = 2.9;
        });
        dust.rotation.y = t * 0.022;
        if (!dragging && now - lastInteract > 4200) {
          targetY = -0.16 + Math.sin(t * 0.28) * 0.5;
          targetX = 0.05 + Math.sin(t * 0.19) * 0.12;
        }
      }
      curY += (targetY - curY) * 0.065;
      curX += (targetX - curX) * 0.065;
      focusables.forEach((o, i) => {
        const on = o === focusedObjRef.current;
        const ts = on ? 1.15 : 0.95;
        const tz = o.userData.baseZ + (on ? 0.5 : -0.08);
        o.scale.setScalar(o.scale.x + (ts - o.scale.x) * 0.07);
        o.position.z += (tz - o.position.z) * 0.07;
        const targetRotY = o.userData.baseRotY * (on ? 0.2 : 1);
        o.userData.curRotY += (targetRotY - o.userData.curRotY) * 0.06;
        const sway = reduced
          ? 0
          : Math.sin(t * (0.5 + i * 0.07) + i * 1.3) *
            (on ? 0.05 : o === gift ? 0.5 : 0.13);
        o.rotation.y = o.userData.curRotY + sway;
      });
      const scrollP = Math.min(window.scrollY / 720, 1);
      group.rotation.y =
        curY + (reduced ? 0 : Math.sin(t * 0.35) * 0.07) + scrollP * 0.4;
      group.rotation.x = curX + scrollP * 0.12;
      group.position.y = 0.42 - scrollP * 0.35;
      camera.position.x = -curY * 0.9;
      camera.position.y = 0.35 + curX * 0.7;
      camera.position.z = baseCamZ - scrollP * 1.1;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", stopDrag);
      host.removeEventListener("pointerleave", stopDrag);
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [reduced]);

  return (
    <div
      ref={hostRef}
      id="stage3d"
      role="img"
      aria-label="3D view of a visiting card, wedding invitation, flex banner, flyer, calendar, envelope, diary, gift box and mug printed by Shanmukh Graphics and Prints. Drag to turn them, or tap one to select that job."
    />
  );
}
