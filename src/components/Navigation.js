import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store/appStore';
export default function Navigation({ currentPage, onPageChange }) {
    const { t, i18n } = useTranslation();
    const { language, setLanguage } = useAppStore();
    const languages = [
        { code: 'ko', name: '한국어' },
        { code: 'en', name: 'English' },
        { code: 'ja', name: '日本語' },
        { code: 'zh', name: '中文' },
    ];
    const handleLanguageChange = (lang) => {
        setLanguage(lang);
        i18n.changeLanguage(lang);
    };
    return (_jsx("nav", { className: "bg-dark-surface border-b border-dark-border sticky top-0 z-50", children: _jsxs("div", { className: "max-w-6xl mx-auto px-6 py-4 flex items-center justify-between", children: [_jsx("h1", { className: "text-2xl font-bold text-brand cursor-pointer", onClick: () => onPageChange('home'), children: "YH" }), _jsx("div", { className: "flex items-center gap-6", children: [
                        { id: 'home', label: t('nav.home') },
                        { id: 'upload', label: t('nav.upload') },
                        { id: 'animation', label: t('nav.animations') },
                        { id: 'viewer', label: t('nav.viewer') },
                    ].map((item) => (_jsx("button", { onClick: () => onPageChange(item.id), className: `text-sm font-medium transition-colors ${currentPage === item.id
                            ? 'text-brand'
                            : 'text-dark-muted hover:text-white'}`, children: item.label }, item.id))) }), _jsx("select", { value: language, onChange: (e) => handleLanguageChange(e.target.value), className: "bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand/50", children: languages.map((lang) => (_jsx("option", { value: lang.code, children: lang.name }, lang.code))) })] }) }));
}
