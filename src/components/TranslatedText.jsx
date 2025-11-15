import { useLanguageData } from "../context/LanguageContext";

const TranslatedText = () => {
  const { language, dictionary } = useLanguageData();

  return (
    <h2>{dictionary[language].greeting}</h2>
  );
};

export default TranslatedText;
