import React from 'react';
import { BRAND_COLORS } from '../constants';

export const PhoneMockup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex justify-center items-center h-full">
      <div 
        style={{
          width: 320,
          height: 640,
          backgroundColor: BRAND_COLORS.slate[900],
          borderRadius: '3rem',
          padding: 12,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          border: `8px solid ${BRAND_COLORS.slate[800]}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Notch */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 128,
            height: 24,
            backgroundColor: BRAND_COLORS.slate[800],
            borderBottomLeftRadius: '1rem',
            borderBottomRightRadius: '1rem',
            zIndex: 50,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div 
            style={{
              width: 40,
              height: 4,
              backgroundColor: BRAND_COLORS.slate[900],
              borderRadius: 2,
            }} 
          />
        </div>

        {/* Screen */}
        <div 
          style={{
            height: '100%',
            width: '100%',
            backgroundColor: BRAND_COLORS.background,
            borderRadius: '2.2rem',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Render children first so they stay behind hardware UI */}
          {children}

          {/* Status Bar - Stays on top */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              padding: '12px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 10,
              fontWeight: 600,
              color: BRAND_COLORS.text,
              zIndex: 100, // Highest zIndex
            }}
          >
            <span>9:41</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ width: 14, height: 8, border: `1px solid ${BRAND_COLORS.text}`, borderRadius: 2 }} />
              <div style={{ width: 4, height: 4, backgroundColor: BRAND_COLORS.text, borderRadius: '50%' }} />
            </div>
          </div>

          {/* Notch - Stays on top */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 140,
              height: 24,
              backgroundColor: '#0F172A',
              borderBottomLeftRadius: 18,
              borderBottomRightRadius: 18,
              zIndex: 101, // Above everything
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 40, height: 4, backgroundColor: '#1E293B', borderRadius: 2 }} />
          </div>
        </div>
      </div>
    </div>
  );
};
