import React from 'react';
import { SectionId, Language, PageId } from '../types';
import { Menu, X, FileText, ChevronRight, Globe, Lock } from 'lucide-react';
import { useContent } from '../ContentContext';
import logo from '../tgt.png';


// --- Colors Constants ---
// Primary: #11224E
// Accent: #F87B1B
// Secondary Accent: #CBD99B
// Background: #EEEEEE

export const SectionWrapper: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}> = ({ id, className = '', children, dark = false }) => (
  <section
    id={id}
    className={`w-full py-40 px-4 md:px-8 lg:px-16 scroll-mt-30 ${dark ? 'bg-[#11224E] text-white' : 'bg-[#EEEEEE] text-[#11224E]'
      } ${className}`}
  >
    <div className="max-w-7xl mx-auto">{children}</div>
  </section>
);

export const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({
  title,
  subtitle,
  light = false,
}) => (
  <div className="mb-12 border-l-4 border-[#F87B1B] pl-6">
    <h2 className={`text-3xl md:text-4xl font-bold uppercase tracking-wider ${light ? 'text-white' : 'text-[#11224E]'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-4 text-lg max-w-2xl ${light ? 'text-gray-300' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

export const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
  className?: string;
}> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = "px-8 py-3 font-semibold text-sm uppercase tracking-wide transition-colors duration-200";
  const variants = {
    primary: "bg-[#F87B1B] text-white hover:bg-[#d66610]",
    outline: "border-2 border-[#11224E] text-[#11224E] hover:bg-[#11224E] hover:text-white",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

interface NavbarProps {
  currentPage: PageId;
  setPage: (p: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { content, lang, setLang } = useContent();
  const t = content.nav;

  // Nav Links (Methodology and Rates removed as per request)
  const navLinks = [
    { label: t.home, page: 'home' as PageId },
    { label: t.traffic, page: 'traffic' as PageId },
    { label: t.cleaning, page: 'cleaning' as PageId },
    { label: t.contact, id: 'contact' },
  ];

  const handleNavClick = (targetPage?: PageId, targetId?: string) => {
    // 1. If we are staying on the same page, just scroll if ID is present
    if (targetPage === currentPage && targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
      return;
    }

    // 2. If changing pages
    if (targetPage && targetPage !== currentPage) {
      setPage(targetPage);
      // Wait for render cycle to scroll (simple timeout for simplicity in this context)
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setIsOpen(false);
      return;
    }

    // 3. Just an ID link (like contact which is everywhere)
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#11224E] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <img
              src={logo}
              alt="TGT Group"
              className="h-32 w-auto object-contain brightness-0 invert"
            />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.page, link.id)}
                className={`text-sm uppercase tracking-wider hover:text-[#F87B1B] transition-colors cursor-pointer bg-transparent border-none ${link.page === currentPage && !link.id ? 'text-[#F87B1B] font-bold' : 'text-white'
                  }`}
              >
                {link.label}
              </button>
            ))}

            {/* Language Switcher Desktop */}
            <div className="flex items-center ml-4 border-l border-gray-600 pl-4 space-x-2">
              <Globe size={18} className="text-[#F87B1B]" />
              <button
                onClick={() => setLang('nl')}
                className={`text-xs font-bold ${lang === 'nl' ? 'text-white underline' : 'text-gray-400 hover:text-white'}`}
              >
                NL
              </button>
              <span className="text-gray-500">|</span>
              <button
                onClick={() => setLang('en')}
                className={`text-xs font-bold ${lang === 'en' ? 'text-white underline' : 'text-gray-400 hover:text-white'}`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            {/* Language Switcher Mobile */}
            <div className="flex items-center mr-6 space-x-2">
              <button
                onClick={() => setLang('nl')}
                className={`text-xs font-bold ${lang === 'nl' ? 'text-[#F87B1B]' : 'text-gray-300'}`}
              >
                NL
              </button>
              <span className="text-gray-500">|</span>
              <button
                onClick={() => setLang('en')}
                className={`text-xs font-bold ${lang === 'en' ? 'text-[#F87B1B]' : 'text-gray-300'}`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#F87B1B] focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0d1b3e] px-4 pt-2 pb-6 space-y-2 border-t border-gray-700">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.page, link.id)}
              className={`block w-full text-left px-3 py-3 text-base font-medium hover:bg-[#11224E] hover:text-[#F87B1B] cursor-pointer bg-transparent border-none ${link.page === currentPage && !link.id ? 'text-[#F87B1B]' : 'text-white'
                }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

interface FooterProps {
  setPage: (p: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ setPage }) => {
  const { content } = useContent();
  const t = content.footer;

  return (
    <footer className="bg-[#11224E] text-gray-300 py-16 border-t-4 border-[#F87B1B]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Column 1: Company Info */}
        <div>
          <img
            src={logo}
            alt="TGT Group"
            className="h-40 w-auto object-contain brightness-0 invert mb-6"
          />
          <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-2">{t.company}</h3>
          <p className="mb-2">{t.desc}</p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-center"><FileText size={16} className="mr-2 text-[#F87B1B]" /> KvK: {content.contact.info.kvk}</div>
            <div className="flex items-center"><FileText size={16} className="mr-2 text-[#F87B1B]" /> BTW: {content.contact.info.btw}</div>
          </div>
        </div>

        {/* Column 2: Handelsnamen */}
        <div>
          <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-6">{t.tradeNames}</h3>
          <ul className="space-y-3">
            <li className="flex items-center">
              <ChevronRight size={16} className="text-[#F87B1B] mr-2" />
              TGT Diensten – Verkeer
            </li>
            <li className="flex items-center">
              <ChevronRight size={16} className="text-[#F87B1B] mr-2" />
              TGT Diensten – Schoonmaak
            </li>
          </ul>
        </div>

        {/* Column 3: Legal */}
        <div>
          <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-6">{t.legalTitle}</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-[#F87B1B] transition-colors">{t.links.terms}</a></li>
            <li><a href="#" className="hover:text-[#F87B1B] transition-colors">{t.links.privacy}</a></li>
            <li><a href="#" className="hover:text-[#F87B1B] transition-colors">{t.links.cookies}</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} TGT Group. {t.rights}</p>
        <button
          onClick={() => setPage('admin')}
          className="flex items-center gap-1 mt-4 md:mt-0 hover:text-white transition-colors"
        >
          <Lock size={12} /> Admin
        </button>
      </div>
    </footer>
  );
};

export const CheckItem: React.FC<{ text: string; subText?: string }> = ({ text, subText }) => (
  <div className="flex items-start">
    <div className="flex-shrink-0 mt-1">
      <div className="w-5 h-5 rounded-full bg-[#CBD99B] flex items-center justify-center">
        <svg className="w-3 h-3 text-[#11224E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
    </div>
    <div className="ml-4">
      <p className="text-[#11224E] leading-relaxed font-medium">{text}</p>
      {subText && <p className="text-sm text-gray-600 mt-1">{subText}</p>}
    </div>
  </div>
);