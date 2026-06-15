import { useState, useEffect } from "react";
import { CredentialsProvider, useCredentials } from "./components/CredentialsContext";
import AuthGate, { isUnlocked } from "./components/AuthGate";
import PillNav from "./components/PillNav";
import FuzzyTitle from "./components/FuzzyTitle";
import CatalogFolder from "./components/CatalogFolder";
import Icon from "./components/Icon";
import { SECTIONS } from "./data/sections";
import { CATALOG, SECTION_LABELS } from "./data/catalogData";

function AppContent() {
  const [unlocked, setUnlocked] = useState(isUnlocked);
  const [activeSection, setActiveSection] = useState("inicio");
  const [modalTopic, setModalTopic] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { visible, setVisible, status, saveAll, clearAll } = useCredentials();

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalTopic(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!unlocked) {
    return <AuthGate onUnlock={() => setUnlocked(true)} />;
  }

  // Search logic
  const term = searchTerm.trim().toLowerCase();
  const searchResults = [];
  if (term) {
    Object.keys(SECTIONS).forEach((sectionId) => {
      SECTIONS[sectionId].cards.forEach((card) => {
        const titleText = typeof card.title === "string" ? card.title : card.id;
        const matchesTitle = titleText.toLowerCase().includes(term);
        const matchesBody = card.searchText.toLowerCase().includes(term);
        if (matchesTitle || matchesBody) {
          searchResults.push({
            sectionId,
            card,
            titleText,
          });
        }
      });
    });
  }

  const handleNavigateToTopic = (sectionId, cardId) => {
    setActiveSection(sectionId);
    const section = SECTIONS[sectionId];
    if (section) {
      const card = section.cards.find((c) => c.id === cardId);
      if (card) {
        setModalTopic(card);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToSection = (sectionId) => {
    setActiveSection(sectionId);
    setModalTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="site-header">
        <PillNav activeSection={activeSection} onNavigate={handleNavigateToSection} />

        <div className="header-search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Buscar algo... (ex: Supabase, build, senha do app)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {term && (
            <span className="search-count">
              {searchResults.length > 0 ? `${searchResults.length} resultado(s)` : "Nada encontrado"}
            </span>
          )}

          {term && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                searchResults.map(({ sectionId, card, titleText }) => (
                  <button
                    key={card.id}
                    type="button"
                    className="topic-row"
                    onClick={() => {
                      setSearchTerm("");
                      handleNavigateToTopic(sectionId, card.id);
                    }}
                  >
                    <span className="topic-row__title">{titleText}</span>
                    <span className="topic-row__section">
                      {SECTION_LABELS[sectionId] || sectionId}
                    </span>
                  </button>
                ))
              ) : (
                <p className="search-results-empty">Nada encontrado</p>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="layout">
        <main className="content">
          {/* ================= INÍCIO ================= */}
          {activeSection === "inicio" && (
            <section className="page active">
              <div className="hero hero--center">
                <span className="eyebrow">Manual do JJ</span>
                <FuzzyTitle />
                <p className="hero-tagline">O guia oficial do stack Nutrify — sem enrolação, sem jargão técnico.</p>
                <p className="lead">
                  É um aplicativo de nutrição e treino com Inteligência Artificial — a pessoa fotografa a comida,
                  a IA calcula calorias e macros, monta treinos e acompanha atividades físicas, com uma assinatura
                  premium (Nutrify Premium) por dentro do app. Esse manual existe pra explicar, sem palavreado
                  técnico chato, como tudo isso funciona por dentro.
                </p>
              </div>

              <div className="steps-grid">
                <div className="step-card">
                  <span className="step-number">1</span>
                  <h3>Escolha uma área</h3>
                  <p>Cada pastinha abaixo representa uma parte do Nutrify: App, Backend, Integrações, Deploy ou Credenciais.</p>
                </div>
                <div className="step-card">
                  <span className="step-number">2</span>
                  <h3>Passe o mouse (ou toque)</h3>
                  <p>Um menu com os assuntos daquela área aparece na hora — só os títulos, sem enrolação.</p>
                </div>
                <div className="step-card">
                  <span className="step-number">3</span>
                  <h3>Clique pra abrir</h3>
                  <p>Cada item abre um pop-up explicando aquele assunto específico, de forma direta.</p>
                </div>
                <div className="step-card">
                  <span className="step-number">4</span>
                  <h3>Busque o que quiser</h3>
                  <p>
                    Use a busca no topo pra achar qualquer palavra. A{" "}
                    <button
                      type="button"
                      className="inline-link"
                      onClick={() => handleNavigateToSection("credenciais")}
                    >
                      seção Credenciais
                    </button>{" "}
                    guarda chaves só no seu navegador.
                  </p>
                </div>
              </div>

              <div className="resource-banner">
                <div className="resource-banner__text">
                  <span className="eyebrow">Material de apoio</span>
                  <h3>Guia para Influenciadores (PDF)</h3>
                  <p>O que é o Nutrify, estratégias de divulgação e como funciona o programa de afiliados — código, comissão de 50% e prazos de liberação.</p>
                </div>
                <a className="btn btn-primary" href="./assets/nutrify-influencers.pdf" target="_blank" rel="noopener noreferrer">
                  Abrir PDF
                </a>
              </div>

              <div className="section-header">
                <span className="eyebrow">Catálogo</span>
                <h2>Explore por área</h2>
                <p className="lead">Passe o mouse (ou toque) em cada pastinha pra ver os tópicos disponíveis.</p>
              </div>

              <div className="catalog-grid">
                {CATALOG.map((entry) => (
                  <CatalogFolder
                    key={entry.section}
                    entry={entry}
                    onNavigateToTopic={handleNavigateToTopic}
                    onNavigateToSection={handleNavigateToSection}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ================= OUTRAS SEÇÕES ================= */}
          {activeSection !== "inicio" && SECTIONS[activeSection] && (
            <section className="page active">
              <span className="eyebrow">{SECTIONS[activeSection].eyebrowNum}</span>
              <h2>{SECTIONS[activeSection].title}</h2>
              <p className="lead">{SECTIONS[activeSection].lead}</p>

              {/* Ações específicas da seção de Credenciais */}
              {activeSection === "credenciais" && (
                <div className="creds-actions">
                  <button type="button" className="btn btn-primary" onClick={saveAll}>
                    💾 Salvar tudo
                  </button>
                  <button type="button" className="btn" onClick={() => setVisible(!visible)}>
                    👁️ {visible ? "Ocultar" : "Mostrar"} valores
                  </button>
                  <button type="button" className="btn btn-danger" onClick={clearAll}>
                    🗑️ Limpar tudo
                  </button>
                  {status && <span className="save-status">{status}</span>}
                </div>
              )}

              <div className="topic-list">
                {SECTIONS[activeSection].cards.map((card) => {
                  return (
                    <button
                      key={card.id}
                      type="button"
                      className="topic-row"
                      onClick={() => setModalTopic(card)}
                    >
                      <span className="topic-row__title">
                        {card.title}
                      </span>
                      <span className="topic-row__chevron">
                        <Icon name="chevronRight" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>

      <footer className="footer">
        Manual do JJ · Nutrify · feito para deixar tudo claro pra todo mundo do time 💪
        <span className="footer-version">
          Versão do app: 1.0.6 · Atualizado em {new Date().toLocaleDateString("pt-BR")}
        </span>
      </footer>

      {/* ===== MODAL DE TÓPICO ===== */}
      <div className={`modal-overlay${modalTopic ? " active" : ""}`} onClick={() => setModalTopic(null)}>
        <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close" onClick={() => setModalTopic(null)} aria-label="Fechar">
            ×
          </button>
          <div className="modal-body">
            {modalTopic && (
              <div className={`card${modalTopic.highlight ? " highlight" : ""}`}>
                <h3>{modalTopic.title}</h3>
                {modalTopic.body}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <CredentialsProvider>
      <AppContent />
    </CredentialsProvider>
  );
}
