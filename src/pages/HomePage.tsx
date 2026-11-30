import { BrandStorySection } from '../components/BrandStorySection';
import { FormulationsSection } from '../components/FormulationsSection';
import { HeroSection } from '../components/HeroSection';
import { ProductCollection } from '../components/ProductCollection';
import { RitualSection } from '../components/RitualSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProductCollection />
      <FormulationsSection />
      <RitualSection />
      <BrandStorySection />
    </main>
  );
}
