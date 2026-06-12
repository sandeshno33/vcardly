import React from 'react';
import { AbsoluteFill, useCurrentFrame, Series, Sequence, interpolate, spring, staticFile, Img } from 'remotion';
import { Audio } from '@remotion/media';
import { PhoneMockup } from './components/PhoneMockup';
import { 
  IntroScene,
  Scene1, 
  Scene2, 
  Scene3, 
  Scene4, 
  Scene5, 
  Scene6 
} from './components/Scenes';
import { EndScreen } from './components/EndScreen';
import { STEP_DURATIONS, BRAND_COLORS, STEPS, FPS, SPRING_CONFIG, TOTAL_DURATION } from './constants';

const NFCCard: React.FC<{ progress: number }> = ({ progress }) => {
  const y = interpolate(progress, [0, 0.5, 0.7, 1], [-600, -420, -430, -600]);
  const rotate = interpolate(progress, [0, 0.5, 1], [15, 0, -15]);
  const opacity = interpolate(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: `translate(-50%, ${y}px) rotate(${rotate}deg)`,
      opacity,
      zIndex: 200,
      width: 220,
      height: 340,
      backgroundColor: 'white',
      borderRadius: 16,
      boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
      border: '1px solid rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      padding: 24,
      overflow: 'hidden',
    }}>
      <div style={{ 
        position: 'absolute', inset: 0, 
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', top: 30, right: 20,
        width: 30, height: 40,
        background: 'linear-gradient(135deg, #FFD700 0%, #B8860B 100%)',
        borderRadius: 4,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr 1fr',
        gap: 1,
        padding: 2,
        opacity: 0.9,
      }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: 1 }} />
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ 
        fontSize: 24, 
        fontWeight: 900, 
        color: '#FF6B00', 
        letterSpacing: -1,
        zIndex: 1,
      }}>
        vcardly
      </div>
      <div style={{ 
        fontSize: 10, 
        color: BRAND_COLORS.slate[400], 
        marginTop: 4,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: 2
      }}>
        PREMIUM NFC
      </div>
    </div>
  );
};

export const VcardlyDemoPortrait: React.FC<{
  titleYOffset?: number;
  phoneYOffset?: number;
  phoneScale?: number;
  audioStartFrame?: number;
}> = ({ titleYOffset = 60, phoneYOffset = 0, phoneScale = 1.9, audioStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  
  const phoneEntrance = spring({
    frame,
    fps: FPS,
    config: SPRING_CONFIG,
    durationInFrames: 60,
  });

  const listEntrance = spring({
    frame: frame - 15,
    fps: FPS,
    config: { ...SPRING_CONFIG, damping: 15 },
    durationInFrames: 40,
  });

  const phoneY = interpolate(listEntrance, [0, 1], [0, 200]);
  const listY = interpolate(listEntrance, [0, 1], [-200, 0]);

  const nfcProgress = interpolate(
    frame,
    [STEP_DURATIONS[0], STEP_DURATIONS[0] + STEP_DURATIONS[1]],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.background }}>
      <Audio 
        src={staticFile("asset/back.mp3")} 
        volume={0.2} 
        trimBefore={1800} /* 60 seconds * 30 FPS = 1800 frames */
      />
      <Sequence durationInFrames={STEP_DURATIONS.slice(0, 7).reduce((a, b) => a + b, 0)}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', position: 'relative' }}>
          
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: 40, 
            alignItems: 'center', 
            justifyContent: 'flex-start',
            width: '100%',
            height: '100%',
            padding: 40
          }}>
            {/* Features List (Top) */}
            <div style={{ 
              width: '100%', 
              maxWidth: 800,
              zIndex: 1, 
              transform: `translateY(${listY}px)`,
              opacity: listEntrance,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              marginTop: titleYOffset
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', alignItems: 'center', animation: 'fadeIn 0.3s ease' }}>
                <Img src={staticFile('asset/11.png')} style={{ width: 100, height: 100, marginBottom: 16 }} />
                <h1 style={{ fontSize: 72, fontWeight: 900, color: BRAND_COLORS.text, margin: 0, lineHeight: 1.1, textAlign: 'center' }}>
                  The Future of <br/><span style={{ color: BRAND_COLORS.primary }}>Networking</span>
                </h1>
                <p style={{ fontSize: 28, color: BRAND_COLORS.slate[500], marginTop: 12, marginBottom: 20, textAlign: 'center' }}>
                  One tap. Endless connections.
                </p>
              </div>

              {/* Just show the currently active step instead of the whole list to save space */}
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%', minHeight: 120 }}>
                {STEPS.map((step, index) => {
                  const stepStartTime = STEP_DURATIONS.slice(0, index + 1).reduce((a, b) => a + b, 0);
                  const stepEndTime = stepStartTime + STEP_DURATIONS[index + 1]; 
                  const isActive = frame >= stepStartTime && frame < stepEndTime;
                  
                  if (!isActive) return null;

                  return (
                    <div 
                      key={index}
                      style={{
                        padding: '24px 32px',
                        backgroundColor: 'rgba(0, 102, 255, 0.05)',
                        boxShadow: `0 20px 40px -15px ${BRAND_COLORS.primary}22`,
                        border: `3px solid ${BRAND_COLORS.primary}`,
                        borderRadius: 24,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 20,
                        width: '100%',
                        maxWidth: 700,
                        animation: 'fadeIn 0.3s ease'
                      }}
                    >
                      <div style={{ 
                        width: 56, 
                        height: 56, 
                        borderRadius: '50%', 
                        backgroundColor: BRAND_COLORS.primary,
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        fontWeight: 800,
                        flexShrink: 0
                      }}>
                        {index + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ 
                          fontSize: 28, 
                          fontWeight: 800, 
                          color: BRAND_COLORS.primary,
                          margin: 0
                        }}>
                          {step.title}
                        </h3>
                        <p style={{ 
                          fontSize: 20, 
                          color: BRAND_COLORS.textLight, 
                          margin: 0,
                          marginTop: 6,
                          lineHeight: 1.4
                        }}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Phone (Bottom) */}
            <div style={{ 
              zIndex: 200, 
              transform: `translateY(${phoneY}px) scale(${phoneEntrance * phoneScale})`,
              transformOrigin: 'top center',
              opacity: phoneEntrance,
              display: 'flex',
              justifyContent: 'center',
              marginTop: phoneYOffset,
              position: 'relative'
            }}>
              <PhoneMockup>
                <div style={{ 
                  paddingTop: 30, 
                  height: '100%', 
                  position: 'relative', 
                  overflow: 'hidden' 
                }}>
                  <Series>
                    {STEP_DURATIONS.slice(0, 7).map((duration, i) => {
                      const Scene = [IntroScene, Scene1, Scene2, Scene3, Scene4, Scene5, Scene6][i];
                      return (
                        <Series.Sequence key={i} durationInFrames={duration}>
                          <Scene />
                        </Series.Sequence>
                      );
                    })}
                  </Series>
                </div>
              </PhoneMockup>
              {/* NFCCard inside the phone container to stay centered and follow translateY */}
              <NFCCard progress={nfcProgress} />
            </div>
          </div>
          
          {/* NFCCard removed from here and moved inside the phone container above */}

        </div>
      </Sequence>
      
      <Sequence from={STEP_DURATIONS.slice(0, 7).reduce((a, b) => a + b, 0)} durationInFrames={STEP_DURATIONS[7]}>
        <EndScreen />
      </Sequence>
    </AbsoluteFill>
  );
};
