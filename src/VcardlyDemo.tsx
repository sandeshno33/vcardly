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
  const y = interpolate(progress, [0, 0.5, 0.7, 1], [-500, -380, -390, -500]);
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

export const VcardlyDemo: React.FC<{ audioStartFrame?: number }> = ({ audioStartFrame = 0 }) => {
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

  const phoneX = interpolate(listEntrance, [0, 1], [0, 200]);
  const listX = interpolate(listEntrance, [0, 1], [-200, 0]);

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
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>

          <div style={{
            display: 'flex',
            gap: 100,
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            maxWidth: 1200,
            padding: 40
          }}>
            {/* Features List (Left) */}
            <div style={{
              width: 650,
              zIndex: 1,
              transform: `translateX(${listX}px)`,
              opacity: listEntrance,
              display: 'flex',
              flexDirection: 'column',
              gap: 20
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', alignItems: 'center' }}>
                <Img src={staticFile('asset/11.png')} style={{ width: 80, height: 80, marginBottom: 16 }} />
                <h1 style={{ fontSize: 64, fontWeight: 900, color: BRAND_COLORS.text, margin: 0, lineHeight: 1.1, textAlign: 'center' }}>
                  The Future of <span style={{ color: BRAND_COLORS.primary }}>Networking</span>
                </h1>
                <p style={{ fontSize: 24, color: BRAND_COLORS.slate[500], marginTop: 8, marginBottom: 40, textAlign: 'center' }}>
                  One tap. Endless connections.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
                {STEPS.map((step, index) => {
                  const stepStartTime = STEP_DURATIONS.slice(0, index + 1).reduce((a, b) => a + b, 0);
                  const stepEndTime = stepStartTime + STEP_DURATIONS[index + 1] + 30; // 30 frames overlap
                  const isActive = frame >= stepStartTime && frame < stepEndTime;
                  const isPast = frame >= stepEndTime;

                  return (
                    <div
                      key={index}
                      style={{
                        padding: '16px 24px',
                        backgroundColor: isActive ? 'rgba(0, 102, 255, 0.03)' : 'transparent',
                        boxShadow: isActive ? `0 20px 40px -15px ${BRAND_COLORS.primary}22` : 'none',
                        border: isActive ? `2px solid ${BRAND_COLORS.primary}` : '2px solid transparent',
                        borderRadius: 16,
                        opacity: isPast ? 0.4 : (isActive ? 1 : 0.6),
                        transform: `scale(${isActive ? 1.02 : 1})`,
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                      }}
                    >
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: isActive ? BRAND_COLORS.primary : BRAND_COLORS.slate[100],
                        color: isActive ? 'white' : BRAND_COLORS.slate[400],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 800,
                        flexShrink: 0
                      }}>
                        {index + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <h3 style={{
                            fontSize: 18,
                            fontWeight: 800,
                            color: isActive ? BRAND_COLORS.primary : BRAND_COLORS.text,
                            margin: 0
                          }}>
                            {step.title}
                          </h3>
                        </div>
                        <p style={{
                          fontSize: 14,
                          color: BRAND_COLORS.slate[500],
                          margin: 0,
                          marginTop: 4,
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

            {/* Phone (Right) */}
            <div style={{
              zIndex: 200,
              transform: `translateX(${phoneX}px) scale(${phoneEntrance * 1.4})`, 
              opacity: phoneEntrance,
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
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
              {/* NFCCard inside the phone container to stay centered horizontally */}
              <NFCCard progress={nfcProgress} />
            </div>
          </div>

        </div>
      </Sequence>

      <Sequence from={STEP_DURATIONS.slice(0, 7).reduce((a, b) => a + b, 0)} durationInFrames={STEP_DURATIONS[7]}>
        <EndScreen />
      </Sequence>
    </AbsoluteFill>
  );
};