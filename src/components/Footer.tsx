import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#1b3d5c] text-white">
      {/* Elementor Footer Template (id: 166, section: 2b285f8) */}
      <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px] py-[20px] min-[1025px]:py-[18px]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 md:gap-4">
          {/* Left Column (elementor-col-50) */}
          <div className="w-full md:w-1/2">
            <h2 className="m-0 text-[14px] font-normal leading-[1.5] text-white/95">
              Copyrights @ Creekwood Pharmaceuticals LLC
            </h2>
          </div>

          {/* Right Column (elementor-col-50, right aligned desktop, left aligned mobile) */}
          <div className="w-full md:w-1/2 flex justify-start md:justify-end">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 list-none m-0 p-0 text-[14px] font-normal text-white/95">
              <li className="inline-flex items-center">
                <span>Privacy Policy</span>
              </li>
              <li className="inline-flex items-center">
                <span>Terms &amp; Conditions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
