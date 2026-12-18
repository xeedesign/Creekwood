import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CreekwoodLogo } from './CreekwoodAssets';

export type ActivePage = 'home' | 'about' | 'operations' | 'products' | 'return-policy' | 'contact';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [policyOpenDesktop, setPolicyOpenDesktop] = useState(false);
  const [policyOpenMobile, setPolicyOpenMobile] = useState(false);
  const policyRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (policyRef.current && !policyRef.current.contains(e.target as Node)) {
        setPolicyOpenDesktop(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setPolicyOpenDesktop(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handlePageNav = (e: React.MouseEvent, page: ActivePage) => {
    e.preventDefault();
    onNavigate(page);
    setMobileMenuOpen(false);
    setPolicyOpenDesktop(false);
    setPolicyOpenMobile(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (isActive: boolean) =>
    `inline-flex items-center px-[16px] py-[13px] text-[15px] font-medium leading-[20px] transition-colors duration-200 ${
      isActive
        ? 'text-[#E77721]'
        : 'text-[#236193] hover:text-[#E77721]'
    }`;

  return (
    <header className="relative z-40 w-full bg-white border-b border-[#eef2f6]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-[#236193] focus:shadow-md"
      >
        Skip to content
      </a>

      {/* Elementor Header Template (id: 34, section: ea8f521) */}
      <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px] py-[12px] min-[1025px]:py-[14px]">
        <div className="flex items-center justify-between gap-4">
          {/* Left Column (elementor-col-33): Site Logo */}
          <div className="w-auto lg:w-1/3 flex items-center shrink-0">
            <a
              href="/"
              onClick={(e) => handlePageNav(e, 'home')}
              className="inline-block focus:outline-none"
              aria-label="Creekwood Pharmaceuticals LLC Home"
            >
              <CreekwoodLogo className="h-[34px] sm:h-[40px] lg:h-[44px] w-auto aspect-[436/80]" />
            </a>
          </div>

          {/* Right Column (elementor-col-66): Nav Menu */}
          <div className="flex-1 lg:w-2/3 flex items-center justify-end">
            {/* Desktop Horizontal Nav (visible >= 1024px matching reference) */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center justify-end"
            >
              <ul className="flex items-center list-none m-0 p-0">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handlePageNav(e, 'home')}
                    aria-current={activePage === 'home' ? 'page' : undefined}
                    className={navLinkClass(activePage === 'home')}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about-us/"
                    onClick={(e) => handlePageNav(e, 'about')}
                    aria-current={activePage === 'about' ? 'page' : undefined}
                    className={navLinkClass(activePage === 'about')}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/operations/"
                    onClick={(e) => handlePageNav(e, 'operations')}
                    aria-current={activePage === 'operations' ? 'page' : undefined}
                    className={navLinkClass(activePage === 'operations')}
                  >
                    Operations
                  </a>
                </li>
                <li>
                  <a
                    href="/products/"
                    onClick={(e) => handlePageNav(e, 'products')}
                    aria-current={activePage === 'products' ? 'page' : undefined}
                    className={navLinkClass(activePage === 'products')}
                  >
                    Products
                  </a>
                </li>
                <li
                  ref={policyRef}
                  className="relative"
                  onMouseEnter={() => setPolicyOpenDesktop(true)}
                  onMouseLeave={() => setPolicyOpenDesktop(false)}
                >
                  <a
                    href="#policy"
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyOpenDesktop((prev) => !prev);
                    }}
                    aria-expanded={policyOpenDesktop}
                    className={`${navLinkClass(activePage === 'return-policy')} gap-1.5`}
                  >
                    <span>Policy</span>
                    <svg
                      className="w-[10px] h-[10px] fill-current mt-[1px]"
                      viewBox="0 0 320 512"
                      aria-hidden="true"
                    >
                      <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" />
                    </svg>
                  </a>

                  {policyOpenDesktop && (
                    <ul className="absolute left-0 top-full min-w-[210px] bg-white shadow-lg border border-[#e5ebf1] list-none m-0 py-1 z-50">
                      <li>
                        <a
                          href="/return-goods-policy/"
                          onClick={(e) => handlePageNav(e, 'return-policy')}
                          className={`block px-5 py-3 text-[14px] font-medium hover:bg-[#f4f7fa] hover:text-[#E77721] transition-colors whitespace-nowrap ${
                            activePage === 'return-policy' ? 'text-[#E77721]' : 'text-[#236193]'
                          }`}
                        >
                          Return Goods Policy
                        </a>
                      </li>
                    </ul>
                  )}
                </li>
                <li>
                  <a
                    href="/contact-us/"
                    onClick={(e) => handlePageNav(e, 'contact')}
                    aria-current={activePage === 'contact' ? 'page' : undefined}
                    className={`${navLinkClass(activePage === 'contact')} pr-0`}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>

            {/* Tablet & Mobile Hamburger Toggle (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu Toggle"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-[3px] text-[#236193] bg-[#f4f7fa] hover:bg-[#e8eff6] focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stretched Mobile/Tablet Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto bg-white border-t border-b border-[#e5ebf1] shadow-md z-50"
        >
          <ul className="list-none m-0 p-0 divide-y divide-[#f1f4f8]">
            <li>
              <a
                href="/"
                onClick={(e) => handlePageNav(e, 'home')}
                className={`block px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium ${
                  activePage === 'home'
                    ? 'bg-[#236193] text-white'
                    : 'text-[#236193] hover:bg-[#f4f7fa]'
                }`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/about-us/"
                onClick={(e) => handlePageNav(e, 'about')}
                className={`block px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium ${
                  activePage === 'about'
                    ? 'bg-[#236193] text-white'
                    : 'text-[#236193] hover:bg-[#f4f7fa]'
                }`}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/operations/"
                onClick={(e) => handlePageNav(e, 'operations')}
                className={`block px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium ${
                  activePage === 'operations'
                    ? 'bg-[#236193] text-white'
                    : 'text-[#236193] hover:bg-[#f4f7fa]'
                }`}
              >
                Operations
              </a>
            </li>
            <li>
              <a
                href="/products/"
                onClick={(e) => handlePageNav(e, 'products')}
                className={`block px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium ${
                  activePage === 'products'
                    ? 'bg-[#236193] text-white'
                    : 'text-[#236193] hover:bg-[#f4f7fa]'
                }`}
              >
                Products
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setPolicyOpenMobile((prev) => !prev)}
                aria-expanded={policyOpenMobile}
                className="w-full flex items-center justify-between px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium text-[#236193] hover:bg-[#f4f7fa] text-left cursor-pointer"
              >
                <span>Policy</span>
                <svg
                  className={`w-[11px] h-[11px] fill-current transition-transform ${
                    policyOpenMobile ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 320 512"
                  aria-hidden="true"
                >
                  <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" />
                </svg>
              </button>
              {policyOpenMobile && (
                <ul className="list-none m-0 p-0 bg-[#f8fafc] border-t border-[#eef2f6]">
                  <li>
                    <a
                      href="/return-goods-policy/"
                      onClick={(e) => handlePageNav(e, 'return-policy')}
                      className={`block pl-[36px] pr-[20px] md:pl-[48px] md:pr-[32px] py-3 text-[14px] font-medium hover:text-[#E77721] ${
                        activePage === 'return-policy' ? 'text-[#E77721]' : 'text-[#236193]'
                      }`}
                    >
                      Return Goods Policy
                    </a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <a
                href="/contact-us/"
                onClick={(e) => handlePageNav(e, 'contact')}
                className={`block px-[20px] md:px-[32px] py-3.5 text-[15px] font-medium ${
                  activePage === 'contact'
                    ? 'bg-[#236193] text-white'
                    : 'text-[#236193] hover:bg-[#f4f7fa]'
                }`}
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
