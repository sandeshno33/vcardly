import "./index.css";
import { Composition } from "remotion";
import { VcardlyDemo } from "./VcardlyDemo";
import { VcardlyDemoPortrait } from "./VcardlyDemoPortrait";
import { VcardlyDemoSquare } from "./VcardlyDemoSquare";
import { TOTAL_DURATION, FPS } from "./constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VcardlyDemo"
        component={VcardlyDemo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          audioStartFrame: 0,
        }}
        calculateMetadata={async () => {
          return {
            props: {
              audioStartFrame: 0,
            },
            durationInFrames: TOTAL_DURATION,
            hasAudio: true,
          };
        }}
      />
      <Composition
        id="VcardlyDemoPortrait"
        component={VcardlyDemoPortrait}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          titleYOffset: 60,
          phoneYOffset: 0,
          phoneScale: 1.9,
          audioStartFrame: 0,
        }}
        calculateMetadata={async () => {
          return {
            props: {
              titleYOffset: 60,
              phoneYOffset: -200,
              phoneScale: 1.9,
              audioStartFrame: 0,
            },
            durationInFrames: TOTAL_DURATION,
            hasAudio: true,
          };
        }}
      />
      <Composition
        id="VcardlyDemoSquare"
        component={VcardlyDemoSquare}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1080}
        height={1080}
        defaultProps={{
          audioStartFrame: 0,
        }}
        calculateMetadata={async () => {
          return {
            props: {
              audioStartFrame: 0,
            },
            durationInFrames: TOTAL_DURATION,
            hasAudio: true,
          };
        }}
      />
    </>
  );
};
