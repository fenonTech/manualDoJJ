import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const STORAGE_KEY = "nutrify_manual_credenciais";

const CredentialsContext = createContext(null);

export function CredentialsProvider({ children }) {
  const [values, setValues] = useLocalStorage(STORAGE_KEY, {});
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("");

  function setValue(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function flashStatus(message) {
    setStatus(message);
    setTimeout(() => setStatus(""), 2500);
  }

  function clearAll() {
    if (!confirm("Tem certeza que quer apagar todas as credenciais salvas neste navegador?")) return;
    setValues({});
    flashStatus("Tudo limpo");
  }

  function saveAll() {
    // useLocalStorage já persiste a cada mudança; isso só dá feedback visual.
    flashStatus("Salvo no seu navegador");
  }

  return (
    <CredentialsContext.Provider
      value={{ values, setValue, visible, setVisible, status, saveAll, clearAll }}
    >
      {children}
    </CredentialsContext.Provider>
  );
}

export function useCredentials() {
  const ctx = useContext(CredentialsContext);
  if (!ctx) throw new Error("useCredentials precisa estar dentro de <CredentialsProvider>");
  return ctx;
}
