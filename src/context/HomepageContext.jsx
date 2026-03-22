import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const HomepageContext = createContext();

export const HomepageProvider = ({ children }) => {
  const [banners, setBanners] = useState(() => database.banners || []);
  const [sections, setSections] = useState(() => database.homepageSections || []);

  const toggleBannerStatus = useCallback((id) => {
    setBanners(prev => prev.map(b => {
      if (b.id === id) {
        const newStatus = b.status === 'active' ? 'inactive' : 'active';
        const dbIdx = (database.banners || []).findIndex(b2 => b2.id === id);
        if (dbIdx !== -1) database.banners[dbIdx].status = newStatus;
        return { ...b, status: newStatus };
      }
      return b;
    }));
  }, []);

  const updateSection = useCallback((id, updates) => {
    setSections(prev => prev.map(s => {
      if (s.id === id) {
        const updated = { ...s, ...updates };
        const dbIdx = (database.homepageSections || []).findIndex(s2 => s2.id === id);
        if (dbIdx !== -1) database.homepageSections[dbIdx] = updated;
        return updated;
      }
      return s;
    }));
  }, []);

  const toggleSectionStatus = useCallback((id) => {
    setSections(prev => prev.map(s => {
      if (s.id === id) {
        const newStatus = s.status === 'active' ? 'inactive' : 'active';
        const dbIdx = (database.homepageSections || []).findIndex(s2 => s2.id === id);
        if (dbIdx !== -1) database.homepageSections[dbIdx].status = newStatus;
        return { ...s, status: newStatus };
      }
      return s;
    }));
  }, []);

  return (
    <HomepageContext.Provider value={{
      banners,
      sections,
      toggleBannerStatus,
      updateSection,
      toggleSectionStatus
    }}>
      {children}
    </HomepageContext.Provider>
  );
};

export const useHomepage = () => {
  const context = useContext(HomepageContext);
  if (!context) {
    throw new Error('useHomepage must be used within HomepageProvider');
  }
  return context;
};
