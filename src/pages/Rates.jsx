import PageHero from '../components/ui/PageHero';
import MarketRates from '../components/sections/MarketRates';
import Notices from '../components/sections/Notices';
import { useLang } from '../context/LanguageContext';

export default function Rates() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="rates"
        eyebrow={lang === 'mr' ? 'आजचे बाजार दर' : 'Live Market Rates'}
        title={lang === 'mr' ? 'आजचे बाजार दर' : 'Today\'s Market Rates'}
        breadcrumb={[{ label: lang === 'mr' ? 'दर · Live Rates' : 'Live Rates', to: null }]}
      />
      <MarketRates />
      <Notices />
    </>
  );
}
