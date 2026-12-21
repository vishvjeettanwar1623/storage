import type { ElementCategory, StoredElement } from '../types/element';
import { burnThroughElement } from '../elements/burn-through';
import { ferrofluidElement } from '../elements/ferrofluid';
import { foldingFanElement } from '../elements/folding-fan';
import { frostedGlassElement } from '../elements/frosted-glass';
import { fusumaLayersElement } from '../elements/fusuma-layers';
import { inkBleedElement } from '../elements/ink-bleed';
import { inkInWaterElement } from '../elements/ink-in-water';
import { movingTypeElement } from '../elements/moving-type';
import { paperLanternsElement } from '../elements/paper-lanterns';
import { paperTearElement } from '../elements/paper-tear';
import { particleNameElement } from '../elements/particle-name';
import { peelCornerElement } from '../elements/peel-corner';
import { redThreadElement } from '../elements/red-thread';
import { sandWritingElement } from '../elements/sand-writing';
import { scrollUnrollElement } from '../elements/scroll-unroll';
import { shatterGlassElement } from '../elements/shatter-glass';
import { shojiDoorsElement } from '../elements/shoji-doors';
import { stampPressElement } from '../elements/stamp-press';
import { woodblockPrintElement } from '../elements/woodblock-print';
import { workConstellationElement } from '../elements/work-constellation';

// Will be used later (kept on disk under src/elements/, removed from active site)
// import { feedbackWidgetElement } from '../elements/feedback-widget';
// import { foldoutElement } from '../elements/foldout';
// import { frostGradientElement } from '../elements/frost-gradient';
// import { frostedWindowElement } from '../elements/frosted-window';
// import { giftBoxElement } from '../elements/gift-box';
// import { knitElement } from '../elements/knit';
// import { launchCoversElement } from '../elements/launch-covers';
// import { lenticularPrintElement } from '../elements/lenticular-print';
// import { notFoundElement } from '../elements/not-found';
// import { pageMinimapElement } from '../elements/page-minimap';
// import { shaderTransitionElement } from '../elements/shader-page-transitions';
// import { snowCapElement } from '../elements/snow-cap';
// import { stringLightsElement } from '../elements/string-lights';

export const CATEGORY_ORDER: ElementCategory[] = [
  'Text Animations',
  'Animations',
  'Components',
  'Backgrounds',
  'UI Blocks',
  'Other',
];

/**
 * Active elements rendered on the website (20 total).
 */
export const ELEMENTS: StoredElement[] = [
  particleNameElement,
  inkInWaterElement,
  movingTypeElement,
  burnThroughElement,
  ferrofluidElement,
  frostedGlassElement,
  fusumaLayersElement,
  inkBleedElement,
  paperTearElement,
  redThreadElement,
  sandWritingElement,
  scrollUnrollElement,
  shatterGlassElement,
  shojiDoorsElement,
  stampPressElement,
  woodblockPrintElement,
  foldingFanElement,
  paperLanternsElement,
  peelCornerElement,
  workConstellationElement,

  // Will be used later:
  // feedbackWidgetElement,
  // foldoutElement,
  // frostGradientElement,
  // frostedWindowElement,
  // giftBoxElement,
  // knitElement,
  // launchCoversElement,
  // lenticularPrintElement,
  // notFoundElement,
  // pageMinimapElement,
  // shaderTransitionElement,
  // snowCapElement,
  // stringLightsElement,
];

export function getGroupedElements(items: StoredElement[]) {
  const groups = new Map<ElementCategory, StoredElement[]>();
  for (const cat of CATEGORY_ORDER) {
    const matching = items.filter((item) => item.category === cat);
    if (matching.length > 0) {
      groups.set(cat, matching);
    }
  }
  return groups;
}
