import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Only scroll to top when navigating to a new path (not hash changes)
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
