import React from 'react';
import {
  useCurrentFrame,
  spring,
  interpolate,
  interpolateColors,
  AbsoluteFill,
  Img,
  staticFile,
  Sequence
} from 'remotion';
import { Audio } from '@remotion/media';
import {
  UserPlus,
  Globe,
  Mail,
  Phone,
  CheckCircle2,
  Plus,
  Minus
} from 'lucide-react';
import { BRAND_COLORS, FPS, SPRING_CONFIG } from '../constants';

const SceneContainer: React.FC<{ children: React.ReactNode; title: string; step: number }> = ({ children, title, step }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: 20, paddingTop: 40, opacity }}>
      <div style={{
        fontSize: 10,
        fontWeight: 900,
        color: BRAND_COLORS.primary,
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 4
      }}>
        Step {step}: {title}
      </div>
      {children}
    </AbsoluteFill>
  );
};

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: FPS, config: SPRING_CONFIG });
  const opacity = interpolate(frame, [0, 10], [0, 1]);
  const textOpacity = interpolate(frame, [15, 25], [0, 1]);

  return (
    <AbsoluteFill style={{
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 30
    }}>
      <Sequence from={0}>
        <Audio src={staticFile('asset/whoosh.wav')} volume={0.5} />
      </Sequence>
      <div style={{
        width: 120,
        height: 120,
        transform: `scale(${scale})`,
        opacity,
        backgroundColor: 'white',
        borderRadius: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
        padding: 20
      }}>
        <Img
          src={staticFile('asset/11.png')}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
      <h1 style={{
        fontSize: 22,
        fontWeight: 900,
        color: BRAND_COLORS.text,
        opacity: textOpacity,
        margin: 0,
        letterSpacing: -0.5
      }}>
        Introducing Vcardly
      </h1>
    </AbsoluteFill>
  );
};

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: FPS, config: SPRING_CONFIG });

  return (
    <SceneContainer title="Scan" step={1}>
      <Sequence from={10}>
        <Audio src={staticFile('asset/whip.wav')} volume={0.6} />
      </Sequence>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div style={{
          width: 100,
          height: 100,
          backgroundColor: 'white',
          borderRadius: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          padding: 10,
          border: `1px solid ${BRAND_COLORS.slate[100]}`
        }}>
          <Img
            src={staticFile('asset/profile-qr.png')}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: BRAND_COLORS.text, margin: 0 }}>Tap vCardly or scan QR code</h2>
          <p style={{ fontSize: 12, color: BRAND_COLORS.slate[500], marginTop: 4 }}>Place card near top edge or scan</p>
        </div>
      </div>
    </SceneContainer>
  );
};

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  const notificationSpring = spring({
    frame,
    fps: FPS,
    config: { ...SPRING_CONFIG, damping: 15 },
    durationInFrames: 40,
  });

  const notificationExit = spring({
    frame: frame - 55, // Start exit after 55 frames
    fps: FPS,
    config: { ...SPRING_CONFIG, damping: 20 },
    durationInFrames: 25,
  });

  const y = interpolate(notificationSpring, [0, 1], [-100, 10]);
  const exitY = interpolate(notificationExit, [0, 1], [0, -150]);
  const opacity = interpolate(notificationSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1E293B', paddingTop: 40 }}>
      <Sequence from={20}>
        <Audio src={staticFile('asset/mouse-click.wav')} volume={0.8} />
      </Sequence>
      {/* iOS Notification */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '5%',
        width: '90%',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(20px)',
        borderRadius: 20,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        transform: `translateY(${y + exitY}px)`,
        opacity,
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.3)',
        zIndex: 100
      }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: BRAND_COLORS.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <Globe size={20} color="white" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: BRAND_COLORS.slate[500], letterSpacing: 0.5, textTransform: 'uppercase' }}>
            vCardly Detected
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#000', marginTop: 1 }}>
            vcardly.link/brandbuilder
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div style={{
          width: 80,
          height: 80,
          backgroundColor: BRAND_COLORS.primary,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 20px 25px -5px ${BRAND_COLORS.primary}44`
        }}>
          <UserPlus size={40} color="white" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: 'white', margin: 0 }}>Instant Connection</h2>
          <p style={{ fontSize: 12, color: BRAND_COLORS.slate[300], marginTop: 4 }}>Tap to open profile</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: FPS,
    config: { ...SPRING_CONFIG, damping: 20 },
    durationInFrames: 30,
  });

  const itemDelay = (delayFrames: number) => spring({
    frame: frame - delayFrames,
    fps: FPS,
    config: { ...SPRING_CONFIG, damping: 20 },
    durationInFrames: 30,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: 'white' }}>
      <Sequence from={15}>
        <Audio src={staticFile('asset/ding.wav')} volume={0.5} />
      </Sequence>

      {/* Grey header band */}
      <div style={{ width: '100%', height: 100, backgroundColor: '#F2F2F7' }} />

      {/* Back & Share row */}
      <div style={{
        position: 'absolute', top: 40, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between',
        padding: '0 16px'
      }}>
        <span style={{ fontSize: 18, color: '#007AFF' }}>‹</span>
        <Globe size={18} color="#007AFF" />
      </div>

      <div style={{ padding: '0 20px', marginTop: -30, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        {/* Profile photo */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          backgroundColor: 'white',
          border: '3px solid white',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', zIndex: 2,
          transform: `scale(${entrance})`
        }}>
          <Img src={staticFile('asset/ReBUzz.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>

        {/* Name + verified */}
        <div style={{ marginTop: 10, opacity: entrance, transform: `translateY(${interpolate(entrance, [0, 1], [10, 0])}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#000', margin: 0 }}>Brand Builder Pvt Ltd</h2>
            <span style={{ fontSize: 12, color: '#007AFF' }}>✓</span>
          </div>
          <p style={{ fontSize: 11, color: '#555', margin: '2px 0 0' }}>Brand Builder Pvt Ltd</p>
          <p style={{ fontSize: 10, color: '#888', margin: '2px 0 0' }}>📍 Nepal</p>
          <p style={{ fontSize: 10, color: '#444', margin: '6px 0 0', lineHeight: 1.4 }}>
            A tech company. We specialize in guiding you{'\n'}from product development to successful market launch.
          </p>
        </div>

        {/* CONNECT section */}
        <div style={{ marginTop: 16, width: '100%', opacity: itemDelay(5), transform: `translateY(${interpolate(itemDelay(5), [0, 1], [10, 0])}px)` }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: '#999', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 8px' }}>Connect</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {['in', 'G', '✉', '♪'].map((icon, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: '50%',
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700,
                color: i === 0 ? '#0A66C2' : i === 1 ? '#EA4335' : i === 2 ? '#25D366' : '#000',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
              }}>{icon}</div>
            ))}
          </div>
        </div>

        {/* FEATURED section */}
        <div style={{ marginTop: 16, width: '100%', opacity: itemDelay(10), transform: `translateY(${interpolate(itemDelay(10), [0, 1], [10, 0])}px)` }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: '#999', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 8px' }}>Featured</p>
          {[
            { title: 'Main Website', icon: 'ReBUzz.png' },
            { title: 'Rebuzz POS', sub: 'Generate QR codes for URLs, vCards, WiFi...', icon: 'pos.png' },
            { title: 'Ordering App (Pokhara)', sub: 'Generate QR codes for URLs, vCards, WiFi...', icon: 'pos.png' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px', marginBottom: 6,
              backgroundColor: 'white',
              border: '1px solid #F0F0F0',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                backgroundColor: '#FFF5F0',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Img src={staticFile(`asset/${item.icon}`)} style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#000' }}>{item.title}</div>
                {item.sub && <div style={{ fontSize: 9, color: '#888', marginTop: 1 }}>{item.sub}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save to Contacts CTA */}
      <div style={{
        position: 'absolute', bottom: 16, left: 16, right: 16,
        opacity: itemDelay(15),
      }}>
        <div style={{
          backgroundColor: '#1C1C1E',
          borderRadius: 14, height: 44,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8
        }}>
          <UserPlus size={16} color="white" />
          <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>Save to Contacts</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const clickProgress = spring({ frame: frame - 15, fps: FPS, config: SPRING_CONFIG });
  
  const buttonBg = interpolateColors(
    clickProgress,
    [0, 1],
    ['#1C1C1E', '#34C759']
  );

  return (
    <AbsoluteFill style={{ backgroundColor: 'white' }}>
      <Sequence from={10}>
        <Audio src={staticFile('asset/page-turn.wav')} volume={0.6} />
      </Sequence>

      {/* Grey header band */}
      <div style={{ width: '100%', height: 100, backgroundColor: '#F2F2F7' }} />

      {/* Back & Share row */}
      <div style={{
        position: 'absolute', top: 40, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between',
        padding: '0 16px'
      }}>
        <span style={{ fontSize: 18, color: '#007AFF' }}>‹</span>
        <Globe size={18} color="#007AFF" />
      </div>

      <div style={{ padding: '0 20px', marginTop: -30, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        {/* Profile photo */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          backgroundColor: 'white',
          border: '3px solid white',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', zIndex: 2,
        }}>
          <Img src={staticFile('asset/ReBUzz.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>

        {/* Name + verified */}
        <div style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#000', margin: 0 }}>Brand Builder Pvt Ltd</h2>
            <span style={{ fontSize: 12, color: '#007AFF' }}>✓</span>
          </div>
          <p style={{ fontSize: 11, color: '#555', margin: '2px 0 0' }}>Brand Builder Pvt Ltd</p>
          <p style={{ fontSize: 10, color: '#888', margin: '2px 0 0' }}>📍 Nepal</p>
          <p style={{ fontSize: 10, color: '#444', margin: '6px 0 0', lineHeight: 1.4 }}>
            A tech company. We specialize in guiding you{'\n'}from product development to successful market launch.
          </p>
        </div>

        {/* CONNECT section */}
        <div style={{ marginTop: 16, width: '100%' }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: '#999', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 8px' }}>Connect</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {['in', 'G', '✉', '♪'].map((icon, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: '50%',
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700,
                color: i === 0 ? '#0A66C2' : i === 1 ? '#EA4335' : i === 2 ? '#25D366' : '#000',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
              }}>{icon}</div>
            ))}
          </div>
        </div>

        {/* FEATURED section */}
        <div style={{ marginTop: 16, width: '100%' }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: '#999', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 8px' }}>Featured</p>
          {[
            { title: 'Main Website', icon: 'ReBUzz.png' },
            { title: 'Rebuzz POS', sub: 'Generate QR codes for URLs, vCards, WiFi...', icon: 'pos.png' },
            { title: 'Ordering App (Pokhara)', sub: 'Generate QR codes for URLs, vCards, WiFi...', icon: 'pos.png' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px', marginBottom: 6,
              backgroundColor: 'white',
              border: '1px solid #F0F0F0',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                backgroundColor: '#FFF5F0',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Img src={staticFile(`asset/${item.icon}`)} style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#000' }}>{item.title}</div>
                {item.sub && <div style={{ fontSize: 9, color: '#888', marginTop: 1 }}>{item.sub}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save to Contacts CTA */}
      <div style={{
        position: 'absolute', bottom: 16, left: 16, right: 16,
      }}>
        <div style={{
          backgroundColor: buttonBg,
          borderRadius: 14, height: 44,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8,
          transform: `scale(${interpolate(clickProgress, [0, 0.5, 1], [1, 0.95, 1])})`
        }}>
          {clickProgress < 0.5 ? <UserPlus size={16} color="white" /> : <CheckCircle2 size={16} color="white" />}
          <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>
            {clickProgress < 0.5 ? 'Save to Contacts' : 'Saved'}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const slideUp = spring({ frame, fps: FPS, config: SPRING_CONFIG });
  const y = interpolate(slideUp, [0, 1], [400, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#F2F2F7', paddingTop: 40, transform: `translateY(${y}px)` }}>
      {/* iOS Nav Bar */}
      <div style={{
        padding: '12px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        backgroundColor: 'rgba(242, 242, 247, 0.9)',
        backdropFilter: 'blur(10px)'
      }}>
        <span style={{ color: '#007AFF', fontSize: 13 }}>Cancel</span>
        <span style={{ color: BRAND_COLORS.text, fontSize: 14, fontWeight: 600 }}>New Contact</span>
        <span style={{ color: '#007AFF', fontSize: 13, fontWeight: 600 }}>Done</span>
      </div>

      <div style={{ flex: 1, overflow: 'hidden', padding: 16 }}>
        {/* Profile Image */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20 }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: 'white', // White background for the logo
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            border: '1px solid rgba(0,0,0,0.05)',
            overflow: 'hidden'
          }}>
            <Img
              src={staticFile('asset/ReBUzz.png')}
              style={{ width: '70%', height: '70%', objectFit: 'contain' }}
            />
          </div>
          <span style={{ color: '#007AFF', fontSize: 12, marginTop: 8 }}>edit</span>
        </div>

        {/* Fields Card 1 */}
        <div style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
          {[
            { label: 'First name', value: 'Brand' },
            { label: 'Last name', value: 'Builder' },
            { label: 'Company', value: 'Brand Builder Pvt Ltd' }
          ].map((field, i) => (
            <div key={i} style={{
              padding: '10px 16px',
              borderBottom: i < 2 ? '1px solid #F1F1F1' : 'none',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ flex: 1, fontSize: 13, color: BRAND_COLORS.text }}>{field.value}</span>
              <span style={{ fontSize: 11, color: BRAND_COLORS.slate[400] }}>{field.label}</span>
            </div>
          ))}
        </div>

        {/* Phone Section */}
        <div style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
          <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#34C759', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={12} color="white" />
            </div>
            <span style={{ fontSize: 13, color: '#007AFF' }}>add phone</span>
          </div>
          <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, borderTop: '1px solid #F1F1F1' }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#FF3B30', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Minus size={12} color="white" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 10, color: BRAND_COLORS.slate[400] }}>mobile</span>
              <span style={{ fontSize: 13, color: '#007AFF' }}>+977 98028 11444</span>
            </div>
          </div>
        </div>

        {/* Email Section */}
        <div style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#34C759', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={12} color="white" />
            </div>
            <span style={{ fontSize: 13, color: '#007AFF' }}>add email</span>
          </div>
          <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, borderTop: '1px solid #F1F1F1' }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#FF3B30', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Minus size={12} color="white" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 10, color: BRAND_COLORS.slate[400] }}>work</span>
              <span style={{ fontSize: 13, color: '#007AFF' }}>brandnepal@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 20], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <SceneContainer title="Future" step={6}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${y}px)`
      }}>
        <h2 style={{
          fontSize: 24,
          fontWeight: 900,
          color: BRAND_COLORS.text,
          textAlign: 'center',
          lineHeight: 1.2
        }}>
          Experience the <br />
          <span style={{ color: BRAND_COLORS.primary }}>Future of Networking</span>
        </h2>
      </div>
    </SceneContainer>
  );
};
