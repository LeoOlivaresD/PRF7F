'use client'

import { useLanguage } from "../context/LanguageContext"

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as 'es' | 'en')}
      className="bg-white border border-gray-300 rounded px-2 py-1 text-sm"
    >
      <option value="es">Español</option>
      <option value="en">English</option>
    </select>
  );
}    