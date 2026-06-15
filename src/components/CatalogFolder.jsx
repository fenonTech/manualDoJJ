import { darkenColor } from "../data/catalogData";
import Icon from "./Icon";

export default function CatalogFolder({ entry, onNavigateToTopic, onNavigateToSection }) {
  const folderColor = entry.color;
  const folderBackColor = darkenColor(folderColor, 0.08);
  const paper1Color = darkenColor("#ffffff", 0.1);
  const paper2Color = darkenColor("#ffffff", 0.05);
  const paper3Color = "#ffffff";

  const styleVariables = {
    "--folder-color": folderColor,
    "--folder-back-color": folderBackColor,
    "--paper-1": paper1Color,
    "--paper-2": paper2Color,
    "--paper-3": paper3Color,
  };

  const handleMouseMove = (e) => {
    const paper = e.currentTarget;
    const rect = paper.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    paper.style.setProperty("--magnet-x", `${(e.clientX - cx) * 0.15}px`);
    paper.style.setProperty("--magnet-y", `${(e.clientY - cy) * 0.15}px`);
  };

  const handleMouseLeave = (e) => {
    const paper = e.currentTarget;
    paper.style.setProperty("--magnet-x", "0px");
    paper.style.setProperty("--magnet-y", "0px");
  };

  return (
    <div
      className="catalog-item"
      tabIndex={0}
      role="button"
      aria-label={`Abrir seção ${entry.label}`}
      style={styleVariables}
      onClick={() => onNavigateToSection(entry.section)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onNavigateToSection(entry.section);
        }
      }}
    >
      {/* Pop-up (GlassIcons) */}
      <div className="glass-popup">
        <div className="icon-btns">
          {entry.topics.map((topic, idx) => (
            <button
              key={idx}
              type="button"
              className="icon-btn"
              aria-label={topic.label}
              onClick={(e) => {
                e.stopPropagation();
                onNavigateToTopic(entry.section, topic.cardId);
              }}
            >
              <span className="icon-btn__front">
                <span className="icon-btn__icon" aria-hidden="true">
                  <Icon name={topic.icon} />
                </span>
              </span>
              <span className="icon-btn__label">{topic.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Folder */}
      <div className="folder-wrap">
        <div className="folder">
          <div className="folder__back">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`paper paper-${n}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              />
            ))}
            <div className="folder__front" />
            <div className="folder__front right" />
          </div>
        </div>
      </div>

      <span className="catalog-label">{entry.label}</span>
    </div>
  );
}
