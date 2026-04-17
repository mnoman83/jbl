import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
    interface Window {
      dataLayer: any[];
    }
  }

const GTMPageViewTracker = () => {
  const location = useLocation();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'pageview',
      path: location.pathname + location.search,
    });
  }, [location]);

  return null; 
};

export default GTMPageViewTracker;
