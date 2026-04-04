import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

// Platform detection utilities
export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

// Web-specific utilities
export const isStandalone = () => {
  if (!isWeb) return false;
  return (window.navigator as any).standalone || window.matchMedia('(display-mode: standalone)').matches;
};

export const isPWAInstalled = () => {
  if (!isWeb) return false;
  return isStandalone();
};

// Hook for platform-aware features
export const usePlatformCapabilities = () => {
  const [capabilities, setCapabilities] = useState({
    hasMicrophone: false,
    hasSpeechRecognition: false,
    hasSpeechSynthesis: false,
    hasVibration: false,
    supportsNotifications: false,
    supportsOffline: false,
  });

  useEffect(() => {
    const checkCapabilities = async () => {
      const newCapabilities = {
        hasMicrophone: false,
        hasSpeechRecognition: false,
        hasSpeechSynthesis: false,
        hasVibration: false,
        supportsNotifications: false,
        supportsOffline: false,
      };

      if (isWeb) {
        // Web capabilities
        newCapabilities.hasMicrophone = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
        newCapabilities.hasSpeechRecognition = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
        newCapabilities.hasSpeechSynthesis = !!('speechSynthesis' in window);
        newCapabilities.hasVibration = 'vibrate' in navigator;
        newCapabilities.supportsNotifications = !!('Notification' in window);
        newCapabilities.supportsOffline = !!('serviceWorker' in navigator);
      } else {
        // Mobile capabilities (React Native)
        newCapabilities.hasMicrophone = true;
        newCapabilities.hasSpeechRecognition = true;
        newCapabilities.hasSpeechSynthesis = true;
        newCapabilities.hasVibration = true;
        newCapabilities.supportsNotifications = true;
        newCapabilities.supportsOffline = true;
      }

      setCapabilities(newCapabilities);
    };

    checkCapabilities();
  }, []);

  return capabilities;
};

// Web PWA Install Hook
export const usePWAInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    if (!isWeb) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    const handleAppInstalled = () => {
      setCanInstall(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const installPWA = async () => {
    if (!deferredPrompt) return false;

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        setCanInstall(false);
        setDeferredPrompt(null);
        return true;
      }
    } catch (error) {
      console.error('PWA install error:', error);
    }
    
    return false;
  };

  return {
    canInstall,
    installPWA,
    isInstalled: isPWAInstalled(),
  };
};

// Storage utilities
export const createPlatformStorage = () => {
  if (isWeb) {
    return {
      setItem: (key: string, value: string) => {
        localStorage.setItem(key, value);
      },
      getItem: (key: string) => {
        return localStorage.getItem(key);
      },
      removeItem: (key: string) => {
        localStorage.removeItem(key);
      },
      clear: () => {
        localStorage.clear();
      }
    };
  } else {
    // For React Native, we would use AsyncStorage
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    return {
      setItem: async (key: string, value: string) => {
        return await AsyncStorage.setItem(key, value);
      },
      getItem: async (key: string) => {
        return await AsyncStorage.getItem(key);
      },
      removeItem: async (key: string) => {
        return await AsyncStorage.removeItem(key);
      },
      clear: async () => {
        return await AsyncStorage.clear();
      }
    };
  }
};

// Network status
export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    if (!isWeb) return;

    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    const updateConnectionSpeed = () => {
      const connection = (navigator as any).connection;
      if (connection) {
        setIsSlowConnection(connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g');
      }
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    if ((navigator as any).connection) {
      (navigator as any).connection.addEventListener('change', updateConnectionSpeed);
    }

    updateOnlineStatus();
    updateConnectionSpeed();

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
      if ((navigator as any).connection) {
        (navigator as any).connection.removeEventListener('change', updateConnectionSpeed);
      }
    };
  }, []);

  return { isOnline, isSlowConnection };
};

// Responsive breakpoints
export const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: 0,
    height: 0,
    isMobile: false,
    isTablet: false,
    isDesktop: false,
  });

  useEffect(() => {
    const updateScreenSize = () => {
      const width = isWeb ? window.innerWidth : 400;
      const height = isWeb ? window.innerHeight : 800;

      setScreenSize({
        width,
        height,
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isDesktop: width >= 1024,
      });
    };

    if (isWeb) {
      updateScreenSize();
      window.addEventListener('resize', updateScreenSize);
      return () => window.removeEventListener('resize', updateScreenSize);
    } else {
      setScreenSize({
        width: 400,
        height: 800,
        isMobile: true,
        isTablet: false,
        isDesktop: false,
      });
    }
  }, []);

  return screenSize;
};

// Performance optimization
export const usePlatformOptimizations = () => {
  const networkStatus = useNetworkStatus();
  const capabilities = usePlatformCapabilities();
  const responsive = useResponsive();

  // Optimize based on platform and conditions
  const optimizations = {
    shouldPreloadAudio: !networkStatus.isSlowConnection && capabilities.hasSpeechSynthesis,
    shouldUseNativeComponents: !isWeb,
    shouldEnableAnimations: !networkStatus.isSlowConnection,
    maxMessageLength: networkStatus.isSlowConnection ? 500 : 1000,
    imageCacheSize: responsive.isMobile ? 20 : 50,
    enableOfflineMode: capabilities.supportsOffline,
  };

  return optimizations;
};