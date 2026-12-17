import { translations, type Language } from "~/data/translations";

export function useLanguage() {
  // Not persisted: every visit or reload starts in French.
  const language = useState<Language>("portfolio-language", () => "FR");
  const messages = computed(() =>
    translations[language.value === "EN" ? "EN" : "FR"]
  );

  return { language, messages };
}
