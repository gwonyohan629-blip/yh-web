import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './utils/i18n';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import UploadPage from './pages/UploadPage';
import AnimationPage from './pages/AnimationPage';
import ViewerPage from './pages/ViewerPage';
import './styles/globals.css';
export default function App() {
    const [currentPage, setCurrentPage] = useState('home');
    useEffect(() => {
        // Initialize i18n
        const savedLang = localStorage.getItem('yh_language') || 'en';
        i18n.changeLanguage(savedLang);
    }, []);
    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return _jsx(HomePage, {});
            case 'upload':
                return _jsx(UploadPage, {});
            case 'animation':
                return _jsx(AnimationPage, {});
            case 'viewer':
                return _jsx(ViewerPage, {});
            default:
                return _jsx(HomePage, {});
        }
    };
    return (_jsx(I18nextProvider, { i18n: i18n, children: _jsxs("div", { className: "min-h-screen bg-dark-bg", children: [_jsx(Navigation, { currentPage: currentPage, onPageChange: setCurrentPage }), renderPage()] }) }));
}
