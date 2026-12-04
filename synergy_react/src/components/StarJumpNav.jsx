import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Jumping links for the Star Synergy page. `id` = id of the section on the page.
const LINKS = [
  { id: "star-about", title: "About Us", text: "A Legacy of Trust & Care" },
  { id: "star-excellence", title: "Excellence", text: "What Makes Star Synergy Special" },
  { id: "star-foundation", title: "Our Foundation", text: "Vision-Mission-Core Values" },
  { id: "star-quality", title: "Quality Policy", text: "Our Commitment to Quality Healthcare" },
  { id: "star-performance", title: "Performance Indicators", text: "Hospital Performance Indicators for Public Interest" },
  { id: "star-scope", title: "Scope of Services", text: "Committed to Comprehensive Medical Excellence" },
  { id: "star-facilities", title: "Facilities", text: "Advanced Healthcare Facilities" },
  { id: "star-outsourced", title: "Outsourced", text: "List of Outsourced Services" },
  { id: "star-recognition", title: "Recognition & Awards", text: "Our Achievements & Certifications" },
  { id: "star-csr", title: "CSR Activities", text: "Experience excellence through our comprehensive healthcare services" },
];

const BTN_W = 150;
const BTN_H = 46;
const STORAGE_KEY = "starJumpNavPos";

const clampPos = (x, y) => ({
  x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - BTN_W)),
  y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - BTN_H)),
});

const loadPos = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.x === "number" && typeof saved.y === "number") return clampPos(saved.x, saved.y);
  } catch (e) { /* ignore */ }
  return clampPos(0, window.innerHeight / 2 - BTN_H / 2);
};

const StarJumpNav = () => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [pos, setPos] = useState(loadPos);
  const rootRef = useRef(null);
  const drag = useRef(null); // { startX, startY, originX, originY, moved }

  // highlight the section that is currently on screen
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      });
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // keep the button on screen when the window is resized
  useEffect(() => {
    const onResize = () => setPos((p) => clampPos(p.x, p.y));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // click anywhere outside the button / panel (or press Esc) closes the panel
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // ---- drag the button anywhere on the screen (mouse / touch / pen) ----
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { startX: e.clientX, startY: e.clientY, originX: pos.x, originY: pos.y, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    d.moved = true;
    setPos(clampPos(d.originX + dx, d.originY + dy));
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (d.moved) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(pos)); } catch (err) { /* ignore */ }
    } else {
      setOpen((o) => !o); // plain click = toggle
    }
  };

  const jump = useCallback((e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setOpen(false);
  }, []);

  // open the panel on the side of the button that has more room
  const PANEL_W = Math.min(310, window.innerWidth * 0.82);
  const openRight = pos.x + BTN_W + PANEL_W + 12 <= window.innerWidth || pos.x < window.innerWidth / 2;
  const panelLeft = openRight ? Math.min(pos.x + BTN_W + 8, window.innerWidth - PANEL_W - 4) : Math.max(4, pos.x - PANEL_W - 8);
  const panelTop = Math.min(Math.max(8, pos.y - 20), Math.max(8, window.innerHeight * 0.25));

  return (
    <nav ref={rootRef} className="sjn" aria-label="Star Synergy quick links">
      <style>{`
        .sjn-toggle { position: fixed; z-index: 9991; width: ${BTN_W}px; height: ${BTN_H}px; display: flex; align-items: center; justify-content: center; gap: 8px;
                      border: 0; cursor: grab; color: #fff; font-weight: 700; font-size: 14px; border-radius: 30px; touch-action: none; user-select: none;
                      background: linear-gradient(135deg, #064972, #0b7cb2); box-shadow: 0 6px 18px rgba(0,0,0,.3); }
        .sjn-toggle:active { cursor: grabbing; }
        .sjn-panel { position: fixed; z-index: 9990; width: ${PANEL_W}px; max-height: 70vh; overflow-y: auto; background: #fff; border-radius: 14px;
                     box-shadow: 0 12px 34px rgba(0,0,0,.25); padding: 8px 0; }
        .sjn-panel a { display: block; padding: 10px 18px; text-decoration: none; border-left: 4px solid transparent; }
        .sjn-panel a:hover, .sjn-panel a.sjn-active { background: #eef6ff; border-left-color: #0b7cb2; }
        .sjn-panel a strong { display: block; color: #064972; font-size: 14px; }
        .sjn-panel a span { display: block; color: #5b6b79; font-size: 12px; line-height: 1.35; }
      `}</style>

      {open && (
        <div className="sjn-panel" id="sjn-panel" style={{ left: panelLeft, top: panelTop }}>
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => jump(e, l.id)} className={activeId === l.id ? "sjn-active" : ""}>
              <strong>{l.title}</strong>
              <span>{l.text}</span>
            </a>
          ))}
          <Link to="/career" onClick={() => setOpen(false)}>
            <strong>Careers</strong>
          </Link>
        </div>
      )}

      <button
        type="button"
        className="sjn-toggle"
        style={{ left: pos.x, top: pos.y }}
        aria-expanded={open}
        aria-controls="sjn-panel"
        title="Drag to move, click to open"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen((o) => !o))}
      >
        <i className="fa fa-list" aria-hidden="true" /> Quick Links
      </button>
    </nav>
  );
};

export default StarJumpNav;
