import React, { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { languageOptions } from '../../data/translations';

const LanguageSelector = ({ variant = 'dropdown', className = '' }) => {
  const { currentLanguage, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = languageOptions.find(lang => lang.code === currentLanguage);

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
    setIsOpen(false);
  };

  if (variant === 'pills') {
    return (
      <nav className={`flex items-center gap-2 overflow-x-auto ${className}`} aria-label="Select Language">
        <span className="text-xs font-bold uppercase tracking-wider text-[#60687a] whitespace-nowrap mr-2">
          Language:
        </span>
        {languageOptions.map((language) => (
          <button
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition whitespace-nowrap ${
              currentLanguage === language.code
                ? 'bg-[#f47c20] text-white shadow-[0_4px_14px_rgba(244,124,32,0.35)]'
                : 'border border-[#e8dcc8] bg-[#f8f8f8] text-[#081847] hover:border-[#f47c20]/50'
            }`}
          >
            {language.native}
          </button>
        ))}
      </nav>
    );
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Select Language"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:block">{currentLang?.native || 'English'}</span>
        <span className="sm:hidden">{currentLang?.code.toUpperCase() || 'EN'}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="py-1">
            {languageOptions.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors ${
                  currentLanguage === language.code
                    ? 'bg-orange-50 text-orange-600 font-medium'
                    : 'text-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{language.native}</span>
                  <span className="text-xs text-gray-500 uppercase">{language.code}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;