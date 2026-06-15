import { useEffect } from "react";

// ===== FUZZY TEXT (vanilla canvas port) =====
// Baseado em https://reactbits.dev — FuzzyText
export function useFuzzyText(canvasRef, text, options = {}) {
  const {
    fontSize = "clamp(2.5rem, 9vw, 7rem)",
    fontWeight = 800,
    fontFamily = "'Inter', sans-serif",
    color = "#e8eaed",
    enableHover = true,
    baseIntensity = 0.1,
    hoverIntensity = 0.4,
    fuzzRange = 22,
    fps = 60,
  } = options;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId;
    let cleanupFns = [];

    function cleanup() {
      cancelAnimationFrame(animationFrameId);
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
    }

    function init() {
      cleanup();
      const ctx = canvas.getContext("2d");

      const probe = document.createElement("span");
      probe.style.fontSize = fontSize;
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      document.body.appendChild(probe);
      const numericFontSize = parseFloat(getComputedStyle(probe).fontSize);
      document.body.removeChild(probe);

      const fontString = `${fontWeight} ${numericFontSize}px ${fontFamily}`;

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      offCtx.font = fontString;
      offCtx.textBaseline = "alphabetic";

      const metrics = offCtx.measureText(text);
      const actualLeft = metrics.actualBoundingBoxLeft ?? 0;
      const actualRight = metrics.actualBoundingBoxRight ?? metrics.width;
      const actualAscent = metrics.actualBoundingBoxAscent ?? numericFontSize;
      const actualDescent = metrics.actualBoundingBoxDescent ?? numericFontSize * 0.2;

      const textWidth = Math.ceil(actualLeft + actualRight);
      const textHeight = Math.ceil(actualAscent + actualDescent);

      const extraBuffer = 10;
      const offscreenWidth = textWidth + extraBuffer;
      offscreen.width = offscreenWidth;
      offscreen.height = textHeight;

      offCtx.font = fontString;
      offCtx.textBaseline = "alphabetic";
      offCtx.fillStyle = color;
      offCtx.fillText(text, extraBuffer / 2 - actualLeft, actualAscent);

      const horizontalMargin = fuzzRange + 20;
      canvas.width = offscreenWidth + horizontalMargin * 2;
      canvas.height = textHeight;
      ctx.translate(horizontalMargin, 0);

      const interactiveLeft = horizontalMargin + extraBuffer / 2;
      const interactiveRight = interactiveLeft + textWidth;

      let isHovering = false;
      let lastFrameTime = 0;
      const frameDuration = 1000 / fps;

      function run(timestamp) {
        if (timestamp - lastFrameTime < frameDuration) {
          animationFrameId = requestAnimationFrame(run);
          return;
        }
        lastFrameTime = timestamp;

        ctx.clearRect(-horizontalMargin, -10, canvas.width, canvas.height + 20);

        const intensity = isHovering ? hoverIntensity : baseIntensity;

        for (let j = 0; j < textHeight; j++) {
          const dx = Math.floor(intensity * (Math.random() - 0.5) * fuzzRange);
          ctx.drawImage(offscreen, 0, j, offscreenWidth, 1, dx, j, offscreenWidth, 1);
        }

        animationFrameId = requestAnimationFrame(run);
      }
      animationFrameId = requestAnimationFrame(run);

      if (enableHover) {
        const handleMove = (e) => {
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const x = (e.clientX - rect.left) * scaleX;
          isHovering = x >= interactiveLeft && x <= interactiveRight;
        };
        const handleLeave = () => (isHovering = false);
        canvas.addEventListener("mousemove", handleMove);
        canvas.addEventListener("mouseleave", handleLeave);
        cleanupFns.push(() => {
          canvas.removeEventListener("mousemove", handleMove);
          canvas.removeEventListener("mouseleave", handleLeave);
        });
      }
    }

    init();

    const debounce = (fn, delay) => {
      let id;
      return (...args) => {
        clearTimeout(id);
        id = setTimeout(() => fn(...args), delay);
      };
    };

    const onResize = debounce(init, 150);
    window.addEventListener("resize", onResize);
    cleanupFns.push(() => window.removeEventListener("resize", onResize));

    if (document.fonts?.ready) {
      document.fonts.ready.then(init).catch(() => {});
    }

    return () => {
      cleanup();
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
}
