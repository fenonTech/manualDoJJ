import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { NAV_ITEMS } from "../data/catalogData";

const EASE = "power3.easeOut";

export default function PillNav({ activeSection, onNavigate }) {
  const pillRefs = useRef([]);
  const circleRefs = useRef([]);
  const labelRefs = useRef([]);
  const hoverLabelRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function layout() {
      NAV_ITEMS.forEach((_, index) => {
        const pill = pillRefs.current[index];
        const circle = circleRefs.current[index];
        if (!pill || !circle) return;

        const rect = pill.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        const R = (w * w / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, { xPercent: -50, scale: 0, transformOrigin: `50% ${originY}px` });

        const label = labelRefs.current[index];
        const hoverLabel = hoverLabelRefs.current[index];

        if (label) gsap.set(label, { y: 0 });
        if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease: EASE, overwrite: "auto" }, 0);

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 2, ease: EASE, overwrite: "auto" }, 0);
        }

        if (hoverLabel) {
          gsap.set(hoverLabel, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(hoverLabel, { y: 0, opacity: 1, duration: 2, ease: EASE, overwrite: "auto" }, 0);
        }

        tlRefs.current[index] = tl;
      });
    }

    layout();
    window.addEventListener("resize", layout);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    return () => window.removeEventListener("resize", layout);
  }, []);

  function handleEnter(i) {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.3, ease: EASE, overwrite: "auto" });
  }

  function handleLeave(i) {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.2, ease: EASE, overwrite: "auto" });
  }

  function handleLogoEnter() {
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    gsap.set(img, { rotate: 0 });
    logoTweenRef.current = gsap.to(img, { rotate: 360, duration: 0.4, ease: EASE });
  }

  function handleNavigate(id) {
    onNavigate(id);
    setMobileOpen(false);
  }

  return (
    <div className="pill-nav-container">
      <nav className="pill-nav" aria-label="Navegação principal">
        <a
          className="pill-logo"
          href={`#${NAV_ITEMS[0].id}`}
          aria-label="Início"
          onMouseEnter={handleLogoEnter}
          onClick={(e) => {
            e.preventDefault();
            handleNavigate(NAV_ITEMS[0].id);
          }}
        >
          <img ref={logoImgRef} src="./assets/logo.png" alt="Manual do JJ" />
        </a>

        <div className="pill-nav-items desktop-only">
          <ul className="pill-list" role="menubar">
            {NAV_ITEMS.map((item, i) => (
              <li role="none" key={item.id}>
                <a
                  role="menuitem"
                  href={`#${item.id}`}
                  className={`pill${activeSection === item.id ? " is-active" : ""}`}
                  aria-label={item.label}
                  ref={(el) => (pillRefs.current[i] = el)}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                >
                  <span className="hover-circle" aria-hidden="true" ref={(el) => (circleRefs.current[i] = el)} />
                  <span className="label-stack">
                    <span className="pill-label" ref={(el) => (labelRefs.current[i] = el)}>
                      {item.label}
                    </span>
                    <span className="pill-label-hover" aria-hidden="true" ref={(el) => (hoverLabelRefs.current[i] = el)}>
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only"
          aria-label="Abrir menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span className={`hamburger-line${mobileOpen ? " line-1-open" : ""}`} />
          <span className={`hamburger-line${mobileOpen ? " line-2-open" : ""}`} />
        </button>
      </nav>

      <div className={`mobile-menu-popover mobile-only${mobileOpen ? " open" : ""}`}>
        <ul className="mobile-menu-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`mobile-menu-link${activeSection === item.id ? " is-active" : ""}`}
                onClick={() => handleNavigate(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
