'use client';

import { useState, useEffect } from 'react';

interface DeviceCapability {
  supportsWebGL: boolean;
  isMobile: boolean;
  isLowEnd: boolean;
  pixelRatio: number;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    supportsWebGL: true,
    isMobile: false,
    isLowEnd: false,
    pixelRatio: 1,
  });

  useEffect(() => {
    const checkWebGL = (): boolean => {
      try {
        const canvas = document.createElement('canvas');
        const gl =
          canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl');
        return !!gl;
      } catch {
        return false;
      }
    };

    const checkMobile = (): boolean => {
      return (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth < 768
      );
    };

    const pixelRatio = window.devicePixelRatio || 1;
    const isMobile = checkMobile();
    const supportsWebGL = checkWebGL();
    const hardwareConcurrency = navigator.hardwareConcurrency || 2;
    const isLowEnd =
      !supportsWebGL || (isMobile && hardwareConcurrency <= 4) || pixelRatio < 1.5;

    setCapability({
      supportsWebGL,
      isMobile,
      isLowEnd,
      pixelRatio,
    });
  }, []);

  return capability;
}
