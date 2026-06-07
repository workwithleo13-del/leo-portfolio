import React from 'react';
import { FadeIn } from '../components/FadeIn';

interface ServiceItem {
  num: string;
  name: string;
  description: string;
}

const servicesData: ServiceItem[] = [
  {
    num: "01",
    name: "Shopify Theme Development",
    description: "Building pixel-perfect custom Shopify themes from scratch using Liquid and Shopify 2.0 — fully responsive, fast, and tailored to your brand."
  },
  {
    num: "02",
    name: "Theme Customization",
    description: "Extending and customizing existing Shopify themes — new sections, layout overhauls, UX improvements — without breaking what already works."
  },
  {
    num: "03",
    name: "Shopify Plus Builds",
    description: "Enterprise-level Shopify stores with checkout extensibility, B2B features, Shopify Flow automation, and advanced app integrations."
  },
  {
    num: "04",
    name: "Speed & CRO Optimization",
    description: "Auditing and optimizing Core Web Vitals, reducing load times, and restructuring product pages to lift conversion rates and reduce cart abandonment."
  },
  {
    num: "05",
    name: "App Integration & Migration",
    description: "Seamlessly integrating Klaviyo, ReCharge, Yotpo and more — or migrating your store from WooCommerce, Magento, or BigCommerce to Shopify."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20 select-none overflow-hidden"
    >
      <div className="max-w-5xl mx-auto w-full">
        
        {/* HEADING */}
        <div className="mb-16 sm:mb-20 md:mb-28 text-center overflow-hidden">
          <FadeIn delay={0} y={40}>
            <h2 
              className="font-black uppercase text-[#0C0C0C] leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Services
            </h2>
          </FadeIn>
        </div>

        {/* SERVICES VERTICAL LIST */}
        <div className="flex flex-col">
          {servicesData.map((service, i) => (
            <FadeIn 
              key={service.num} 
              delay={i * 0.1} 
              y={30} 
              className="border-b border-[rgba(12,12,12,0.15)] last:border-b-0"
            >
              <div className="flex flex-row items-center py-8 sm:py-10 md:py-12 gap-6 sm:gap-10 md:gap-14">
                
                {/* Number on Left */}
                <span 
                  className="font-black text-[#0C0C0C] leading-none select-none tracking-tighter w-[80px] sm:w-[120px] md:w-[160px] shrink-0" 
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.num}
                </span>

                {/* Name & Description Stacked on Right */}
                <div className="flex flex-col gap-2 md:gap-3 flex-grow text-left">
                  <h3 
                    className="font-medium uppercase text-[#0C0C0C] leading-snug"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p 
                    className="font-light leading-relaxed text-[#0C0C0C] opacity-65 max-w-2xl"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};
