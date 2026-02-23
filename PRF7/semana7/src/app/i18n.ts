import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import commonEs from "./locales/es/common.json";
import taskEs from "./locales/es/task.json";
import commonEn from "./locales/en/common.json";
import taskEn from "./locales/en/task.json";

const resources = {
  es: { 
    common: commonEs,
    task: taskEs,
  },
  en: { 
    common: commonEn,
    task: taskEn,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  fallbackLng: "es",
  defaultNS: "common",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;