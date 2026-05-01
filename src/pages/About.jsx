import PageHero from '../components/ui/PageHero';
import AboutSection from '../components/sections/About';
import Facilities from '../components/sections/Facilities';
import SubMarkets from '../components/sections/SubMarkets';
import { useLang } from '../context/LanguageContext';

export default function About() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="about"
        eyebrow={lang === 'mr' ? 'संस्थेबद्दल' : 'About the Committee'}
        title={lang === 'mr' ? 'कृषी उत्पन्न बाजार समिती, नांदगाव' : 'Agricultural Produce Market Committee, Nandgaon'}
        breadcrumb={[{ label: lang === 'mr' ? 'संस्थेबद्दल · About' : 'About', to: null }]}
      />
      <AboutSection />
      <Facilities />
      <SubMarkets />
    </>
  );
}
