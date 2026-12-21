import React, { useEffect, useMemo, useState } from 'react';
import { FileText, Minus, Plus, X } from 'lucide-react';
import { CREEKWOOD_PRODUCTS, type CreekwoodProduct } from '../data/products';

const SPEC_ROWS: Array<keyof CreekwoodProduct['specs']> = [
  'NDC',
  'GTIN',
  'Strength',
  'Description of Pill',
  'OTC/Rx',
  'Dosage Form',
  'TE Code',
  'Brand Reference',
  'Pack Size',
  'Therapeutic Class',
];

interface ProductGroup {
  family: string;
  items: CreekwoodProduct[];
}

export const ProductsPage: React.FC = () => {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});
  const [activeProduct, setActiveProduct] = useState<CreekwoodProduct | null>(null);

  const productGroups = useMemo<ProductGroup[]>(() => {
    const order: string[] = [];
    const grouped = new Map<string, CreekwoodProduct[]>();

    for (const product of CREEKWOOD_PRODUCTS) {
      if (!grouped.has(product.family)) {
        order.push(product.family);
        grouped.set(product.family, []);
      }
      grouped.get(product.family)!.push(product);
    }

    return order.map((family) => ({
      family,
      items: grouped.get(family)!,
    }));
  }, []);

  useEffect(() => {
    if (!activeProduct) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct]);

  const toggleCategory = (family: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [family]: !prev[family],
    }));
  };

  return (
    <main id="content" className="w-full bg-white">
      {/* Top Min-Height Page Banner (matching About Us, Operations & Contact Us Elementor banners) */}
      <section
        className="relative w-full min-[1025px]:min-h-[300px] flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/about-us-banner.jpg')`,
        }}
        aria-label="Products Banner"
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

      {/* Products Heading & Accordion Table Catalog */}
      <section
        aria-labelledby="products-page-heading"
        className="w-full bg-white py-[44px] md:py-[60px] min-[1025px]:py-[60px]"
      >
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          <div className="mb-[24px] md:mb-[32px]">
            <h1
              id="products-page-heading"
              className="m-0 text-[28px] sm:text-[32px] font-bold leading-[1.3] text-[#236193]"
            >
              Products
            </h1>
            <div className="mt-[10px] h-[3px] w-[60px] bg-[#E77721]" aria-hidden="true" />
          </div>

          {/* Horizontal Accordion Rows for Main Product Categories */}
          <div className="border-t border-[#d5dee6]">
            {productGroups.map((group) => {
              const isExpanded = Boolean(openCategories[group.family]);
              const slug = group.family.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              const headerId = `products-accordion-header-${slug}`;
              const panelId = `products-accordion-panel-${slug}`;

              return (
                <div key={group.family} className="border-b border-[#d5dee6]">
                  <h2 className="m-0">
                    <button
                      id={headerId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => toggleCategory(group.family)}
                      className={`w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-[16px] sm:py-[18px] text-left transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236193] ${
                        isExpanded
                          ? 'bg-[#f4f7fa] text-[#1F669E]'
                          : 'bg-white hover:bg-[#f8fafc] text-[#236193]'
                      }`}
                    >
                      <span className="text-[16px] sm:text-[18px] font-semibold leading-[1.4]">
                        {group.family}
                      </span>
                      <span
                        className="shrink-0 inline-flex items-center justify-center w-6 h-6 text-[#236193]"
                        aria-hidden="true"
                      >
                        {isExpanded ? (
                          <Minus className="w-[18px] h-[18px] stroke-[2.25]" />
                        ) : (
                          <Plus className="w-[18px] h-[18px] stroke-[2.25]" />
                        )}
                      </span>
                    </button>
                  </h2>

                  {isExpanded && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      className="bg-white px-4 sm:px-5 py-4 sm:py-5 border-t border-[#e7edf3]"
                    >
                      {/* Mobile Product Cards (< 768px) — fully readable without horizontal scroll */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
                        {group.items.map((product) => (
                          <div
                            key={product.id}
                            className="border border-[#dce4ec] rounded-[3px] bg-white p-4 shadow-2xs flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#eef2f6]">
                                <h3 className="m-0 text-[15px] font-bold leading-[1.35] text-[#1F669E]">
                                  {product.title}
                                </h3>
                              </div>
                              <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-2 text-[13px] mb-3">
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    Strength
                                  </dt>
                                  <dd className="m-0 text-[#333333] font-medium">
                                    {product.specs.Strength}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    Pack Size
                                  </dt>
                                  <dd className="m-0 text-[#333333] font-medium">
                                    {product.specs['Pack Size']}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    NDC
                                  </dt>
                                  <dd className="m-0 text-[#333333] font-medium break-words">
                                    {product.specs.NDC}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    GTIN
                                  </dt>
                                  <dd className="m-0 text-[#333333] font-medium break-all">
                                    {product.specs.GTIN}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    TE Code
                                  </dt>
                                  <dd className="m-0 text-[#333333]">
                                    {product.specs['TE Code']}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-semibold text-[#54595f] text-[11.5px] uppercase tracking-wide">
                                    Brand Reference
                                  </dt>
                                  <dd className="m-0 text-[#333333] break-words">
                                    {product.specs['Brand Reference']}
                                  </dd>
                                </div>
                              </dl>
                            </div>
                            <div className="pt-2 border-t border-[#eef2f6]">
                              <button
                                type="button"
                                onClick={() => setActiveProduct(product)}
                                className="w-full py-2 px-3 rounded-[3px] bg-[#236193] hover:bg-[#E77721] text-white text-[13.5px] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236193]"
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tablet & Desktop Table (>= 768px) */}
                      <div className="hidden md:block w-full overflow-x-auto">
                        <table className="w-full min-w-[656px] min-[1025px]:min-w-[760px] border-collapse border border-[#dce4ec] text-[11.5px] min-[912px]:text-[13px] min-[1025px]:text-[14px]">
                          <thead>
                            <tr className="bg-[#236193] text-white text-left">
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d]">
                                Product Name
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] whitespace-nowrap">
                                Strength
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] min-[1025px]:whitespace-nowrap">
                                Pack Size
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] whitespace-nowrap">
                                NDC
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] whitespace-nowrap">
                                GTIN
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] min-[1025px]:whitespace-nowrap">
                                TE Code
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d]">
                                Brand Reference
                              </th>
                              <th className="py-[10px] min-[1025px]:py-[11px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] font-semibold border border-[#1d527d] text-center whitespace-nowrap">
                                Details
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {group.items.map((product) => (
                              <tr
                                key={product.id}
                                className="odd:bg-white even:bg-[#f8fafc] hover:bg-[#f1f6fa] transition-colors"
                              >
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] font-medium text-[#333333]">
                                  {product.title}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#54595f] whitespace-nowrap">
                                  {product.specs.Strength}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#54595f] whitespace-nowrap">
                                  {product.specs['Pack Size']}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#333333] whitespace-nowrap">
                                  {product.specs.NDC}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#333333] whitespace-nowrap">
                                  {product.specs.GTIN}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#54595f] whitespace-nowrap">
                                  {product.specs['TE Code']}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-[#54595f]">
                                  {product.specs['Brand Reference']}
                                </td>
                                <td className="py-[9px] min-[1025px]:py-[10px] px-[5px] min-[912px]:px-[9px] min-[1025px]:px-[12px] border border-[#dce4ec] text-center whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => setActiveProduct(product)}
                                    className="bg-transparent border-0 p-0 text-[11.5px] min-[912px]:text-[13px] min-[1025px]:text-[14px] font-semibold text-[#1F669E] hover:text-[#E77721] underline cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236193]"
                                  >
                                    View Details
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Elementor Product Detail Popup (matching Home page Products popup) */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-2.5 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="products-page-popup-title"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="cw-animate-zoomIn relative w-full max-w-[920px] bg-white rounded-[2px] shadow-2xl my-auto max-h-[92dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close (X) button */}
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product popup"
              className="absolute top-3 right-3 z-10 p-1.5 text-[#54595f] hover:text-[#1F669E] hover:bg-[#f4f7fa] rounded-[2px] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-4 sm:p-7">
              {/* Popup Section 1 (89ae1ff): Title */}
              <div className="pb-3.5 sm:pb-4 mb-4 sm:mb-5 border-b border-[#e5ebf1] pr-8">
                <h2
                  id="products-page-popup-title"
                  className="m-0 text-[18px] sm:text-[24px] font-bold leading-[1.3] text-[#1F669E]"
                >
                  {activeProduct.title}
                </h2>
              </div>

              {/* Popup Section 2 (2df25c8): Left col-50 (e62f238) + Right col-50 (125ebb1) */}
              <div className="flex flex-col md:flex-row gap-5 sm:gap-6 items-start">
                {/* Left Column: Product Image + Find more details on HDA */}
                <div className="w-full md:w-[42%] bg-[#f8fafc] border border-[#e5ebf1] p-4 sm:p-5 flex flex-col items-center text-center">
                  <div className="w-full flex items-center justify-center mb-4">
                    {activeProduct.localImageUrl ? (
                      <img
                        src={activeProduct.localImageUrl}
                        alt={activeProduct.title}
                        width={activeProduct.width}
                        height={activeProduct.height}
                        referrerPolicy="no-referrer"
                        className="max-h-[200px] sm:max-h-[250px] md:max-h-[280px] max-w-full w-auto h-auto object-contain transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div
                        className="max-w-full border border-[#d6e0ea] bg-white px-4 py-6 flex flex-col items-center justify-center text-center"
                        style={{
                          aspectRatio: `${activeProduct.width} / ${activeProduct.height}`,
                          height: activeProduct.height >= activeProduct.width ? '230px' : 'auto',
                          width: activeProduct.width > activeProduct.height ? '100%' : 'auto',
                        }}
                      >
                        <span className="text-[16px] font-bold text-[#1F669E] mb-1">
                          {activeProduct.specs.Strength}
                        </span>
                        <span className="text-[13px] text-[#54595f] mb-2">
                          {activeProduct.specs['Dosage Form']} &middot; Pack of{' '}
                          {activeProduct.specs['Pack Size']}
                        </span>
                        <span className="text-[11.5px] text-[#7a8694] leading-snug">
                          {activeProduct.originalImageName}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Elementor inline icon list (bd05548): "Find more details on HDA" */}
                  <ul className="list-none m-0 p-0 flex flex-wrap items-center justify-center gap-1.5 text-[14.5px] text-[#333333]">
                    <li>
                      <span>Find more details on</span>
                    </li>
                    <li>
                      <a
                        href={activeProduct.localHdaUrl ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1F669E] hover:text-[#E77721] underline"
                      >
                        <FileText className="w-4 h-4" />
                        <span>HDA</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Right Column: htmega-table-style-1 htb-table */}
                <div className="w-full md:w-[58%] overflow-x-auto">
                  <table className="w-full border-collapse border border-[#dce4ec] text-[13px] sm:text-[14px]">
                    <tbody>
                      {SPEC_ROWS.map((key) => (
                        <tr
                          key={key}
                          className="border-b border-[#dce4ec] odd:bg-[#f8fafc] even:bg-white"
                        >
                          <td className="py-[8px] sm:py-[10px] px-2.5 sm:px-[14px] font-bold text-[#1F669E] border-r border-[#dce4ec] w-[40%] sm:w-[38%] align-top">
                            {key}
                          </td>
                          <td className="py-[8px] sm:py-[10px] px-2.5 sm:px-[14px] text-[#333333] align-top break-words [overflow-wrap:anywhere]">
                            {activeProduct.specs[key]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
