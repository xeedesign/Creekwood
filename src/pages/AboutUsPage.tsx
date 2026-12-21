import React from 'react';
import {
  VisionIcon,
  MissionIcon,
  IntegrityIcon,
  RespectIcon,
  InnovationIcon,
  CustomerCentricityIcon,
  CollaborationIcon,
} from '../components/CreekwoodAssets';

export const AboutUsPage: React.FC = () => {
  return (
    <main id="content" className="w-full bg-white">
      {/* Section 1 (Elementor id: 01912ab) — Top Min-Height Page Banner */}
      <section
        className="relative w-full min-[1025px]:min-h-[300px] flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/about-us-banner.jpg')`,
        }}
        aria-label="About Us Banner"
      >
        <img
          src="/assets/images/about-us-banner.jpg"
          alt="Modern pharmaceutical research facility interior"
          width={1376}
          height={768}
          className="block min-[1025px]:hidden w-full h-auto max-h-[260px] md:max-h-[320px] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[#236193]/25 pointer-events-none"
          aria-hidden="true"
        />
      </section>

      {/* Section 2 (Elementor id: 42b1b59) — About Us & Vision Split Section */}
      <section className="w-full bg-white py-[44px] md:py-[60px] min-[1025px]:py-[70px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <div className="grid grid-cols-1 md:grid-cols-2 min-[1025px]:flex min-[1025px]:flex-row items-center gap-[24px] min-[1025px]:gap-10">
            {/* Left Column (elementor-col-50, id: 8885e26, fadeInLeft) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInLeft">
              {/* Heading: About Us (id: ca17e60) */}
              <div className="mb-2.5">
                <h2 className="m-0 text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.06em] text-[#E77721]">
                  About Us
                </h2>
              </div>

              {/* Heading: Subheadline (id: 3f34140) */}
              <div className="mb-5 min-[1025px]:mb-4">
                <h2 className="m-0 text-[24px] sm:text-[28px] lg:text-[31px] font-bold leading-[1.3] text-[#236193]">
                  Creekwood  is an emerging transnational, privately owned,  pharmaceutical{' '}
                </h2>
              </div>

              {/* Mobile Image (id: b1fd3e2 — rendered second after headings on mobile < 768px) */}
              <div className="block md:hidden mb-5">
                <img
                  src="/assets/images/pharmaceutical-research-laboratory.jpg"
                  alt="Pharmaceutical laboratory research and development"
                  width={818}
                  height={728}
                  className="w-full max-w-none h-auto block rounded-[4px]"
                />
              </div>

              {/* Text Editor (id: 0b3631e — rendered third below image on mobile) */}
              <div className="mb-6 text-[15px] leading-[1.7] text-[#54595f]">
                <p className="m-0">
                  We are focused on developing, co-developing, in-licensing, manufacturing, marketing, distribution and selling of innovative pharmaceutical products Viz bioequivalent generics, Value added generics (VAG’s), 505(b)(2), Para IV patent challenges, Niche therapeutics and NDDS dosage forms. The company operates through its own development and manufacturing hub in India and Co-development/in-licensing partnerships across the globe.
                </p>
              </div>

              {/* Inner Section: Vision (id: 6a01bc6) */}
              <div className="pt-5 border-t border-[#e8eef4]">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 text-left">
                  {/* Vision Icon Column (id: 6dd922a, original 130x110) */}
                  <div className="shrink-0">
                    <VisionIcon className="w-[84px] sm:w-[100px] min-[1025px]:w-[115px] h-auto" />
                  </div>

                  {/* Vision Text Column (id: 0166140) */}
                  <div className="flex-1 pt-0.5 sm:pt-1">
                    <h2 className="m-0 mb-2 text-[22px] font-bold leading-[1.2] text-[#236193]">
                      Vision
                    </h2>
                    <p className="m-0 text-[16px] leading-[1.6] text-[#54595f] font-medium">
                      “To care for the well-being and happiness of the people.”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (elementor-col-50, id: 4ef9a39, tablet >= 768px & desktop >= 1025px, fadeInRight) */}
            <div className="hidden md:block w-full min-[1025px]:w-1/2 cw-animate-fadeInRight">
              <div className="flex justify-center">
                <img
                  src="/assets/images/pharmaceutical-research-laboratory.jpg"
                  alt="Pharmaceutical laboratory research and development"
                  width={818}
                  height={728}
                  className="w-full max-w-none min-[1025px]:max-w-[520px] h-auto block rounded-[4px] min-[1025px]:rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 (Elementor id: 9b130ad) — Mission Split Section */}
      <section className="w-full bg-[#f4f7fa] py-[44px] md:py-[60px] min-[1025px]:py-[56px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <div className="grid grid-cols-1 md:grid-cols-2 min-[1025px]:flex min-[1025px]:flex-row items-center gap-[24px] min-[1025px]:gap-10">
            {/* Left Column (elementor-col-50, id: 131853b, fadeInLeft) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInLeft">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 text-left">
                {/* Mission Icon Column (id: 17ee862, original 112x114) */}
                <div className="shrink-0">
                  <MissionIcon className="w-[80px] sm:w-[96px] min-[1025px]:w-[106px] h-auto" />
                </div>

                {/* Mission Text Column (id: 0564a3a) */}
                <div className="flex-1 pt-0.5 sm:pt-1">
                  <h2 className="m-0 mb-2.5 text-[22px] font-bold leading-[1.2] text-[#236193]">
                    Mission
                  </h2>
                  <p className="m-0 text-[15px] leading-[1.7] text-[#54595f]">
                    Creekwood Pharmaceuticals, LLC is engaged in development, co- development, in licensing, manufacturing, distribution,sales and marketing of innovative pharmaceutical products, designed to help patients with serious, acute or chronic conditions to better manage their disease resulting in overall well-being and happiness.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (elementor-col-50, id: efb2f4c) */}
            <div className="w-full min-[1025px]:w-1/2">
              <div className="flex justify-start min-[1025px]:justify-center">
                <img
                  src="/assets/images/pharmaceutical-manufacturing-facility.jpg"
                  alt="Automated pharmaceutical manufacturing and distribution line"
                  width={576}
                  height={197}
                  className="w-full max-w-none min-[1025px]:max-w-[540px] h-auto rounded-[4px] shadow-sm block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 (Elementor id: 0d0952c) — Values Section */}
      <section className="relative w-full bg-white py-[44px] md:py-[60px] min-[1025px]:py-[70px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          {/* Section Heading (id: 0e153fc) */}
          <div className="mb-2.5">
            <h2 className="m-0 text-[28px] sm:text-[32px] font-bold leading-[1.2] text-[#236193]">
              Values
            </h2>
          </div>

          {/* Section Intro (id: 5d85727) */}
          <div className="mb-6 md:mb-8 min-[1025px]:mb-10 text-[16px] text-[#54595f]">
            <p className="m-0">The five core values which guide our organization.</p>
          </div>

          {/* Inner Row 1 (id: 7cc2af1, 3 columns desktop, 2 columns tablet, 1 column mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 min-[1025px]:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8 min-[1025px]:mb-10">
            {/* Value 1: Integrity (delay 100ms) */}
            <div
              className="cw-animate-fadeInUp"
              style={{ animationDelay: '100ms' }}
            >
              <div className="flex flex-row sm:flex-col md:flex-row items-start text-left gap-4">
                <figure className="m-0 shrink-0">
                  <IntegrityIcon className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[74px] md:h-[74px]" />
                </figure>
                <div className="w-full min-w-0">
                  <h3 className="m-0 mb-1.5 md:mb-2 text-[19px] font-bold leading-[1.3] text-[#236193]">
                    Integrity
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-[#54595f]">
                    We work with uncompromising honesty and integrity in what we do and how we do.
                  </p>
                </div>
              </div>
            </div>

            {/* Value 2: Respect (delay 300ms) */}
            <div
              className="cw-animate-fadeInUp"
              style={{ animationDelay: '300ms' }}
            >
              <div className="flex flex-row sm:flex-col md:flex-row items-start text-left gap-4">
                <figure className="m-0 shrink-0">
                  <RespectIcon className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[74px] md:h-[74px]" />
                </figure>
                <div className="w-full min-w-0">
                  <h3 className="m-0 mb-1.5 md:mb-2 text-[19px] font-bold leading-[1.3] text-[#236193]">
                    Respect{' '}
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-[#54595f]">
                    We value people and the environment around us. We  treat people with dignity and respect. We are compassionate towards people &amp; the environment..
                  </p>
                </div>
              </div>
            </div>

            {/* Value 3: Innovation (delay 600ms) */}
            <div
              className="cw-animate-fadeInUp"
              style={{ animationDelay: '600ms' }}
            >
              <div className="flex flex-row sm:flex-col md:flex-row items-start text-left gap-4">
                <figure className="m-0 shrink-0">
                  <InnovationIcon className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[74px] md:h-[74px]" />
                </figure>
                <div className="w-full min-w-0">
                  <h3 className="m-0 mb-1.5 md:mb-2 text-[19px] font-bold leading-[1.3] text-[#236193]">
                    Innovation
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-[#54595f]">
                    Competitive advantage through innovation.{' '}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inner Row 2 (id: 5f4f6ce, 3 columns desktop with empty 3rd column, 2 columns tablet, 1 column mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 min-[1025px]:grid-cols-3 gap-6 md:gap-8">
            {/* Value 4: Customer Centricity (delay 900ms) */}
            <div
              className="cw-animate-fadeInUp"
              style={{ animationDelay: '900ms' }}
            >
              <div className="flex flex-row sm:flex-col md:flex-row items-start text-left gap-4">
                <figure className="m-0 shrink-0">
                  <CustomerCentricityIcon className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[74px] md:h-[74px]" />
                </figure>
                <div className="w-full min-w-0">
                  <h3 className="m-0 mb-1.5 md:mb-2 text-[19px] font-bold leading-[1.3] text-[#236193]">
                    Customer Centricity{' '}
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-[#54595f]">
                    Relentless focus on customers by servicing customer needs  and ensuring we are responsive to customer demands, thereby creating a dedicated customer base.
                  </p>
                </div>
              </div>
            </div>

            {/* Value 5: Collaboration (delay 1000ms) */}
            <div
              className="cw-animate-fadeInUp"
              style={{ animationDelay: '1000ms' }}
            >
              <div className="flex flex-row sm:flex-col md:flex-row items-start text-left gap-4">
                <figure className="m-0 shrink-0">
                  <CollaborationIcon className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[74px] md:h-[74px]" />
                </figure>
                <div className="w-full min-w-0">
                  <h3 className="m-0 mb-1.5 md:mb-2 text-[19px] font-bold leading-[1.3] text-[#236193]">
                    Collaboration
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-[#54595f]">
                    We  work with collaborative teamwork and encourage each other to achieve challenging goals.
                  </p>
                </div>
              </div>
            </div>

            {/* Empty 3rd Column (id: 1714b4e) */}
            <div className="hidden min-[1025px]:block" aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>
  );
};
