import PageHero from '../components/ui/PageHero';
import ContactSection from '../components/sections/Contact';
import { useLang } from '../context/LanguageContext';

export default function Contact() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="contact"
        eyebrow={lang === 'mr' ? 'संपर्क' : 'Contact Us'}
        title={lang === 'mr' ? 'आम्हाला संपर्क साधा' : 'Get in Touch with Us'}
        breadcrumb={[{ label: lang === 'mr' ? 'संपर्क · Contact' : 'Contact', to: null }]}
      />
      <ContactSection />
    </>
  );
}
