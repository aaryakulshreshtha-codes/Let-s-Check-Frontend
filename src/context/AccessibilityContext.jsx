import React, { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('verilens_font_size') || 'normal'; // 'normal', 'large', 'xl'
  });

  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('verilens_high_contrast') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('verilens_font_size', fontSize);
    const root = document.documentElement;
    root.style.fontSize = fontSize === 'xl' ? '19px' : fontSize === 'large' ? '17.5px' : '16px';
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('verilens_high_contrast', highContrast);
    const body = document.body;
    if (highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const toggleHighContrast = () => setHighContrast(prev => !prev);

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        setFontSize,
        highContrast,
        toggleHighContrast
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);
