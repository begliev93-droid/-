import React from 'react';
import {Composition} from 'remotion';
import {Ep01} from './ep01/Ep01';
import {Thumb} from './Thumb';
import {Lab8} from './Lab8';
import {Ep02} from './ep02/Ep02';
import {Ep03} from './ep03/Ep03';
import {TOTAL_FRAMES as T3} from './ep03/sentences';
import {Ep04} from './ep04/Ep04';
import {TOTAL_FRAMES as T4} from './ep04/sentences';
import {Ep05} from './ep05/Ep05';
import {TOTAL_FRAMES as T5} from './ep05/sentences';
import {TOTAL_FRAMES as T2} from './ep02/sentences';
import {Ep06} from './ep06/Ep06';
import {TOTAL_FRAMES as T6} from './ep06/sentences';
import {Ep07} from './ep07/Ep07';
import {Ep08} from './ep08/Ep08';
import {Ep10} from './ep10/Ep10';
import {TOTAL_FRAMES as T10} from './ep10/sentences';
import {LabCR7} from './LabCR7';
import {Lab10} from './Lab10';
import {Lab11} from './Lab11';
import {LabAyaz} from './LabAyaz';
import {LabFace} from './ep13/LabFace';
import {LabCast} from './ep13/LabCast';
import {Lab14} from './ep14/Lab14';
import {Ep14} from './ep14/Ep14';
import {TOTAL_FRAMES as T14} from './ep14/sentences';
import {Ep15} from './ep15/Ep15';
import {TOTAL_FRAMES as T15} from './ep15/sentences';
import {Ep16} from './ep16/Ep16';
import {TOTAL_FRAMES as T16} from './ep16/sentences';
import {Demo13, DEMO_FRAMES} from './ep13/Demo13';
import {Ep13} from './ep13/Ep13';
import {Thumb13} from './ep13/Thumb13';
import {Thumb14} from './ep14/Thumb14';
import {Thumb14v} from './ep14/Thumb14v';
import {Thumb15} from './ep15/Thumb15';
import {Thumb15v} from './ep15/Thumb15v';
import {Thumb16} from './ep16/Thumb16';
import {Thumb17} from './ep17/Thumb17';
import {Thumb18} from './ep18/Thumb18';
import {Thumb19} from './ep19/Thumb19';
import {Thumb20} from './ep20/Thumb20';
import {Thumb21} from './ep21/Thumb21';
import {Thumb22} from './ep22/Thumb22';
import {Thumb23} from './ep23/Thumb23';
import {Thumb24} from './ep24/Thumb24';
import {Thumb25} from './ep25/Thumb25';
import {ThumbS1} from './season1/ThumbS1';
import {Ep17} from './ep17/Ep17';
import {Ep18} from './ep18/Ep18';
import {Lab17} from './ep17/Lab17';
import {Lab18} from './ep18/Lab18';
import {Lab19} from './ep19/Lab19';
import {Lab20} from './ep20/Lab20';
import {Lab21} from './ep21/Lab21';
import {Lab22B} from './lab22/Lab22B';
import {Lab22A} from './lab22/Lab22A';
import {LabCast22} from './ep22/LabCast22';
import {Ep19} from './ep19/Ep19';
import {Ep20} from './ep20/Ep20';
import {Ep21} from './ep21/Ep21';
import {Ep22} from './ep22/Ep22';
import {Lab23} from './ep23/Lab23';
import {Ep23} from './ep23/Ep23';
import {Ep24} from './ep24/Ep24';
import {Ep25} from './ep25/Ep25';
import {TOTAL_FRAMES as T25} from './ep25/sentences';
import {TOTAL_FRAMES as T24} from './ep24/sentences';
import {TOTAL_FRAMES as T23} from './ep23/sentences';
import {TOTAL_FRAMES as T22} from './ep22/sentences';
import {TOTAL_FRAMES as T21} from './ep21/sentences';
import {TOTAL_FRAMES as T20} from './ep20/sentences';
import {TOTAL_FRAMES as T19} from './ep19/sentences';
import {TOTAL_FRAMES as T17} from './ep17/sentences';
import {TOTAL_FRAMES as T18} from './ep18/sentences';
import {TOTAL_FRAMES as T13} from './ep13/sentences';
import {BoardSeq, BOARD_N} from './ep12/board';
import {Ep11} from './ep11/Ep11';
import {Ep12} from './ep12/Ep12';
import {Thumb12} from './ep12/Thumb12';
import {TOTAL_FRAMES as T12} from './ep12/sentences';
import {TOTAL_FRAMES as T11} from './ep11/sentences';
import {Thumb10} from './ep10/Thumb10';
import {Thumb11} from './ep11/Thumb11';
import {Logo} from './Logo';
import {ThumbErt} from './ThumbErt';
import {CR7} from './cr7/CR7';
import {TOTAL_FRAMES as TCR7} from './cr7/sentences';
import {TOTAL_FRAMES as T8} from './ep08/sentences';
import {TOTAL_FRAMES as T7} from './ep07/sentences';
import {Lab} from './Lab';
import {TrailerErt, TRAILER_FRAMES} from './trailer/TrailerErt';
import {ShortOverlay} from './ShortOverlay';
import {TOTAL_FRAMES, FPS} from './ep01/sentences';
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Ep01" component={Ep01} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep02" component={Ep02} durationInFrames={T2} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep03" component={Ep03} durationInFrames={T3} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep04" component={Ep04} durationInFrames={T4} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep05" component={Ep05} durationInFrames={T5} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep06" component={Ep06} durationInFrames={T6} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep07" component={Ep07} durationInFrames={T7} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep08" component={Ep08} durationInFrames={T8} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep10" component={Ep10} durationInFrames={T10} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="LabCR7" component={LabCR7} durationInFrames={240} fps={30} width={1920} height={1080} />
  <Composition id="Thumb10" component={Thumb10} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="ThumbErt" component={ThumbErt} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{v: 'A' as const}} />
  <Composition id="Logo" component={Logo} durationInFrames={1} fps={30} width={600} height={600} defaultProps={{}} />
  <Composition id="Thumb11" component={Thumb11} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Ep11" component={Ep11} durationInFrames={T11} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep12" component={Ep12} durationInFrames={T12} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Thumb12" component={Thumb12} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Board12" component={BoardSeq} durationInFrames={BOARD_N} fps={30} width={1920} height={1080} defaultProps={{label: true}} />
  <Composition id="LabAyaz" component={LabAyaz} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 0}} />
  <Composition id="LabFace" component={LabFace} durationInFrames={60} fps={30} width={1920} height={1080} />
  <Composition id="Ep14" component={Ep14} durationInFrames={T14} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep15" component={Ep15} durationInFrames={T15} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep16" component={Ep16} durationInFrames={T16} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Lab17" component={Lab17} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="Lab18" component={Lab18} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="Lab21" component={Lab21} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="Lab22B" component={Lab22B} durationInFrames={150} fps={30} width={1920} height={1080} />
  <Composition id="Lab22A" component={Lab22A} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{mode: 0}} />
  <Composition id="LabCast22" component={LabCast22} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{v: 0}} />
  <Composition id="Lab20" component={Lab20} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="Lab19" component={Lab19} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="Ep17" component={Ep17} durationInFrames={T17} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep19" component={Ep19} durationInFrames={T19} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep21" component={Ep21} durationInFrames={T21} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep23" component={Ep23} durationInFrames={T23} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep24" component={Ep24} durationInFrames={T24} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep25" component={Ep25} durationInFrames={T25} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Lab23" component={Lab23} durationInFrames={90} fps={30} width={1920} height={1080} defaultProps={{v: 0}} />
  <Composition id="Ep22" component={Ep22} durationInFrames={T22} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep20" component={Ep20} durationInFrames={T20} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Ep18" component={Ep18} durationInFrames={T18} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Lab14" component={Lab14} durationInFrames={120} fps={30} width={1920} height={1080} defaultProps={{v: 1}} />
  <Composition id="LabCast" component={LabCast} durationInFrames={120} fps={30} width={1920} height={1080} defaultProps={{v: 0}} />
  <Composition id="Ep13" component={Ep13} durationInFrames={T13} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Thumb13" component={Thumb13} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb14" component={Thumb14} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb14v" component={Thumb14v} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb15v" component={Thumb15v} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="Thumb15" component={Thumb15} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb16" component={Thumb16} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb17" component={Thumb17} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb18" component={Thumb18} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb19" component={Thumb19} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb20" component={Thumb20} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb21" component={Thumb21} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb23" component={Thumb23} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb24" component={Thumb24} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb25" component={Thumb25} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Thumb22" component={Thumb22} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="ThumbS1" component={ThumbS1} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{v: 'A' as const}} />
  <Composition id="Demo13" component={Demo13} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="Lab11" component={Lab11} durationInFrames={60} fps={30} width={1920} height={1080} />
  <Composition id="Lab10" component={Lab10} durationInFrames={300} fps={30} width={1920} height={1080} />
  <Composition id="CR7" component={CR7} durationInFrames={TCR7} fps={30} width={1920} height={1080} defaultProps={{lang: 'kk'}} />
  <Composition id="Lab8" component={Lab8} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{up: 0}} />
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{img: 'thumb/ep01.jpg', lines: ['8 АҒАМ', 'ҚАЙДА?'], accent: 1}} />
  <Composition id="TrailerErt" component={TrailerErt} durationInFrames={TRAILER_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="ShortOverlay" component={ShortOverlay} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{hook: ['ЖЫЛАННАН', 'ҚОРЫҚПАЙСЫҢ БА?'], ep: 3, name: 'Жеті жолдас'}} />
  <Composition id="Lab" component={Lab} durationInFrames={30} fps={30} width={1920} height={1080} />
  </>
);
