import React from 'react';
import type { ActivePage } from '../components/Header';
import { HomeProductsAccordion } from '../components/HomeProductsAccordion';

interface HomePageProps {
  onNavigate: (page: ActivePage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const handleLearnMore = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main id="content" className="w-full">
      {/* Section 1 (Elementor id: 397c3bd) — Desktop Hero Banner (hidden below 1025px) */}
      <section
        className="hidden min-[1025px]:flex relative w-full min-h-[640px] items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/pharmaceutical-scientist-in-laboratory.jpg')`,
        }}
      >
        {/* Subtle Elementor Background Overlay preserving left-column readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 elementor-container-boxed px-6 lg:px-[10px] py-[60px]">
          <div className="flex flex-wrap items-center">
            {/* Left Column (elementor-col-50, id: 5f58fe9) */}
            <div className="w-1/2 pr-6 lg:pr-10">
              <div className="cw-animate-fadeInLeft mb-[24px]">
                <h2 className="m-0 text-[32px] lg:text-[42px] font-bold leading-[1.25] text-[#236193]">
                  Innovative Pharmaceuticals for Well-being and Happiness{' '}
                </h2>
              </div>

              <div className="cw-animate-fadeInLeft">
                <a
                  href="/about-us/"
                  onClick={handleLearnMore}
                  className="inline-block bg-[#236193] hover:bg-[#E77721] text-white text-[15px] font-medium leading-none px-[28px] py-[14px] rounded-[4px] shadow-sm elementor-animation-float transition-colors duration-200"
                >
                  <span>Learn More</span>
                </a>
              </div>
            </div>

            {/* Right Column (elementor-col-50, id: 56c539f) */}
            <div className="w-1/2" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Tablet Hero Banner (768px–1024px portrait & landscape) */}
      <section
        className="hidden md:max-[1025px]:flex relative w-full min-h-[400px] aspect-[16/9] max-h-[500px] items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/pharmaceutical-scientist-in-laboratory.jpg')`,
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 elementor-container-boxed px-[32px] py-[48px]">
          <div className="w-[58%] min-[912px]:w-[54%] text-left">
            <div className="cw-animate-fadeInLeft mb-[22px] min-[912px]:mb-[24px]">
              <h2 className="m-0 text-[28px] min-[820px]:text-[31px] min-[912px]:text-[34px] min-[1024px]:text-[36px] font-bold leading-[1.25] text-[#236193]">
                Innovative Pharmaceuticals for Well-being and Happiness{' '}
              </h2>
            </div>

            <div className="cw-animate-fadeInLeft">
              <a
                href="/about-us/"
                onClick={handleLearnMore}
                className="inline-block bg-[#236193] hover:bg-[#E77721] text-white text-[15px] font-medium leading-none px-[28px] py-[14px] rounded-[4px] shadow-sm elementor-animation-float transition-colors duration-200"
              >
                <span>Learn More</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 (Elementor id: 5a9b63f) — Mobile Banner (< 768px) */}
      <section
        className="flex md:hidden relative w-full min-h-[280px] min-[375px]:min-h-[300px] sm:min-h-[340px] items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/home-mobile-hero-banner.jpg')`,
        }}
      >
        <div
          className="absolute inset-0 bg-white/60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 elementor-container-boxed px-[20px] py-[40px] flex flex-col items-start text-left">
          <h2 className="m-0 mb-[20px] max-w-[320px] sm:max-w-[460px] text-[24px] min-[375px]:text-[26px] sm:text-[32px] font-bold leading-[1.25] text-[#236193] cw-animate-fadeInLeft">
            Innovative Pharmaceuticals for Well-being and Happiness
          </h2>
          <a
            href="/about-us/"
            onClick={handleLearnMore}
            className="inline-block bg-[#236193] hover:bg-[#E77721] text-white text-[14px] min-[375px]:text-[15px] font-medium leading-none px-[24px] py-[13px] rounded-[4px] shadow-sm elementor-animation-float transition-colors duration-200"
          >
            <span>Learn More</span>
          </a>
        </div>
      </section>

      {/* Section 3 — Products Accordion Section & Detail Popups */}
      <HomeProductsAccordion />
    </main>
  );
};
