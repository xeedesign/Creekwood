import React from 'react';

export const OperationsPage: React.FC = () => {
  return (
    <main id="content" className="w-full bg-white">
      {/* Section (Elementor id: 34dc8fa0) — Min-Height Boxed 50/50 Operations Layout */}
      <section className="w-full bg-white py-[44px] md:py-[60px] min-[1025px]:py-[85px] min-[1025px]:min-h-[540px] flex items-center">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <div className="grid grid-cols-1 md:grid-cols-2 min-[1025px]:flex min-[1025px]:flex-row items-center gap-[24px] min-[1025px]:gap-12">
            {/* Left Column (elementor-col-50, id: 29bf4642) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInLeft">
              {/* Heading: Operations (id: c3fe354) */}
              <div className="mb-2.5">
                <h2 className="m-0 text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.06em] text-[#E77721]">
                  Operations
                </h2>
              </div>

              {/* Subheadline (id: 5361736) */}
              <div className="mb-5">
                <h2 className="m-0 text-[25px] sm:text-[29px] lg:text-[32px] font-bold leading-[1.3] text-[#236193]">
                  Quality by design is followed in every aspect of our work.{' '}
                </h2>
              </div>

              {/* Body Copy (id: e1f2cb3) — exact 3 paragraphs from archived HTML */}
              <div className="space-y-4 text-[15px] leading-[1.7] text-[#54595f]">
                <p className="m-0">
                  Our customers and patients trust us to deliver highest quality standards and we are committed to live up to this expectation.
                </p>
                <p className="m-0">
                  We have a robust QMS system, with harmonized procedures and processes.All our products are manufactured in strict compliance with cGMP’s (current good manufacturing practices) and with strict adherence to the specifications approved by FDA.
                </p>
                <p className="m-0">
                  All supply partners of Creekwood undergo a formal and rigorous assessment, qualification and monitoring process. This includes initial and periodic audits of facilities and quality management systems performed by our QA team.
                </p>
              </div>
            </div>

            {/* Right Column (elementor-col-50, id: 324146f3) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInRight">
              <div className="flex justify-start min-[1025px]:justify-center">
                <img
                  src="/assets/images/pharmaceutical-manufacturing-team.jpg"
                  alt="Pharmaceutical production team working in a manufacturing facility"
                  width={652}
                  height={519}
                  className="w-full max-w-none min-[1025px]:max-w-[560px] h-auto block rounded-[4px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
