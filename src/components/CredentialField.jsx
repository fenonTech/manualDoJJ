import { useCredentials } from "./CredentialsContext";

export default function CredentialField({ dataKey, label, placeholder, type = "text" }) {
  const { values, setValue, visible } = useCredentials();
  const inputType = type === "password" && !visible ? "password" : type === "password" ? "text" : type;

  return (
    <label>
      {label}
      <input
        type={inputType}
        value={values[dataKey] || ""}
        placeholder={placeholder}
        onChange={(e) => setValue(dataKey, e.target.value)}
      />
    </label>
  );
}
