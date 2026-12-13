
import React from 'react';
import { PRODUCTS, PRODUCTS_HE } from '../constants';
import type { Language } from '../types';

interface CollectionGridProps {
  language: Language;
}

const CollectionGrid: React.FC<CollectionGridProps> = ({ language }) => {
  const isHebrew = language === 'he';
  const products = isHebrew ? PRODUCTS_HE : PRODUCTS;

  return (
    <section id="collections" className="py-14 md:py-24 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-3 md:gap-4 px-6 md:px-0">
          <div>
            <span className="text-sm tracking-wide text-gray-500 mb-2 block">
              {isHebrew ? 'סדרת קוטור' : 'Couture Series'}
            </span>
            <h2 className="text-4xl md:text-5xl serif">
              {isHebrew ? 'המינימליזם החדש' : 'The New Minimal'}
            </h2>
          </div>
          <p className="max-w-md text-base text-gray-600 leading-relaxed">
            {isHebrew
              ? 'שמלות כלה, שמלות ערב ומטפחות כלה – כל פריט נתפר בסטודיו שלנו בתל אביב בקפדנות אובססיבית לפרטים.'
              : 'Bridal gowns, evening wear and bridal headscarves – each piece is crafted in our Tel Aviv studio with obsessive attention to detail.'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3 md:gap-x-8 gap-y-8 md:gap-y-16 px-4 md:px-0">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="overflow-hidden aspect-[3/4] mb-3 md:mb-6">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 mb-2">
                <h3 className="text-base md:text-xl serif leading-snug">{product.name}</h3>
                <span className="text-sm text-gray-600">{product.price}</span>
              </div>
              <p className="text-sm tracking-wider text-gray-500 mb-3">{product.category}</p>
              <p className="hidden md:block text-[15px] text-gray-600 leading-relaxed line-clamp-2">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionGrid;
