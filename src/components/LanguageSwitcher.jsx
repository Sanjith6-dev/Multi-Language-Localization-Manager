import { useSetLanguage } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const setLanguage = useSetLanguage();

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => setLanguage("en")}>English</button>
      <button onClick={() => setLanguage("es")}>Español</button>
      <button onClick={() => setLanguage("fr")}>Français</button>
    </div>
  );
};

export default LanguageSwitcher;
