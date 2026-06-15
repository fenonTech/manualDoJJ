import { useRef } from "react";
import { useFuzzyText } from "../hooks/useFuzzyText";

export default function FuzzyTitle() {
  const canvasRef = useRef(null);

  useFuzzyText(canvasRef, "MANUAL DO JJ", {
    fontSize: "clamp(2.5rem, 9vw, 7rem)",
    fontWeight: 800,
    fontFamily: "'Inter', sans-serif",
    color: "#e8eaed",
    enableHover: true,
    baseIntensity: 0.1,
    hoverIntensity: 0.4,
    fuzzRange: 22,
  });

  return (
    <div className="fuzzy-text-container">
      <canvas ref={canvasRef} id="fuzzyTitle" aria-label="MANUAL DO JJ" />
    </div>
  );
}
