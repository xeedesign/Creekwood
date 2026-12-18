import React from 'react';
import { FileText, Mail } from 'lucide-react';

export const ReturnGoodsPolicyPage: React.FC = () => {
  return (
    <main id="content" className="w-full bg-white">
      <section className="w-full bg-[#f4f7fa] border-b border-[#e5ebf1] py-[32px] md:py-[44px] min-[1025px]:py-[48px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <h2 className="m-0 mb-2 text-[18px] sm:text-[20px] min-[1025px]:text-[22px] font-bold uppercase tracking-[0.06em] text-[#E77721]">
            Policy
          </h2>
          <h1 className="m-0 text-[24px] sm:text-[30px] min-[1025px]:text-[34px] font-bold leading-[1.25] text-[#236193]">
            Return Goods Policy
          </h1>
        </div>
      </section>

      <section className="w-full py-[44px] md:py-[60px] min-[1025px]:py-[65px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <div className="max-w-[820px] bg-white border border-[#e2e8f0] rounded-[4px] p-5 sm:p-7 md:p-8 space-y-5">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="shrink-0 w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full bg-[#edf4fa] flex items-center justify-center text-[#236193]">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="m-0 mb-2 text-[19px] sm:text-[20px] font-bold leading-[1.3] text-[#236193]">
                  Return Goods Policy Document Reference
                </h2>
                <p className="m-0 text-[15px] leading-[1.65] text-[#54595f]">
                  For Creekwood Pharmaceuticals return authorization procedures, debit memos, and{' '}
                  <strong>Return Goods Policy</strong> documentation, please contact our designated processor listed below.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e8eef4]">
              <h3 className="m-0 mb-3 text-[17px] font-bold text-[#236193]">
                Return Authorization &amp; Routing Contacts
              </h3>
              <ul className="m-0 pl-4 sm:pl-5 space-y-2.5 text-[15px] text-[#54595f]">
                <li>
                  <strong className="text-[#333333]">Designated Processor:</strong> R&amp;S Solutions LLC (Jackson, TN)
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#E77721] inline shrink-0" aria-hidden="true" />
                  <strong className="text-[#333333]">Debit Memos &amp; Return Authorization Requests:</strong>{' '}
                  <a
                    href="mailto:wmckee@rssolutions.com"
                    className="text-[#236193] hover:text-[#E77721] underline break-all sm:break-normal"
                  >
                    wmckee@rssolutions.com
                  </a>{' '}
                  and{' '}
                  <a
                    href="mailto:returns@creekwoodpharma.com"
                    className="text-[#236193] hover:text-[#E77721] underline break-all sm:break-normal"
                  >
                    returns@creekwoodpharma.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
