import React from "react";
import { Composition } from "remotion";
import { Reel01, REEL01_DURATION } from "./Reel01";
import { Ksyusha, KSYUSHA_DURATION } from "./Ksyusha";
import { PatreonTheo, PATREON_THEO_DURATION } from "./PatreonTheo";
import { PatreonPumpkin, PATREON_PUMPKIN_DURATION } from "./PatreonPumpkin";
import { PatreonPumba, PATREON_PUMBA_DURATION } from "./PatreonPumba";
import { PatreonSwane, PATREON_SWANE_DURATION } from "./PatreonSwane";
import { PatreonBruno, PATREON_BRUNO_DURATION } from "./PatreonBruno";
import { Reel, type ReelConfig } from "./Reel";
import { batch4, batch5, batch6, batch7, batch8, batch9, batch10, batch11, batch12, batch13, batch14, batch15, batch16, batch17, batch18, batch19, batch20, batch21, batch22, batch23, batch24, batch26, batch27, batch28, batch29, batch30, batch31, batch32, batch33, batch34, batch35, batch36, batch37, batch38, batch39, batch40, batch41, batch42, batch43, batch44, batch45, batch46, batch47, batch48, batch49, batch50, batch51, batch52, batch53, batch54, batch55, batch56, batch57, batch58, batch59, batch60, batch61, batch62, batch63, batch64, batch65 } from "./batch4";
import { amy, dogReviews, dogThinks, eaters, nameSays, ownerTypes, pick, pla, signs, snaps, stl, unique, zodiac } from "./reels";

const reels: Record<string, ReelConfig> = { Amy: amy, PlaVsPetg: pla, OneOfAKind: unique, Stl: stl, PickABowl: pick, NameSays: nameSays, Eaters: eaters, Signs: signs, Zodiac: zodiac, DogThinks: dogThinks, DogReviews: dogReviews, OwnerTypes: ownerTypes, Snaps: snaps, ...batch4, ...batch5, ...batch6, ...batch7, ...batch8, ...batch9, ...batch10, ...batch11, ...batch12, ...batch13, ...batch14, ...batch15, ...batch16, ...batch17, ...batch18, ...batch19, ...batch20, ...batch21, ...batch22, ...batch23, ...batch24, ...batch26, ...batch27, ...batch28, ...batch30, ...batch31, ...batch32, ...batch33, ...batch34, ...batch35, ...batch36, ...batch37, ...batch38, ...batch39, ...batch40, ...batch41, ...batch42, ...batch43, ...batch45, ...batch46, ...batch47, ...batch48, ...batch49, ...batch50, ...batch51, ...batch52, ...batch53, ...batch54, ...batch55, ...batch56, ...batch57, ...batch58, ...batch59, ...batch60, ...batch61, ...batch63, ...batch64, ...batch65, ...batch62 };

export const Root: React.FC = () => (
  <>
    <Composition id="Reel01" component={Reel01} durationInFrames={REEL01_DURATION} fps={30} width={1080} height={1920} defaultProps={{ voiceover: true }} />
    <Composition id="PatreonPumba" component={PatreonPumba} durationInFrames={PATREON_PUMBA_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="PatreonBruno" component={PatreonBruno} durationInFrames={PATREON_BRUNO_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="PatreonSwane" component={PatreonSwane} durationInFrames={PATREON_SWANE_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="PatreonPumpkin" component={PatreonPumpkin} durationInFrames={PATREON_PUMPKIN_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="PatreonTheo" component={PatreonTheo} durationInFrames={PATREON_THEO_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="Ksyusha" component={Ksyusha} durationInFrames={KSYUSHA_DURATION} fps={30} width={1080} height={1920} />
    {Object.entries(reels).map(([id, config]) => (
      <Composition key={id} id={id} component={Reel} durationInFrames={config.duration} fps={30} width={1080} height={1920} defaultProps={{ config, voiceover: true }} />
    ))}
    {Object.entries({ ...batch29, ...batch44 }).map(([id, config]) => (
      <Composition key={id} id={id} component={Reel} durationInFrames={config.duration} fps={30} width={1920} height={1080} defaultProps={{ config, voiceover: false }} />
    ))}
  </>
);
