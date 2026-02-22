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
        return <HomePage />;
      case 'upload':
        return <UploadPage />;
      case 'animation':
        return <AnimationPage />;
      case 'viewer':
        return <ViewerPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <I18nextProvider i18n={i18n}>
      <div className="min-h-screen bg-dark-bg">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        {renderPage()}
      </div>
    </I18nextProvider>
  );
}
