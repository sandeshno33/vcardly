import React from 'react';
import { AbsoluteFill, useCurrentFrame, spring, interpolate, Img, staticFile, useVideoConfig } from 'remotion';

export const EndScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animations for logo and text
  const logoScale = spring({ frame, fps, config: { damping: 100 }, delay: 5 });
  const textOpacity = interpolate(frame, [3, 10], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [3, 10], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill className="bg-[#FFFCF5] items-center justify-center">
      <div className="flex flex-col items-center gap-12">
        {/* Logo from 11.png */}
        <div style={{ transform: `scale(${logoScale})` }}>
          <Img 
            src={staticFile("asset/11.png")} 
            className="w-64 h-64 drop-shadow-xl" 
          />
        </div>

        {/* CTA Text */}
        <div 
          className="text-center space-y-4"
          style={{ opacity: textOpacity, transform: `translateY(${textY}px)` }}
        >
          <h2 className="text-5xl font-black text-[#111827]">
            try <span className="text-[#0066FF]">Vcardly.link</span> today
          </h2>
          <p className="text-xl text-gray-500 font-medium">
            The ultimate digital business card.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
