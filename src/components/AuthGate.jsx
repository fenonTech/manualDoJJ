import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "nutrify_manual_unlocked";
const PASSWORD = "nutrify7235@";

export default function AuthGate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("auth-locked");
    inputRef.current?.focus();
    return () => document.body.classList.remove("auth-locked");
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (password === PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "true");
      onUnlock();
    } else {
      setError(true);
      setPassword("");
      inputRef.current?.focus();
    }
  }

  return (
    <div className="auth-gate">
      <div className="auth-gate__box">
        <span className="auth-gate__logo">
          <img src="./assets/logo.png" alt="Manual do JJ" />
        </span>
        <span className="eyebrow">Acesso restrito</span>
        <h1>Manual do JJ</h1>
        <p>Digite a senha para ver o conteúdo.</p>
        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            ref={inputRef}
            type="password"
            placeholder="Senha"
            autoComplete="off"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Entrar
          </button>
        </form>
        {error && <p className="auth-gate__error visible">Senha incorreta, tente de novo.</p>}
      </div>
    </div>
  );
}

export function isUnlocked() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}
