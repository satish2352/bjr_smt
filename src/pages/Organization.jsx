import PageHero from '../components/ui/PageHero';
import Officials from '../components/sections/Officials';
import Board from '../components/sections/Board';
import Tenure from '../components/sections/Tenure';
import Staff from '../components/sections/Staff';
import { useLang } from '../context/LanguageContext';

export default function Organization() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="organization"
        eyebrow={lang === 'mr' ? 'संघटना' : 'Organization'}
        title={lang === 'mr' ? 'मार्गदर्शक नेतृत्व व कर्मचारी' : 'Leadership & Staff'}
        breadcrumb={[{ label: lang === 'mr' ? 'संघटना · Organization' : 'Organization', to: null }]}
      />
      <Officials />
      <Board />
      <Tenure />
      <Staff />
    </>
  );
}
