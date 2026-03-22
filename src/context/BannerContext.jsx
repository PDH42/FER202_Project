import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const BannerContext = createContext();

export const BannerProvider = ({ children }) => {
  const [banners, setBanners] = useState(() => database.banners || []);

  const getAllBanners = useCallback(() => {
    return banners;
  }, [banners]);

  const getBannerById = useCallback((id) => {
    return banners.find(b => b.id === id);
  }, [banners]);

  const getActiveBanners = useCallback(() => {
    return banners.filter(b => b.status === 'active');
  }, [banners]);

  const getBannersByPosition = useCallback((position) => {
    return banners.filter(b => b.position === position && b.status === 'active')
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }, [banners]);

  const createBanner = useCallback((bannerData) => {
    const newId = Math.max(...banners.map(b => b.id), 0) + 1;
    const newBanner = {
      id: newId,
      title: bannerData.title,
      subtitle: bannerData.subtitle || '',
      imageUrl: bannerData.imageUrl,
      link: bannerData.link || '',
      position: bannerData.position || 'homepage_hero',
      status: bannerData.status || 'active',
      sortOrder: bannerData.sortOrder || banners.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setBanners(prev => [...prev, newBanner]);
    database.banners.push(newBanner);
    return newBanner;
  }, [banners]);

  const updateBanner = useCallback((id, updates) => {
    setBanners(prev => prev.map(b =>
      b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
    ));
    const index = database.banners.findIndex(b => b.id === id);
    if (index !== -1) {
      database.banners[index] = { ...database.banners[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }, []);

  const deleteBanner = useCallback((id) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    const index = database.banners.findIndex(b => b.id === id);
    if (index !== -1) {
      database.banners.splice(index, 1);
    }
  }, []);

  const toggleBannerStatus = useCallback((id) => {
    const banner = banners.find(b => b.id === id);
    if (!banner) return;
    const newStatus = banner.status === 'active' ? 'inactive' : 'active';
    updateBanner(id, { status: newStatus });
  }, [banners, updateBanner]);

  const getBannerStats = useCallback(() => {
    return {
      total: banners.length,
      active: banners.filter(b => b.status === 'active').length,
      inactive: banners.filter(b => b.status === 'inactive').length
    };
  }, [banners]);

  return (
    <BannerContext.Provider value={{
      banners,
      getAllBanners,
      getBannerById,
      getActiveBanners,
      getBannersByPosition,
      createBanner,
      updateBanner,
      deleteBanner,
      toggleBannerStatus,
      getBannerStats
    }}>
      {children}
    </BannerContext.Provider>
  );
};

export const useBanners = () => {
  const context = useContext(BannerContext);
  if (!context) {
    throw new Error('useBanners must be used within BannerProvider');
  }
  return context;
};
