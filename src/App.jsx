import { LanguageProvider } from "./context/LanguageContext";
import LanguageSwitcher from "./components/LanguageSwitcher";
import TranslatedText from "./components/TranslatedText";

const App = () => {
  return (
    <LanguageProvider>
      <div style={{ padding: 20 }}>
        <h1>Multi-Language / Localization Manager</h1>

        <LanguageSwitcher />
        <TranslatedText />
      </div>
    </LanguageProvider>
  );
};

export default App;