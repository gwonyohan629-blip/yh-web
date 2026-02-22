import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store/appStore';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const { t, i18n } = useTranslation();
  const { language, setLanguage } = useAppStore();

  const languages = [
    { code: 'ko', name: '한국어' },
    { code: 'en', name: 'English' },
    { code: 'ja', name: '日本語' },
    { code: 'zh', name: '中文' },
  ];

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as any);
    i18n.changeLanguage(lang);
  };

  return (
    <nav className="bg-dark-surface border-b border-dark-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-brand cursor-pointer" onClick={() => onPageChange('home')}>
          YH
        </h1>

        {/* Menu */}
        <div className="flex items-center gap-6">
          {[
            { id: 'home', label: t('nav.home') },
            { id: 'upload', label: t('nav.upload') },
            { id: 'animation', label: t('nav.animations') },
            { id: 'viewer', label: t('nav.viewer') },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`text-sm font-medium transition-colors ${
                currentPage === item.id
                  ? 'text-brand'
                  : 'text-dark-muted hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Language Selector */}
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand/50"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
}
