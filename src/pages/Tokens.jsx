import PageHero from '../components/ui/PageHero';
import TokensSection from '../components/sections/Tokens';
import { useLang } from '../context/LanguageContext';

export default function Tokens() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="tokens"
        eyebrow={lang === 'mr' ? 'लिलाव टोकन' : 'Auction Tokens'}
        title={lang === 'mr' ? 'ऑनलाइन टोकन व सेवा' : 'Online Token Service'}
        breadcrumb={[{ label: lang === 'mr' ? 'लिलाव टोकन · Tokens' : 'Tokens', to: null }]}
      />
      <TokensSection />
    </>
  );
}
