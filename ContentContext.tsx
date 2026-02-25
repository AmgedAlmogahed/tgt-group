import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialTranslations } from './translations';
import { Language } from './types';
import { fetchContent, saveContent } from './supabaseClient';

// Infer the type from the initial state
type ContentType = typeof initialTranslations.nl;
type FullContentType = typeof initialTranslations;

interface ContentContextProps {
  content: ContentType;
  fullContent: FullContentType;
  updateContent: (lang: Language, section: keyof ContentType, key: string, value: any) => void;
  updateNestedContent: (lang: Language, section: keyof ContentType, key: string, nestedKey: string, value: any) => void;
  updateArrayItem: (lang: Language, section: keyof ContentType, key: string, index: number, value: any) => void;
  addArrayItem: (lang: Language, section: keyof ContentType, key: string, item: any) => void;
  removeArrayItem: (lang: Language, section: keyof ContentType, key: string, index: number) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  isLoading: boolean;
  isSaving: boolean;
  saveToDatabase: () => Promise<boolean>;
  hasUnsavedChanges: boolean;
}

const ContentContext = createContext<ContentContextProps | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fullContent, setFullContent] = useState<FullContentType>(initialTranslations);
  const [lang, setLang] = useState<Language>('nl');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Fetch content from Supabase on mount
  useEffect(() => {
    const loadContent = async () => {
      setIsLoading(true);
      try {
        const nlData = await fetchContent('nl');
        const enData = await fetchContent('en');

        const patchData = (dbData: any, initial: any) => {
          if (!dbData) return initial;
          const patched = { ...dbData };
          if (patched.contact && !patched.contact.info) {
             patched.contact.info = initial.contact.info;
          }
          if (patched.trafficPage?.services) {
             patched.trafficPage.services = patched.trafficPage.services.map((s: any, i: number) => ({
               image: initial.trafficPage.services[i]?.image || '', 
               ...s
             }));
          }
          if (patched.cleaningPage?.services) {
             patched.cleaningPage.services = patched.cleaningPage.services.map((s: any, i: number) => ({
               image: initial.cleaningPage.services[i]?.image || '', 
               ...s
             }));
          }
          return patched;
        };

        setFullContent({
          nl: patchData(nlData, initialTranslations.nl),
          en: patchData(enData, initialTranslations.en),
        });
      } catch (error) {
        console.error('Error loading content:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadContent();
  }, []);

  // Save to database function
  const saveToDatabase = useCallback(async (): Promise<boolean> => {
    setIsSaving(true);
    try {
      const nlSaved = await saveContent('nl', fullContent.nl);
      const enSaved = await saveContent('en', fullContent.en);

      if (nlSaved && enSaved) {
        setHasUnsavedChanges(false);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error saving content:', error);
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [fullContent]);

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
    setHasUnsavedChanges(true);
  };

  const updateNestedContent = (language: Language, section: keyof ContentType, key: string, nestedKey: string, value: any) => {
    setFullContent((prev) => ({
      ...prev,
      [language]: {
        ...prev[language],
        [section]: {
          ...prev[language][section],
          [key]: {
            ...(prev[language][section] as any)[key],
            [nestedKey]: value,
          },
        },
      },
    }));
    setHasUnsavedChanges(true);
  };

  const updateArrayItem = (language: Language, section: keyof ContentType, key: string, index: number, value: any) => {
    setFullContent((prev) => {
      const sectionData = prev[language][section] as any;
      const array = [...sectionData[key]];
      array[index] = value;
      return {
        ...prev,
        [language]: {
          ...prev[language],
          [section]: {
            ...sectionData,
            [key]: array,
          },
        },
      };
    });
    setHasUnsavedChanges(true);
  };

  const addArrayItem = (language: Language, section: keyof ContentType, key: string, item: any) => {
    setFullContent((prev) => {
      const sectionData = prev[language][section] as any;
      return {
        ...prev,
        [language]: {
          ...prev[language],
          [section]: {
            ...sectionData,
            [key]: [...sectionData[key], item],
          },
        },
      };
    });
    setHasUnsavedChanges(true);
  };

  const removeArrayItem = (language: Language, section: keyof ContentType, key: string, index: number) => {
    setFullContent((prev) => {
      const sectionData = prev[language][section] as any;
      const array = sectionData[key].filter((_: any, i: number) => i !== index);
      return {
        ...prev,
        [language]: {
          ...prev[language],
          [section]: {
            ...sectionData,
            [key]: array,
          },
        },
      };
    });
    setHasUnsavedChanges(true);
  };

  return (
    <ContentContext.Provider value={{
      content: fullContent[lang],
      fullContent,
      updateContent,
      updateNestedContent,
      updateArrayItem,
      addArrayItem,
      removeArrayItem,
      lang,
      setLang,
      isLoading,
      isSaving,
      saveToDatabase,
      hasUnsavedChanges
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