import PageHero from '../components/ui/PageHero';
import SchemesSection from '../components/sections/Schemes';
import { useLang } from '../context/LanguageContext';

export default function Schemes() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="schemes"
        eyebrow={lang === 'mr' ? 'शासकीय योजना' : 'Government Schemes'}
        title={lang === 'mr' ? 'शेतकऱ्यांसाठी शासकीय योजना' : 'Government Schemes for Farmers'}
        breadcrumb={[{ label: lang === 'mr' ? 'योजना · Schemes' : 'Schemes', to: null }]}
      />
      <SchemesSection />
    </>
  );
}
