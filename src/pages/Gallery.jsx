import PageHero from '../components/ui/PageHero';
import GallerySection from '../components/sections/Gallery';
import { useLang } from '../context/LanguageContext';

export default function Gallery() {
  const { lang } = useLang();

  return (
    <>
      <PageHero
        pageKey="gallery"
        eyebrow={lang === 'mr' ? 'गॅलरी' : 'Gallery'}
        title={lang === 'mr' ? 'बाजार समितीच्या आठवणी' : 'Photo Gallery'}
        breadcrumb={[{ label: lang === 'mr' ? 'गॅलरी · Gallery' : 'Gallery', to: null }]}
      />
      <GallerySection />
    </>
  );
}
