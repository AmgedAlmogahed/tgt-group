import React, { createContext, useContext, useState } from 'react';
import { initialTranslations } from './translations';
import { Language } from './types';

// Infer the type from the initial state
type ContentType = typeof initialTranslations.nl;
type FullContentType = typeof initialTranslations;

interface ContentContextProps {
  content: ContentType;
  fullContent: FullContentType;
  updateContent: (lang: Language, section: keyof ContentType, key: string, value: any) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const ContentContext = createContext<ContentContextProps | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fullContent, setFullContent] = useState<FullContentType>(initialTranslations);
  const [lang, setLang] = useState<Language>('nl');

  const updateContent = (language: Language, section: keyof ContentType, key: string, value: any) => {
    setFullContent((prev) => ({
      ...prev,
      [language]: {
        ...prev[language],
        [section]: {
          ...prev[language][section],
          [key]: value,
        },
      },
    }));
  };

  return (
    <ContentContext.Provider value={{ 
      content: fullContent[lang], 
      fullContent,
      updateContent,
      lang,
      setLang 
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};