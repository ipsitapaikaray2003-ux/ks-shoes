import React, { useState } from 'react';
import Hero from '../components/Hero';
import HomeAboutSection from '../components/HomeAboutSection';
import ScrollVideoAnimation from '../components/ScrollVideoAnimation';
import WhyKSSection from '../components/WhyKSSection';
import CollectionsSection from '../components/CollectionsSection';
import HomeProductionCapacity from '../components/HomeProductionCapacity';
import HomeBrandsSection from '../components/HomeBrandsSection';
import ProcessTimelineSection from '../components/ProcessTimelineSection';
import HomeContactSection from '../components/HomeContactSection';

export default function HomePage({ onOpenModal, onShowToast }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [brandConfig, setBrandConfig] = useState({
    name: 'YOUR BRAND',
    color: '#F5D882',
    logoUrl: null,
    finish: 'woven-patch',
    badgeShape: 'tag'
  });

  return (
    <div style={{ background: '#F8F7F5', color: '#111', minHeight: '100vh' }}>
      <Hero />
      <HomeAboutSection
        brandConfig={brandConfig}
        onBrandConfigChange={setBrandConfig}
        onShowToast={onShowToast}
      />
      <ScrollVideoAnimation />
      <WhyKSSection />
      
      {/* Product Catalog Embedded in Homepage */}
      <CollectionsSection 
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onOpenModal={onOpenModal}
        onSelectProductForRfq={(product) => onShowToast(`Selected ${product.name} for RFQ`)}
        brandConfig={brandConfig}
      />

      <ProcessTimelineSection />
      <HomeProductionCapacity />
      <HomeBrandsSection />
      <HomeContactSection onShowToast={onShowToast} />
    </div>
  );
}
