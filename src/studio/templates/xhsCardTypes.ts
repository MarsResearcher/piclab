/**
 * Xiaohongshu card-type layout factories — dense, PicGen/Canva-grade craft.
 * Structure per card type; skin/palette/bg from XhsTheme.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { addPageWithFrame, emptyDoc, makeFrame } from '../scenes/helpers';
import { makeRoleText } from './templateType';
import { makeVeil } from './templateCraft';
import {
  makeAccentBar,
  makeCheckBox,
  makeHairline,
  makeNumberBadge,
} from './xhsCraft';
import {
  XHS_H,
  XHS_NAME,
  XHS_SAFE,
  XHS_W,
  applyXhsTheme,
  buildXhsPaperLayers,
  buildXhsSkinChrome,
  getXhsPalette,
  resolveXhsTheme,
  xhsBodyFont,
  xhsContentMargin,
  xhsFrameName,
  xhsRamp,
  xhsTitleFont,
  type XhsTheme,
} from './xhsTheme';
import { FONT_HEI, FONT_KAI, FONT_META, FONT_SONG, FONT_XING } from './templatePalettes';

export type XhsCardTypeId =
  | 'cover'
  | 'body'
  | 'plain'
  | 'summary'
  | 'tips'
  | 'compare'
  | 'steps'
  | 'stats'
  | 'faq'
  | 'checklist'
  | 'quote'
  | 'ending';

export type XhsCardTypeMeta = {
  id: XhsCardTypeId;
  label: string;
  shelf: 'cover' | 'inner' | 'ending';
  description: string;
};

export const XHS_CARD_TYPES: XhsCardTypeMeta[] = [
  { id: 'cover', label: '\u5c01\u9762', shelf: 'cover', description: '\u77ed\u94a9\u6807\u9898\u00b7\u4fe1\u606f\u6d41\u53ef\u8bfb' },
  { id: 'body', label: '\u6b63\u6587\u8981\u70b9', shelf: 'inner', description: '\u6807\u9898 + \u5206\u6761\u8981\u70b9' },
  { id: 'plain', label: '\u7eaf\u6bb5\u843d', shelf: 'inner', description: '\u957f\u6587\u6392\u7248\u00b7\u8bb0\u4e8b\u611f' },
  { id: 'summary', label: '\u91cd\u70b9\u603b\u7ed3', shelf: 'inner', description: '\u5206\u6761\u7ed3\u8bba\u6863' },
  { id: 'tips', label: '\u5c0f\u8d34\u58eb', shelf: 'inner', description: '\u591a\u6761\u5b9e\u7528\u63d0\u793a' },
  { id: 'compare', label: '\u5bf9\u6bd4\u53c2\u8003', shelf: 'inner', description: '\u4e24\u680f\u6b63\u53cd\u5bf9\u7167' },
  { id: 'steps', label: '\u64cd\u4f5c\u6b65\u9aa4', shelf: 'inner', description: '\u6309\u987a\u5e8f\u5206\u6b65\u8bf4\u660e' },
  { id: 'stats', label: '\u5173\u952e\u6570\u636e', shelf: 'inner', description: '\u6570\u503c + \u6807\u7b7e\u7f51\u683c' },
  { id: 'faq', label: '\u5e38\u89c1\u95ee\u7b54', shelf: 'inner', description: 'Q&A \u5bf9' },
  { id: 'checklist', label: '\u68c0\u67e5\u6e05\u5355', shelf: 'inner', description: '\u5f85\u529e / \u5fc5\u505a\u9879' },
  { id: 'quote', label: '\u91d1\u53e5', shelf: 'inner', description: '\u7a81\u51fa\u4e00\u53e5\u5f15\u7528' },
  { id: 'ending', label: '\u7ed3\u5c3e\u9875', shelf: 'ending', description: '\u6536\u675f\u00b7\u5f15\u5bfc\u4e92\u52a8' },
];

export function getXhsCardType(id: XhsCardTypeId): XhsCardTypeMeta {
  return XHS_CARD_TYPES.find((c) => c.id === id) ?? XHS_CARD_TYPES[0]!;
}

export const XHS_CARD_SAMPLES: Record<XhsCardTypeId, string[]> = {
  cover: ['5 \u5206\u949f\u641e\u5b9a', '\u770b\u5b8c\u7701\u4e00\u534a\u529f\u592b', '\u522b\u518d\u8e29\u5751'],
  body: ['\u5148\u8bb0\u8fd9\u4e09\u70b9', '\u6838\u5fc3\u8981\u70b9', '\u5e72\u8d27\u901f\u89c8'],
  plain: ['\u5199\u70b9\u6b64\u523b\u60f3\u8bf4\u7684\u2026', '\u6162\u6162\u6765\u4e5f\u5f88\u5feb'],
  summary: ['\u4e00\u53e5\u8bdd\u603b\u7ed3', '\u6536\u85cf\u5907\u7528'],
  tips: ['\u5c0f\u6280\u5de7', '\u907f\u5751\u63d0\u793a'],
  compare: ['Before / After', '\u5de6\u53f3\u5bf9\u6bd4'],
  steps: ['\u7b2c\u4e00\u6b65', '\u7167\u505a\u5c31\u884c'],
  stats: ['3 \u4e2a\u5173\u952e\u6570', '90% \u6709\u6548'],
  faq: ['\u5e38\u89c1\u95ee\u9898', '\u4e3a\u4ec0\u4e48\uff1f'],
  checklist: ['\u51fa\u95e8\u524d\u68c0\u67e5', '\u672c\u5468\u5fc5\u505a'],
  quote: ['\u628a\u4e00\u53e5\u8bdd\u7559\u5728\u8fd9\u91cc', '\u4eca\u5929\u4e5f\u8981\u597d\u597d\u751f\u6d3b'],
  ending: ['\u628a\u8fd9\u7bc7\u7559\u7ed9\u9700\u8981\u7684\u4eba', '\u4e0b\u4e00\u7bc7\u89c1'],
};

function putAttach(
  doc: StudioDocument,
  frame: FrameNode,
  nodes: SceneNode[],
  selectId?: string,
): void {
  for (const n of nodes) doc.nodes[n.id] = n;
  frame.children = nodes.filter((n) => n.parentId === frame.id).map((n) => n.id);
  doc.nodes[frame.id] = frame;
  if (selectId) doc.selection = [selectId];
}

function baseLayers(frameId: string, theme: XhsTheme): SceneNode[] {
  return [...buildXhsPaperLayers(frameId, theme), ...buildXhsSkinChrome(frameId, theme)];
}

function titleSize(theme: XhsTheme, factor = 1): number {
  const ramp = xhsRamp(theme);
  const base = theme.skin === 'bigType' ? ramp.display * 1.25 : ramp.display;
  return Math.round(base * factor);
}

/** Build nodes for one card type into an existing frame. */
export function buildXhsCardNodes(
  frameId: string,
  cardType: XhsCardTypeId,
  theme: XhsTheme,
): { nodes: SceneNode[]; selectId: string } {
  const pal = getXhsPalette(theme.palette);
  const ramp = xhsRamp(theme);
  const m = xhsContentMargin(theme.skin);
  const nodes: SceneNode[] = baseLayers(frameId, theme);
  let selectId = '';
  const push = (...ns: SceneNode[]) => {
    nodes.push(...ns);
  };

  switch (cardType) {
    case 'cover': {
      // Soft safe guides (very light)
      push(
        makeVeil(frameId, {
          x: 0,
          y: 0,
          width: XHS_W,
          height: Math.round(XHS_H * XHS_SAFE.top),
          fill: pal.ink,
          name: XHS_NAME.safe,
          opacity: 0.03,
        }),
        makeVeil(frameId, {
          x: 0,
          y: Math.round(XHS_H * (1 - XHS_SAFE.bottom)),
          width: XHS_W,
          height: Math.round(XHS_H * XHS_SAFE.bottom),
          fill: pal.ink,
          name: `${XHS_NAME.safe}2`,
          opacity: 0.03,
        }),
      );
      const eyebrow = makeRoleText(
        frameId,
        'meta',
        '\u6536\u85cf\u5907\u7528  \u00b7  \u5c01\u9762',
        m,
        Math.round(XHS_H * 0.22),
        ramp,
        {
          name: XHS_NAME.meta,
          color: pal.accent,
          bold: true,
          fontFamily: FONT_META,
          fontSize: 18,
        },
      );
      const isBig = theme.skin === 'bigType';
      const title = makeRoleText(
        frameId,
        'display',
        isBig ? '5 \u5206\u949f\n\u641e\u5b9a' : '5 \u5206\u949f\u641e\u5b9a',
        isBig ? XHS_W / 2 : m,
        Math.round(XHS_H * (isBig ? 0.46 : 0.4)),
        ramp,
        {
          name: XHS_NAME.title,
          align: isBig ? 'center' : 'left',
          color: pal.ink,
          fontFamily: xhsTitleFont(theme.skin),
          fontSize: titleSize(theme, isBig ? 1.15 : 0.95),
          bold: true,
          lineHeight: 1.15,
        },
      );
      push(
        makeAccentBar(frameId, {
          x: isBig ? XHS_W / 2 - 40 : m,
          y: Math.round(XHS_H * (isBig ? 0.62 : 0.52)),
          width: isBig ? 80 : 72,
          height: 10,
          fill: pal.accent,
        }),
      );
      const sub = makeRoleText(
        frameId,
        'body',
        '\u770b\u5b8c\u7701\u4e00\u534a\u529f\u592b\u00b7\u7167\u505a\u5c31\u884c',
        isBig ? XHS_W / 2 : m,
        Math.round(XHS_H * (isBig ? 0.68 : 0.58)),
        ramp,
        {
          name: XHS_NAME.body,
          align: isBig ? 'center' : 'left',
          color: pal.muted,
          fontFamily: xhsBodyFont(theme.skin),
          fontSize: ramp.body,
        },
      );
      const foot = makeRoleText(
        frameId,
        'caption',
        '\u6536\u85cf\u5907\u7528  \u00b7  \u6587\u5b57\u914d\u56fe',
        isBig ? XHS_W / 2 : m,
        Math.round(XHS_H * 0.84),
        ramp,
        {
          name: XHS_NAME.hint,
          align: isBig ? 'center' : 'left',
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        },
      );
      push(eyebrow, title, sub, foot);
      selectId = title.id;
      break;
    }

    case 'body': {
      const title = makeRoleText(frameId, 'display', '\u5148\u8bb0\u8fd9\u4e09\u70b9', m, Math.round(XHS_H * 0.12), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.78),
        bold: true,
      });
      push(
        title,
        makeRoleText(frameId, 'caption', '\u6536\u85cf\u540e\u7167\u7740\u505a', m, Math.round(XHS_H * 0.2), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.26),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const lineCopy = [
        { n: '01', t: '\u5148\u5217\u76ee\u6807\uff0c\u518d\u62c6\u6b65\u9aa4', d: '\u4e0d\u8981\u4e00\u5f00\u59cb\u5c31\u60f3\u5b8c\u6574\u8def\u5f84' },
        { n: '02', t: '\u9884\u7559\u7a7a\u767d\u534a\u5c0f\u65f6', d: '\u7a7a\u6863\u662f\u7f13\u51b2\uff0c\u4e0d\u662f\u61d2' },
        { n: '03', t: '\u665a\u4e0a\u53ea\u505a\u4e00\u4ef6\u4e8b', d: '\u6536\u5c3e\u6e05\u695a\uff0c\u660e\u5929\u624d\u8f7b' },
      ];
      lineCopy.forEach((row, i) => {
        const y = Math.round(XHS_H * 0.34) + i * 260;
        push(
          makeRoleText(frameId, 'meta', row.n, m, y, ramp, {
            name: i === 0 ? XHS_NAME.accent : `${XHS_NAME.accent}${i + 1}`,
            color: pal.accent,
            fontFamily: FONT_META,
            fontSize: 22,
            bold: true,
          }),
          makeRoleText(frameId, 'body', row.t, m, y + 48, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            color: pal.ink,
            fontFamily: xhsTitleFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.15),
            bold: true,
          }),
          makeRoleText(frameId, 'caption', row.d, m, y + 112, ramp, {
            name: `${XHS_NAME.hint}${i + 1}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 24,
          }),
          makeHairline(frameId, {
            x: m,
            y: y + 180,
            width: XHS_W - m * 2,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'plain': {
      // Soft longform: explicit \\n wraps so lines stay inside the paper margin
      // (text nodes do not auto-wrap — single-line overflow was clipping mid-sentence).
      const date = makeRoleText(frameId, 'meta', '\u5468\u672b\u7b14\u8bb0  \u00b7  03', m, Math.round(XHS_H * 0.1), ramp, {
        name: XHS_NAME.meta,
        color: pal.accent,
        bold: true,
        fontFamily: FONT_META,
        fontSize: 18,
      });
      const title = makeRoleText(
        frameId,
        'display',
        '\u6162\u6162\u6765\uff0c\u4e5f\u5f88\u5feb',
        m,
        Math.round(XHS_H * 0.16),
        ramp,
        {
          name: XHS_NAME.title,
          color: pal.ink,
          fontFamily: xhsTitleFont(theme.skin),
          fontSize: titleSize(theme, 0.62),
          bold: true,
        },
      );
      push(
        date,
        title,
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.24),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const bodySize = Math.round(ramp.body * 0.86);
      const paras = [
        '\u5199\u7b14\u8bb0\u4e0d\u7528\u4e00\u5f00\u59cb\n\u5c31\u60f3\u597d\u7ed3\u5c3e\u3002\n\u5148\u628a\u6b64\u523b\u60f3\u8bf4\u7684\u7559\u4e0b\uff0c\n\u884c\u8ddd\u4e0e\u5b57\u53f7\u4f1a\u81ea\u5df1\u627e\u5230\u8282\u594f\u3002',
        '\u6539\u5b57\u4f53\u3001\u6362\u98ce\u683c\u3001\u8c03\u754c\u9762\u2014\u2014\n\u6587\u5b57\u672c\u8eab\u5c31\u662f\u7248\u5f0f\u3002\n\u4e0d\u7528\u628a\u5b57\u70e7\u8fdb\u56fe\u7247\uff0c\n\u4e5f\u4e0d\u7528\u6015\u6539\u4e0d\u56de\u53bb\u3002',
        '\u628a\u8fd9\u4e00\u9875\u5f53\u6210\u8349\u7a3f\u4e5f\u884c\u3002\n\u6162\u6162\u6765\uff0c\u4e5f\u5f88\u5feb\u3002',
      ];
      let paraY = Math.round(XHS_H * 0.3);
      paras.forEach((t, i) => {
        const lines = t.split('\n').length;
        push(
          makeRoleText(frameId, 'body', t, m, paraY, ramp, {
            name: i === 0 ? XHS_NAME.body : `${XHS_NAME.body}${i + 1}`,
            color: pal.ink,
            fontFamily: theme.skin === 'memoPaper' ? FONT_KAI : xhsBodyFont(theme.skin),
            fontSize: bodySize,
            lineHeight: 1.65,
          }),
        );
        paraY += Math.round(bodySize * 1.65 * lines + 56);
      });
      push(
        makeAccentBar(frameId, {
          x: m,
          y: Math.min(paraY + 24, Math.round(XHS_H * 0.9)),
          width: 56,
          height: 5,
          fill: pal.accent,
        }),
      );
      selectId = title.id;
      break;
    }

    case 'summary': {
      const title = makeRoleText(frameId, 'display', '\u91cd\u70b9\u603b\u7ed3', m, Math.round(XHS_H * 0.12), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.72),
        bold: true,
      });
      push(
        title,
        makeRoleText(frameId, 'caption', '\u53ef\u6536\u85cf\u5e72\u8d27', m, Math.round(XHS_H * 0.2), ramp, {
          name: XHS_NAME.hint,
          color: pal.accent,
          fontFamily: FONT_META,
          bold: true,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.26),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const points = [
        { n: '01', t: '\u6838\u5fc3\u4e00\u53e5\u8bdd', d: '\u5148\u505a\u96be\u7684' },
        { n: '02', t: '\u4e24\u4e2a\u5fc5\u505a', d: '\u5217\u8868 + \u590d\u76d8' },
        { n: '03', t: '\u4e00\u4e2a\u907f\u5751', d: '\u522b\u540c\u65f6\u5f00\u59cb\u4e09\u4ef6' },
        { n: '04', t: '\u6536\u5c3e\u52a8\u4f5c', d: '\u6536\u85cf\u540e\u7167\u7740\u505a' },
      ];
      points.forEach((p, i) => {
        const y = Math.round(XHS_H * 0.34) + i * 200;
        push(
          makeRoleText(frameId, 'meta', p.n, m, y, ramp, {
            name: i === 0 ? XHS_NAME.accent : `${XHS_NAME.accent}${i + 1}`,
            color: pal.accent,
            fontFamily: FONT_META,
            fontSize: 20,
            bold: true,
          }),
          makeRoleText(frameId, 'body', p.t, m + 88, y, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            color: pal.ink,
            fontFamily: xhsTitleFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.05),
            bold: true,
          }),
          makeRoleText(frameId, 'caption', p.d, m + 88, y + 56, ramp, {
            name: `${XHS_NAME.hint}${i + 1}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 24,
          }),
          makeHairline(frameId, {
            x: m,
            y: y + 130,
            width: XHS_W - m * 2,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'tips': {
      const title = makeRoleText(frameId, 'display', '\u5b9e\u7528\u5c0f\u8d34\u58eb', m, Math.round(XHS_H * 0.12), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.72),
        bold: true,
      });
      push(
        title,
        makeRoleText(frameId, 'caption', '\u4e09\u6761\u5c31\u591f\u7528', m, Math.round(XHS_H * 0.2), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.26),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const tips = [
        { n: '01', b: '\u5148\u505a\u6700\u96be\u7684\u90a3\u4e00\u4ef6', d: '\u610f\u5fd7\u529b\u6700\u9ad8\u7684\u65f6\u5019\u5148\u82b1\u6389' },
        { n: '02', b: '\u628a\u5927\u4efb\u52a1\u62c6\u6210 15 \u5206\u949f', d: '\u5c0f\u5230\u53ef\u4ee5\u7acb\u523b\u5f00\u59cb' },
        { n: '03', b: '\u665a\u4e0a\u7559\u4e00\u5757\u4e0d\u5b89\u6392', d: '\u7ed9\u610f\u5916\u548c\u6062\u590d\u7559\u7a7a\u6863' },
      ];
      tips.forEach((tip, i) => {
        const y = Math.round(XHS_H * 0.34) + i * 260;
        push(
          makeRoleText(frameId, 'meta', tip.n, m, y, ramp, {
            name: i === 0 ? XHS_NAME.accent : `${XHS_NAME.accent}${i + 1}`,
            color: pal.accent,
            fontFamily: FONT_META,
            fontSize: 22,
            bold: true,
          }),
          makeRoleText(frameId, 'body', tip.b, m, y + 48, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            color: pal.ink,
            fontFamily: xhsTitleFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.12),
            bold: true,
          }),
          makeRoleText(frameId, 'caption', tip.d, m, y + 112, ramp, {
            name: `${XHS_NAME.hint}${i + 1}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 24,
          }),
          makeHairline(frameId, {
            x: m,
            y: y + 180,
            width: XHS_W - m * 2,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'compare': {
      const title = makeRoleText(frameId, 'display', '\u5bf9\u6bd4\u53c2\u8003', m, Math.round(XHS_H * 0.12), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.68),
        bold: true,
      });
      push(
        title,
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.2),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
        makeRoleText(frameId, 'meta', '\u4e4b\u524d', m, Math.round(XHS_H * 0.26), ramp, {
          name: `${XHS_NAME.item}HeadL`,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
        makeRoleText(frameId, 'meta', '\u4e4b\u540e', XHS_W - m, Math.round(XHS_H * 0.26), ramp, {
          name: `${XHS_NAME.item}HeadR`,
          align: 'right',
          color: pal.accent,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
      );
      const pairs = [
        { before: '\u76ee\u6807\u6a21\u7cca', after: '\u4e09\u4ef6\u5fc5\u505a' },
        { before: '\u5bb9\u6613\u62d6\u5ef6', after: '\u9650\u65f6\u6267\u884c' },
        { before: '\u6ca1\u6709\u590d\u76d8', after: '\u5f53\u5929\u590d\u76d8' },
        { before: '\u4e00\u5f00\u59cb\u5c31\u60f3\u5b8c', after: '\u5148\u5b8c\u6210\u4e00\u7248' },
      ];
      const midX = XHS_W / 2;
      pairs.forEach((pair, i) => {
        const y = Math.round(XHS_H * 0.34) + i * 200;
        push(
          makeRoleText(frameId, 'body', pair.before, m, y + 24, ramp, {
            name: `${XHS_NAME.item}L${i + 1}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 28,
          }),
          makeRoleText(frameId, 'body', pair.after, XHS_W - m, y + 24, ramp, {
            name: `${XHS_NAME.item}R${i + 1}`,
            align: 'right',
            color: pal.ink,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 28,
            bold: true,
          }),
          makeAccentBar(frameId, {
            x: midX - 1,
            y: y - 8,
            width: 2,
            height: 72,
            fill: pal.surface,
          }),
          makeHairline(frameId, {
            x: m,
            y: y + 120,
            width: XHS_W - m * 2,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'steps': {
      const title = makeRoleText(frameId, 'display', '\u4e09\u6b65\u8d70\u901a', m, Math.round(XHS_H * 0.1), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.72),
        bold: true,
      });
      push(
        title,
        makeRoleText(frameId, 'caption', '\u7167\u7740\u505a\u5c31\u884c', m, Math.round(XHS_H * 0.18), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.24),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
        makeVeil(frameId, {
          x: m + 34,
          y: Math.round(XHS_H * 0.3),
          width: 4,
          height: Math.round(XHS_H * 0.5),
          fill: pal.surface,
          name: `${XHS_NAME.accent}Rail`,
        }),
      );
      const steps = [
        { n: '01', t: '\u51c6\u5907\u6750\u6599', d: '\u6e05\u5355\u3001\u65f6\u95f4\u5757\u3001\u5de5\u5177' },
        { n: '02', t: '\u6309\u987a\u5e8f\u64cd\u4f5c', d: '\u4e00\u6b65\u4e00\u6b65\uff0c\u4e0d\u8df3\u6b65' },
        { n: '03', t: '\u68c0\u67e5\u4e0e\u590d\u76d8', d: '\u5f53\u5929\u6536\u5c3e\uff0c\u660e\u5929\u8f7b\u677e' },
      ];
      steps.forEach((s, i) => {
        const y = Math.round(XHS_H * 0.32) + i * 260;
        push(
          ...makeNumberBadge(frameId, {
            x: m + 8,
            y: y,
            size: 56,
            fill: pal.accent,
            ink: pal.bg,
            num: s.n,
            ramp,
            name: i === 0 ? XHS_NAME.accent : `${XHS_NAME.accent}${i + 1}`,
          }),
          makeRoleText(frameId, 'body', s.t, m + 92, y + 8, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            color: pal.ink,
            fontFamily: xhsTitleFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.15),
            bold: true,
          }),
          makeRoleText(frameId, 'caption', s.d, m + 92, y + 72, ramp, {
            name: `${XHS_NAME.hint}${i + 1}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 24,
          }),
          makeHairline(frameId, {
            x: m + 92,
            y: y + 160,
            width: XHS_W - m * 2 - 92,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'stats': {
      const title = makeRoleText(frameId, 'display', '\u5173\u952e\u6570\u636e', m, Math.round(XHS_H * 0.1), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.7),
        bold: true,
      });
      const heroY = Math.round(XHS_H * 0.22);
      push(
        title,
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.18),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
        makeVeil(frameId, {
          x: m,
          y: heroY,
          width: XHS_W - m * 2,
          height: 360,
          fill: pal.accent,
          name: XHS_NAME.accent,
        }),
        makeRoleText(frameId, 'display', '90%', m + (XHS_W - m * 2) / 2, heroY + 160, ramp, {
          name: `${XHS_NAME.item}Hero`,
          align: 'center',
          color: pal.bg,
          fontFamily: FONT_HEI,
          fontSize: 120,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', '\u4eba\u8bb0\u5f97\u4f4f\u8fd9\u4e00\u9875', m + (XHS_W - m * 2) / 2, heroY + 270, ramp, {
          name: `${XHS_NAME.hint}0`,
          align: 'center',
          color: pal.bg,
          fontFamily: FONT_META,
          fontSize: 24,
        }),
      );
      const support = [
        { n: '3', l: '\u4e2a\u6838\u5fc3\u8981\u70b9' },
        { n: '5', l: '\u5206\u949f\u8bfb\u5b8c' },
        { n: '1', l: '\u5f20\u53ef\u6267\u884c\u6e05\u5355' },
      ];
      const supportY = heroY + 420;
      const colW = (XHS_W - m * 2) / 3;
      support.forEach((c, i) => {
        const cx = m + colW * i + colW / 2;
        push(
          makeRoleText(frameId, 'display', c.n, cx, supportY + 40, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            align: 'center',
            color: pal.accent,
            fontFamily: FONT_HEI,
            fontSize: 56,
            bold: true,
          }),
          makeRoleText(frameId, 'caption', c.l, cx, supportY + 120, ramp, {
            name: `${XHS_NAME.hint}${i + 1}`,
            align: 'center',
            color: pal.muted,
            fontFamily: FONT_META,
            fontSize: 22,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'faq': {
      const title = makeRoleText(frameId, 'display', '\u5e38\u89c1\u95ee\u7b54', m, Math.round(XHS_H * 0.1), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.7),
        bold: true,
      });
      const colGap = 36;
      const leftW = Math.round((XHS_W - m * 2 - colGap) * 0.42);
      const rightX = m + leftW + colGap;
      push(
        title,
        makeRoleText(frameId, 'caption', '\u5148\u770b\u8fd9\u4e09\u6761\uff0c\u80fd\u7701\u4e00\u534a\u65f6\u95f4', m, Math.round(XHS_H * 0.18), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.24),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
        makeAccentBar(frameId, {
          x: rightX - colGap / 2 - 1,
          y: Math.round(XHS_H * 0.3),
          width: 2,
          height: Math.round(XHS_H * 0.52),
          fill: pal.surface,
        }),
      );
      const pairs = [
        {
          n: '01',
          q: '\u9700\u8981\u51c6\u5907\n\u4ec0\u4e48\uff1f',
          a: '\u53ea\u8981\u624b\u673a\u548c\n5 \u5206\u949f\u3002\u6253\u5f00\n\u6a21\u677f\uff0c\u6539\u5b57\u6362\u56fe\uff0c\n\u5bfc\u51fa\u5373\u53ef\u3002',
        },
        {
          n: '02',
          q: '\u9002\u5408\n\u65b0\u624b\u5417\uff1f',
          a: '\u9002\u5408\u3002\u6bcf\u4e00\u5c42\n\u90fd\u53ef\u70b9\u9009\u7f16\u8f91\uff0c\n\u4e0d\u7528\u4ece\u96f6\u5f00\u59cb\n\u6392\u7248\u3002',
        },
        {
          n: '03',
          q: '\u591a\u4e45\u80fd\n\u770b\u5230\u6548\u679c\uff1f',
          a: '\u5f53\u5929\u5c31\u80fd\u5b8c\u6210\n\u4e00\u7248\u53ef\u53d1\u5e03\u7a3f\u3002\n\u9879\u76ee\u4fdd\u5b58\u5728\u672c\u673a\uff0c\n\u968f\u65f6\u53ef\u6539\u3002',
        },
      ];
      pairs.forEach((p, i) => {
        const y = Math.round(XHS_H * 0.3) + i * 320;
        push(
          makeRoleText(frameId, 'meta', p.n, m, y, ramp, {
            name: i === 0 ? XHS_NAME.accent : `${XHS_NAME.accent}${i + 1}`,
            color: pal.accent,
            fontFamily: FONT_META,
            fontSize: 20,
            bold: true,
          }),
          makeRoleText(frameId, 'body', p.q, m, y + 48, ramp, {
            name: `${XHS_NAME.item}${i * 2 + 1}`,
            color: pal.ink,
            fontFamily: xhsTitleFont(theme.skin),
            fontSize: 30,
            bold: true,
            lineHeight: 1.25,
          }),
          makeRoleText(frameId, 'body', p.a, rightX, y + 48, ramp, {
            name: `${XHS_NAME.item}${i * 2 + 2}`,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: 24,
            lineHeight: 1.5,
          }),
          makeHairline(frameId, {
            x: m,
            y: y + 260,
            width: XHS_W - m * 2,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'checklist': {
      const title = makeRoleText(frameId, 'display', '\u51fa\u95e8\u524d\u68c0\u67e5', m, Math.round(XHS_H * 0.1), ramp, {
        name: XHS_NAME.title,
        color: pal.ink,
        fontFamily: xhsTitleFont(theme.skin),
        fontSize: titleSize(theme, 0.7),
        bold: true,
      });
      push(
        title,
        makeRoleText(frameId, 'caption', '\u4eca\u65e5\u5fc5\u505a  \u00b7  5 \u9879', m, Math.round(XHS_H * 0.18), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 20,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.24),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const items = [
        '\u5145\u7535 / \u94b1\u5305 / \u94a5\u5319',
        '\u4eca\u65e5\u4e09\u4ef6\u5fc5\u505a',
        '\u4f1a\u8bae\u524d 10 \u5206\u949f\u5230',
        '\u7761\u524d\u6536\u62fe\u684c\u9762',
        '\u660e\u5929\u7b2c\u4e00\u4ef6\u4e8b\u5199\u4e0b',
      ];
      items.forEach((t, i) => {
        const y = Math.round(XHS_H * 0.32) + i * 150;
        push(
          makeCheckBox(frameId, {
            x: m,
            y: y,
            size: 40,
            stroke: pal.accent,
          }),
          makeRoleText(frameId, 'body', t, m + 72, y + 8, ramp, {
            name: `${XHS_NAME.item}${i + 1}`,
            color: pal.ink,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.08),
          }),
          makeHairline(frameId, {
            x: m + 72,
            y: y + 88,
            width: XHS_W - m * 2 - 72,
            stroke: pal.surface,
          }),
        );
      });
      selectId = title.id;
      break;
    }

    case 'quote': {
      push(
        makeRoleText(frameId, 'meta', '\u91d1\u53e5  \u00b7  \u7559\u4e00\u53e5', m, Math.round(XHS_H * 0.12), ramp, {
          name: XHS_NAME.meta,
          color: pal.accent,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.18),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
      );
      const mark = makeRoleText(frameId, 'display', '\u201c', m, Math.round(XHS_H * 0.28), ramp, {
        name: `${XHS_NAME.meta}Q`,
        color: pal.accent,
        fontFamily: FONT_SONG,
        fontSize: 140,
        bold: true,
      });
      mark.opacity = 0.45;
      mark.locked = true;
      const body = makeRoleText(
        frameId,
        'serifQuote',
        '\u628a\u4e00\u53e5\u60f3\u8bf4\u7684\u8bdd\n\u7559\u5728\u8fd9\u91cc',
        m,
        Math.round(XHS_H * 0.44),
        ramp,
        {
          name: XHS_NAME.body,
          color: pal.ink,
          fontFamily: theme.skin === 'memoPaper' ? FONT_KAI : FONT_SONG,
          fontSize: Math.round(ramp.serifQuote * 1.2),
          lineHeight: 1.4,
        },
      );
      push(
        mark,
        body,
        makeAccentBar(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.68),
          width: 72,
          height: 6,
          fill: pal.accent,
        }),
        makeRoleText(frameId, 'caption', '\u2014  \u4eca\u65e5\u7b14\u8bb0', m, Math.round(XHS_H * 0.76), ramp, {
          name: XHS_NAME.hint,
          color: pal.muted,
          fontFamily: FONT_META,
          fontSize: 22,
        }),
      );
      const wm = makeRoleText(frameId, 'script', '\u5ff5', XHS_W - 160, Math.round(XHS_H * 0.55), ramp, {
        name: `${XHS_NAME.meta}Wm`,
        color: pal.accent,
        fontFamily: FONT_XING,
        fontSize: 160,
        align: 'center',
      });
      wm.opacity = 0.08;
      wm.locked = true;
      push(wm);
      selectId = body.id;
      break;
    }

    case 'ending': {
      const mark = makeRoleText(frameId, 'display', '\u201c', m, Math.round(XHS_H * 0.28), ramp, {
        name: `${XHS_NAME.meta}Q`,
        color: pal.accent,
        fontFamily: FONT_SONG,
        fontSize: 140,
        bold: true,
      });
      mark.opacity = 0.35;
      mark.locked = true;
      push(
        makeRoleText(frameId, 'meta', '\u7ed3\u675f\u9875  \u00b7  END', m, Math.round(XHS_H * 0.12), ramp, {
          name: XHS_NAME.meta,
          color: pal.accent,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
        makeHairline(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.18),
          width: XHS_W - m * 2,
          stroke: pal.muted,
        }),
        mark,
      );
      const title = makeRoleText(
        frameId,
        'display',
        '\u628a\u8fd9\u7bc7\n\u7559\u7ed9\u9700\u8981\u7684\u4eba',
        m,
        Math.round(XHS_H * 0.42),
        ramp,
        {
          name: XHS_NAME.title,
          color: pal.ink,
          fontFamily: xhsTitleFont(theme.skin),
          fontSize: titleSize(theme, 0.88),
          bold: true,
          lineHeight: 1.1,
        },
      );
      push(
        title,
        makeAccentBar(frameId, {
          x: m,
          y: Math.round(XHS_H * 0.62),
          width: 72,
          height: 6,
          fill: pal.accent,
        }),
        makeRoleText(
          frameId,
          'body',
          '\u5982\u679c\u6709\u7528\uff0c\u8f6c\u53d1\u7ed9\u670b\u53cb\u4e5f\u884c\u3002\n\u4e0d\u7528\u70b9\u8d5e\u6536\u85cf\u5173\u6ce8\u2014\u2014\u770b\u5b8c\u5c31\u597d\u3002',
          m,
          Math.round(XHS_H * 0.7),
          ramp,
          {
            name: XHS_NAME.body,
            color: pal.muted,
            fontFamily: xhsBodyFont(theme.skin),
            fontSize: Math.round(ramp.body * 1.05),
            lineHeight: 1.55,
          },
        ),
        makeRoleText(frameId, 'fang', '\u4e0b\u4e00\u7bc7\u89c1\u3002', m, Math.round(XHS_H * 0.86), ramp, {
          name: XHS_NAME.hint,
          color: pal.ink,
          fontFamily: FONT_KAI,
          fontSize: 30,
        }),
      );
      selectId = title.id;
      break;
    }

    default: {
      const _e: never = cardType;
      void _e;
    }
  }

  return { nodes, selectId: selectId || nodes[nodes.length - 1]!.id };
}

export function buildXhsCardDocument(
  cardType: XhsCardTypeId,
  themePartial?: Partial<XhsTheme>,
  docName?: string,
): StudioDocument {
  const theme = resolveXhsTheme(themePartial);
  const meta = getXhsCardType(cardType);
  const pal = getXhsPalette(theme.palette);
  const { doc, frameId } = emptyDoc(docName ?? meta.label, 'xhsNote');
  const frame = makeFrame(frameId, XHS_W, XHS_H, xhsFrameName(cardType), pal.bg);
  doc.pages[0]!.name = meta.label;
  const { nodes, selectId } = buildXhsCardNodes(frameId, cardType, theme);
  putAttach(doc, frame, nodes, selectId);
  return doc;
}

export function buildXhsSuiteDocument(
  cardTypes: XhsCardTypeId[],
  themePartial?: Partial<XhsTheme>,
  docName = '\u5c0f\u7ea2\u4e66\u7b14\u8bb0',
): StudioDocument {
  const theme = resolveXhsTheme(themePartial);
  const types = cardTypes.length ? cardTypes : (['cover', 'body', 'ending'] as XhsCardTypeId[]);
  const first = types[0]!;
  const doc = buildXhsCardDocument(first, theme, docName);
  for (let i = 1; i < types.length; i++) {
    const ct = types[i]!;
    const meta = getXhsCardType(ct);
    const pal = getXhsPalette(theme.palette);
    const { frameId } = addPageWithFrame(doc, {
      name: meta.label,
      width: XHS_W,
      height: XHS_H,
      fill: pal.bg,
      activate: false,
    });
    const frame = doc.nodes[frameId] as FrameNode;
    frame.name = xhsFrameName(ct);
    const { nodes } = buildXhsCardNodes(frameId, ct, theme);
    for (const n of nodes) doc.nodes[n.id] = n;
    frame.children = nodes.filter((n) => n.parentId === frameId).map((n) => n.id);
  }
  doc.activePageId = doc.pages[0]!.id;
  applyXhsTheme(doc, theme);
  return doc;
}

export const XHS_SUITE_PRESETS: {
  id: string;
  name: string;
  description: string;
  cardTypes: XhsCardTypeId[];
  theme?: Partial<XhsTheme>;
}[] = [
  {
    id: 'guide',
    name: '\u653b\u7565\u6210\u5957',
    description: '\u5c01\u9762\u2192\u603b\u7ed3\u2192\u6b65\u9aa4\u2192\u7ed3\u5c3e',
    cardTypes: ['cover', 'summary', 'steps', 'ending'],
    theme: { skin: 'magazine', palette: 'mistBlue', bg: 'solid', typeScale: 'lg' },
  },
  {
    id: 'checklist',
    name: '\u6e05\u5355\u6210\u5957',
    description: '\u5c01\u9762\u2192\u6e05\u5355\u2192\u8d34\u58eb\u2192\u7ed3\u5c3e',
    cardTypes: ['cover', 'checklist', 'tips', 'ending'],
    theme: { skin: 'memoPaper', palette: 'amber', bg: 'rules', typeScale: 'lg' },
  },
  {
    id: 'quoteNight',
    name: '\u91d1\u53e5\u591c\u8272',
    description: '\u5927\u5b57\u5c01\u9762\u2192\u91d1\u53e5\u2192\u7ed3\u5c3e',
    cardTypes: ['cover', 'quote', 'ending'],
    theme: { skin: 'bigType', palette: 'night', bg: 'solid', typeScale: 'lg' },
  },
];
