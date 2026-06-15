// ===== CATÁLOGO DA PÁGINA INICIAL (Folder + GlassIcons) =====
export const CATALOG = [
  {
    section: "frontend",
    label: "App",
    color: "#34d399",
    topics: [
      { icon: "wrench", label: "Tecnologias", cardId: "frontend-tech" },
      { icon: "layers", label: "Estrutura", cardId: "frontend-estrutura" },
      { icon: "smartphone", label: "Telas", cardId: "frontend-telas" },
      { icon: "tag", label: "Identidade", cardId: "frontend-identidade" },
    ],
  },
  {
    section: "backend",
    label: "Backend",
    color: "#22c55e",
    topics: [
      { icon: "wrench", label: "Tecnologias", cardId: "backend-tech" },
      { icon: "route", label: "Rotas", cardId: "backend-rotas" },
      { icon: "cpu", label: "IA", cardId: "backend-ia" },
      { icon: "database", label: "Banco de dados", cardId: "backend-db" },
    ],
  },
  {
    section: "integracoes",
    label: "Integrações",
    color: "#2dd4bf",
    topics: [
      { icon: "database", label: "Supabase", cardId: "integracoes-supabase" },
      { icon: "card", label: "RevenueCat", cardId: "integracoes-revenuecat" },
      { icon: "cpu", label: "IA", cardId: "integracoes-openai" },
      { icon: "bell", label: "Notificações", cardId: "integracoes-push" },
    ],
  },
  {
    section: "deploy",
    label: "Deploy",
    color: "#fbbf24",
    topics: [
      { icon: "package", label: "EAS / Builds", cardId: "deploy-eas" },
      { icon: "upload", label: "App Store", cardId: "deploy-appstore" },
      { icon: "play", label: "Play Store", cardId: "deploy-playstore" },
      { icon: "globe", label: "Backend & Site", cardId: "deploy-backend" },
    ],
  },
  {
    section: "credenciais",
    label: "Credenciais",
    color: "#f87171",
    topics: [
      { icon: "database", label: "Supabase", cardId: "credenciais-supabase" },
      { icon: "cpu", label: "IA", cardId: "credenciais-ia" },
      { icon: "card", label: "RevenueCat", cardId: "credenciais-revenuecat" },
      { icon: "lock", label: "Outras chaves", cardId: "credenciais-social" },
    ],
  },
];

export function darkenColor(hex, percent) {
  let color = hex.startsWith("#") ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color.split("").map((c) => c + c).join("");
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}

export const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "frontend", label: "App" },
  { id: "backend", label: "Backend" },
  { id: "integracoes", label: "Integrações" },
  { id: "deploy", label: "Deploy" },
  { id: "credenciais", label: "Credenciais" },
];

export const SECTION_LABELS = {
  inicio: "Início",
  frontend: "App",
  backend: "Backend",
  integracoes: "Integrações",
  deploy: "Deploy",
  credenciais: "Credenciais",
};
