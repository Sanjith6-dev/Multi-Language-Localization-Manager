import { createContext, useContext, useState } from "react";

// --- Contexts ---
export const LanguageContext = createContext();           // Data context
export const LanguageUpdateContext = createContext();     // Setter context

// --- Custom Hooks ---
export const useLanguageData = () => useContext(LanguageContext);
export const useSetLanguage = () => useContext(LanguageUpdateContext);

// --- Mock dictionary ---
const dictionary = {
  en: {
    greeting: "Hello! Welcome to our app.",
  },
  es: {
    greeting: "¡Hola! Bienvenido a nuestra aplicación.",
  },
  fr: {
    greeting: "Bonjour! Bienvenue dans notre application.",
  }
};

// --- Provider Component ---
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const data = {
    language,
    dictionary
  };

  return (
    <LanguageContext.Provider value={data}>
      <LanguageUpdateContext.Provider value={setLanguage}>
        {children}
      </LanguageUpdateContext.Provider>
    </LanguageContext.Provider>
  );
};
