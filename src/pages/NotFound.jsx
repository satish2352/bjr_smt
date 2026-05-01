import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function NotFound() {
  const { lang } = useLang();

  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20">
      <div className="container-x px-5 sm:px-8 text-center max-w-xl mx-auto">
        {/* 404 number */}
        <p className="font-mono text-8xl sm:text-9xl font-bold text-ink-200 select-none">404</p>

        <h1 className={`text-2xl sm:text-3xl text-ink-900 font-bold mt-2 ${lang === 'mr' ? 'font-marathi' : ''}`}>
          {lang === 'mr' ? 'पृष्ठ आढळले नाही' : 'Page Not Found'}
        </h1>
        {lang === 'mr' && (
          <p className="mt-1 text-lg text-ink-500">Page not found</p>
        )}

        <p className="mt-5 text-sm text-ink-500 max-w-sm mx-auto">
          {lang === 'mr'
            ? 'The page you are looking for might have been moved or does not exist. Let us take you back home.'
            : 'The page you are looking for might have been moved or does not exist. Let us take you back home.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-forest-800 hover:bg-forest-700 text-white px-6 py-3 text-sm font-semibold rounded transition"
          >
            <Home className="h-4 w-4" />
            <span className={lang === 'mr' ? 'font-marathi' : ''}>
              {lang === 'mr' ? 'होमपेज' : 'Back to Home'}
            </span>
            {lang === 'mr' && <span className="text-xs opacity-70">· Back to home</span>}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 border border-ink-300 text-ink-700 px-6 py-3 text-sm font-semibold rounded hover:bg-ink-50 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>
      </div>
    </section>
  );
}
