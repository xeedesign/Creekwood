/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header, type ActivePage } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { OperationsPage } from './pages/OperationsPage';
import { ProductsPage } from './pages/ProductsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { ReturnGoodsPolicyPage } from './pages/ReturnGoodsPolicyPage';

function getPageFromPath(pathname: string): ActivePage {
  const lower = pathname.toLowerCase();
  if (lower.includes('about-us')) return 'about';
  if (lower.includes('operations')) return 'operations';
  if (lower.includes('products')) return 'products';
  if (lower.includes('return-goods-policy')) return 'return-policy';
  if (lower.includes('contact-us')) return 'contact';
  return 'home';
}

const PAGE_TITLES: Record<ActivePage, string> = {
  home: 'Creekwood Pharmaceuticals LLC \u2013 Innovative Pharmaceuticals for Well-being and Happiness',
  about: 'About Us \u2013 Creekwood Pharmaceuticals LLC',
  operations: 'Operations \u2013 Creekwood Pharmaceuticals LLC',
  products: 'Products \u2013 Creekwood Pharmaceuticals LLC',
  'return-policy': 'Return Goods Policy \u2013 Creekwood Pharmaceuticals LLC',
  contact: 'Contact Us \u2013 Creekwood Pharmaceuticals LLC',
};

const PAGE_PATHS: Record<ActivePage, string> = {
  home: '/',
  about: '/about-us/',
  operations: '/operations/',
  products: '/products/',
  'return-policy': '/return-goods-policy/',
  contact: '/contact-us/',
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    getPageFromPath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (page: ActivePage) => {
    const targetPath = PAGE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header activePage={activePage} onNavigate={handleNavigate} />
      <div className="flex-1 flex flex-col">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutUsPage />}
        {activePage === 'operations' && <OperationsPage />}
        {activePage === 'products' && <ProductsPage />}
        {activePage === 'return-policy' && <ReturnGoodsPolicyPage />}
        {activePage === 'contact' && <ContactUsPage />}
      </div>
      <Footer />
    </div>
  );
}
