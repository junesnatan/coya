import { BrandStorySection } from '../components/BrandStorySection';
import { HeroSection } from '../components/HeroSection';
import { ProductCollection } from '../components/ProductCollection';
import { RitualSection } from '../components/RitualSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProductCollection />
      <RitualSection />
      <BrandStorySection />
    </main>
  );
}
