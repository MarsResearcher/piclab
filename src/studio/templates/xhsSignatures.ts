/**
 * Xiaohongshu visual-signature builtins — composition recipes + stock photos.
 * Cohesive PicLab editorial language: confident type, limited palettes, sparse chrome.
 * Strong local palettes; do not run through applyXhsTheme.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { emptyDoc, makeFrame, makeLine, makeShape } from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { loadTemplateAsset, makeCoverImage, makeImageInRect } from './templateAssets';
import { makeVeil, placeTextBelow, textBottom } from './templateCraft';
import { makeRoleText } from './templateType';
import { makeAccentBar } from './xhsCraft';
import {
  FONT_HEI,
  FONT_KAI,
  FONT_META,
  FONT_SANS,
  FONT_SONG,
} from './templatePalettes';
import {
  XHS_SIG_H,
  XHS_SIG_RAMP,
  XHS_SIG_W,
  makeChecklistRows,
  makePhotoGrid,
  makePolaroid,
  makeTapeStrip,
} from './xhsComposition';
import { XHS_JOURNAL_SIGNATURES } from './xhsJournalSignatures';

export type XhsSignatureCategory =
  | 'plog'
  | 'vibe'
  | 'travel'
  | 'knowledge'
  | 'review'
  | 'promo'
  | 'scrapbook'
  | 'cnAesthetic';

const CAT_TAG: Record<XhsSignatureCategory, string> = {
  plog: '生活',
  vibe: '氛围',
  travel: '旅行',
  knowledge: '知识',
  review: '种草',
  promo: '种草',
  scrapbook: '手账',
  cnAesthetic: '国风',
};

function put(doc: StudioDocument, nodes: SceneNode[]): void {
  for (const n of nodes) doc.nodes[n.id] = n;
}

function finish(doc: StudioDocument, frame: FrameNode, nodes: SceneNode[]): StudioDocument {
  frame.children.push(...nodes.map((n) => n.id));
  put(doc, [frame, ...nodes]);
  return doc;
}

function sigMeta(
  id: string,
  name: string,
  description: string,
  category: XhsSignatureCategory,
  extraTags: string[] = [],
): Pick<BuiltinTemplate, 'id' | 'name' | 'description' | 'sceneId' | 'tags'> {
  return {
    id: `builtin-xhs-${id}`,
    name,
    description,
    sceneId: 'xhsNote',
    tags: ['签名', CAT_TAG[category], '摄影', ...extraTags],
  };
}

/* 1 — plog: hero food + twin stills, type docked on photo (no glass masthead) */
const sigPlogTriptych: BuiltinTemplate = {
  ...sigMeta('sig-plog-triptych', '今日慢生活 · Plog', '顶图主菜 + 双槽细节 + 底栏标题', 'plog'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#FFF8F0';
    const { doc, frameId } = emptyDoc('今日慢生活', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A1510');
    // Cohesive food set — no mismatched city/coffee-as-decoration
    const hero = await loadTemplateAsset('food');
    const a = await loadTemplateAsset('still');
    const b = await loadTemplateAsset('market');
    const gap = 12;
    const pad = 0;
    const heroH = 820;
    const cellH = H - heroH - gap;
    const cellW = (W - gap) / 2;
    const nodes: SceneNode[] = [
      makeImageInRect(frameId, assets, hero, pad, 0, W, heroH, {
        name: '槽位1',
        locked: true,
        focusX: 0.5,
        focusY: 0.42,
      }),
      makeImageInRect(frameId, assets, a, 0, heroH + gap, cellW, cellH, {
        name: '槽位2',
        locked: true,
        focusX: 0.5,
        focusY: 0.4,
      }),
      makeImageInRect(frameId, assets, b, cellW + gap, heroH + gap, cellW, cellH, {
        name: '槽位3',
        locked: true,
        focusX: 0.45,
        focusY: 0.35,
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 220,
        width: W,
        height: 220,
        fill: 'linear-gradient(180deg, rgba(18,12,8,0) 0%, rgba(18,12,8,0.72) 100%)',
        name: '标题晕',
      }),
      makeRoleText(frameId, 'meta', '午后市集  ·  3 张', 56, heroH - 118, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(255,248,240,0.7)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '今日慢生活', 56, heroH - 52, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 52,
        bold: true,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 2 — ocean: photo-led aerial · title sits on the calm sand band (left) */
const sigVibeScriptOcean: BuiltinTemplate = {
  ...sigMeta('sig-vibe-script-ocean', '航拍海岸 · 封面', '沙带字区 + 浪线视觉锤', 'vibe'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#0E1A22';
    const left = 80;
    const { doc, frameId } = emptyDoc('航拍海岸', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#0A1820');
    const photo = await loadTemplateAsset('ocean');
    // Bias crop slightly left so sand (type zone) stays generous in 3:4.
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.28,
        focusY: 0.48,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: Math.round(W * 0.5),
        height: H,
        fill: 'linear-gradient(90deg, rgba(250,246,238,0.3) 0%, rgba(250,246,238,0.1) 55%, rgba(250,246,238,0) 100%)',
        name: '沙带晕',
      }),
      makeRoleText(frameId, 'meta', '空中浪线  ·  航拍', left, 172, XHS_SIG_RAMP, {
        name: '地点',
        color: 'rgba(14,26,34,0.56)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '跟浪线走', left, 264, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 72,
        bold: true,
      }),
      makeLine(frameId, left, 312, 80, 0, {
        stroke: 'rgba(14,26,34,0.3)',
        strokeWidth: 2,
        name: '对位线',
        locked: true,
      }),
      makeRoleText(frameId, 'fang', '把假期写成一条白线', left, 358, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(14,26,34,0.5)',
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      makeRoleText(frameId, 'meta', '海岸笔记  ·  周末', left, H - 148, XHS_SIG_RAMP, {
        name: '刊脚',
        color: 'rgba(14,26,34,0.4)',
        fontFamily: FONT_META,
        fontSize: 15,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 3 — ridge silhouette: type-led · Chinese Hei in calm sky, photo as stage */
const sigTypeCollisionField: BuiltinTemplate = {
  ...sigMeta('sig-type-collision-field', '脊线宣言', '剪影山脊 + 天空大字', 'vibe'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#1A120C';
    const bone = '#FFF4E6';
    const { doc, frameId } = emptyDoc('脊线宣言', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1C1410');
    const photo = await loadTemplateAsset('desert');
    // Bias slightly upward so the quiet sky band is deeper for the type stack.
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.48,
        focusY: 0.18,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(H * 0.44),
        fill: 'linear-gradient(180deg, rgba(255,244,230,0.24) 0%, rgba(255,244,230,0.08) 58%, rgba(255,244,230,0) 100%)',
        name: '天空晕',
      }),
      makeVeil(frameId, {
        x: 0,
        y: H - 168,
        width: W,
        height: 168,
        fill: 'linear-gradient(180deg, rgba(10,6,4,0) 0%, rgba(10,6,4,0.55) 100%)',
        name: '刊脚晕',
      }),
      makeRoleText(frameId, 'meta', '沙脊旷野  ·  剪影', W / 2, 168, XHS_SIG_RAMP, {
        name: '地点',
        align: 'center',
        color: 'rgba(26,18,12,0.5)',
        fontFamily: FONT_META,
        fontSize: 15,
      }),
      makeRoleText(frameId, 'display', '这一年\n向外走', W / 2, 268, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 72,
        bold: true,
        lineHeight: 1.05,
      }),
      makeLine(frameId, W / 2 - 22, 378, 44, 0, {
        stroke: 'rgba(26,18,12,0.28)',
        strokeWidth: 1.5,
        name: '对位线',
        locked: true,
      }),
      makeRoleText(frameId, 'fang', '把脚印留在脊线上', W / 2, 412, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(26,18,12,0.64)',
        fontFamily: FONT_KAI,
        fontSize: 21,
      }),
      makeRoleText(frameId, 'meta', '开放脊线  ·  2026', W / 2, H - 128, XHS_SIG_RAMP, {
        name: '刊脚',
        align: 'center',
        color: bone,
        fontFamily: FONT_META,
        fontSize: 15,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 4 — polaroid scrap: one hero frame + small overlap, Chinese masthead */
const sigScrapPolaroid: BuiltinTemplate = {
  ...sigMeta('sig-scrap-polaroid', '宝丽来拼贴', '大相框 + 小叠片 + 纸场刊头', 'scrapbook'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const bone = '#EFE6DA';
    const ink = '#1F1812';
    const tape = '#B89578';
    const { doc, frameId } = emptyDoc('宝丽来拼贴', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', bone);
    // Flowers + portrait — scrapbook diary, not coffee-as-decoration
    const a = await loadTemplateAsset('flowers');
    const b = await loadTemplateAsset('portrait');
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: bone, name: '底场' }),
      makeRoleText(frameId, 'meta', '周末胶片  ·  02', 64, 88, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(31,24,18,0.5)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '把光留住', 64, 148, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_SONG,
        fontSize: 52,
      }),
      ...makePolaroid(frameId, assets, a, {
        x: 110,
        y: 240,
        width: 620,
        height: 780,
        deg: -3.5,
        footer: 64,
        slotName: '槽位1',
      }),
      ...makePolaroid(frameId, assets, b, {
        x: 560,
        y: 620,
        width: 380,
        height: 480,
        deg: 6,
        footer: 48,
        slotName: '槽位2',
      }),
      makeTapeStrip(frameId, { x: 280, y: 220, width: 180, height: 34, fill: tape, deg: -12 }),
      makeRoleText(frameId, 'fang', '一束花，一次出门', 64, H - 72, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(31,24,18,0.55)',
        fontFamily: FONT_KAI,
        fontSize: 22,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 5 — quote dock: photo-led Wanaka dusk · type anchored to sky band */
const sigQuoteDock: BuiltinTemplate = {
  ...sigMeta('sig-quote-dock', '湖树暮色', '全出血湖景 + 天空金句', 'vibe'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const { doc, frameId } = emptyDoc('湖树暮色', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A1424');
    const photo = await loadTemplateAsset('mist');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.55,
        focusY: 0.28,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(H * 0.44),
        fill: 'linear-gradient(180deg, rgba(14,8,28,0.5) 0%, rgba(14,8,28,0.22) 52%, rgba(14,8,28,0) 100%)',
        name: '天空晕',
      }),
      makeRoleText(frameId, 'meta', '湖树暮色  ·  蓝调时刻', W / 2, 172, XHS_SIG_RAMP, {
        name: '地点',
        align: 'center',
        color: 'rgba(255,248,255,0.72)',
        fontFamily: FONT_META,
        fontSize: 15,
      }),
      makeRoleText(frameId, 'display', '等风来', W / 2, 272, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: '#FFFFFF',
        fontFamily: FONT_SANS,
        fontSize: 72,
        bold: true,
      }),
      makeRoleText(frameId, 'fang', '湖面比心情更平静', W / 2, 348, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(255,250,255,0.92)',
        fontFamily: FONT_SANS,
        fontSize: 24,
      }),
      makeLine(frameId, W / 2 - 22, 392, 44, 0, {
        stroke: 'rgba(255,250,255,0.4)',
        strokeWidth: 1.5,
        name: '对位线',
        locked: true,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 6 — urban training log: honest run + lift plates (not city aerial / hallway) */
const sigGridFitness: BuiltinTemplate = {
  ...sigMeta('sig-grid-fitness', '城市训练周记', '跑道主图 + 力量细节 + 周计划', 'plog'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#0E0E10';
    const bone = '#F2F0EA';
    const accent = '#C8BF9A';
    const { doc, frameId } = emptyDoc('城市训练周记', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', ink);
    // Honest movement set — track runners + barbell detail
    const hero = await loadTemplateAsset('run');
    const detail = await loadTemplateAsset('lift');
    const pad = 48;
    // Shorter hero so the plan field owns the lower 3:4 — no empty black void.
    const heroH = 540;
    // Tall lift panel beside the full plan column (box-sized crop, no overshoot).
    const thumbW = 220;
    const listX = pad + thumbW + 40;
    const listTop = heroH + 48;
    const listBottom = H - 112;
    const thumbH = listBottom - listTop;
    const plan = [
      { day: '一', item: '轻松跑', metric: '6 km' },
      { day: '三', item: '间歇', metric: '8×400' },
      { day: '五', item: '力量 + 核心', metric: '45 min' },
      { day: '日', item: '长距离', metric: '14 km' },
    ];
    const rowH = Math.floor((listBottom - listTop) / plan.length);
    const metricX = W - pad;
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: ink, name: '底场' }),
      makeImageInRect(frameId, assets, hero, 0, 0, W, heroH, {
        name: '槽位1',
        locked: true,
        focusX: 0.5,
        focusY: 0.45,
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 180,
        width: W,
        height: 180,
        fill: 'linear-gradient(180deg, rgba(14,14,16,0) 0%, rgba(14,14,16,0.95) 100%)',
        name: '衔接晕',
      }),
      makeImageInRect(frameId, assets, detail, pad, listTop, thumbW, thumbH, {
        name: '槽位2',
        mask: 'roundRect',
        maskRadius: 6,
        locked: true,
        focusX: 0.52,
        focusY: 0.48,
      }),
      makeRoleText(frameId, 'meta', '城市跑步  ·  第 12 周', pad, 64, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(242,240,234,0.72)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '本周训练', pad, heroH - 64, XHS_SIG_RAMP, {
        name: '标题',
        color: bone,
        fontFamily: FONT_HEI,
        fontSize: 52,
        bold: true,
      }),
      makeLine(frameId, pad, heroH - 12, 72, 0, {
        stroke: 'rgba(200,191,154,0.55)',
        strokeWidth: 2,
        name: '题下线',
        locked: true,
      }),
    ];
    plan.forEach((row, i) => {
      const y = listTop + i * rowH;
      const textY = y + Math.round(rowH / 2) - 18;
      nodes.push(
        makeRoleText(frameId, 'meta', row.day, listX, textY, XHS_SIG_RAMP, {
          name: `日${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 28,
          bold: true,
        }),
        makeRoleText(frameId, 'body', row.item, listX + 56, textY + 2, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: bone,
          fontFamily: FONT_SANS,
          fontSize: 32,
        }),
        makeRoleText(frameId, 'meta', row.metric, metricX, textY + 4, XHS_SIG_RAMP, {
          name: `量${i + 1}`,
          color: 'rgba(242,240,234,0.7)',
          align: 'right',
          fontFamily: FONT_META,
          fontSize: 24,
          bold: true,
        }),
        makeLine(frameId, listX, y + rowH - 4, W - pad - listX, 0, {
          stroke: 'rgba(242,240,234,0.14)',
          strokeWidth: 1,
          name: `线${i + 1}`,
          locked: true,
        }),
      );
    });
    nodes.push(
      // 6 km + 8×400 (3.2 km) + 14 km ≈ 23 km; strength day is separate.
      makeRoleText(frameId, 'meta', '合计  ·  跑量 23 km  ·  力量 1 次', pad, H - 56, XHS_SIG_RAMP, {
        name: '刊脚',
        color: 'rgba(242,240,234,0.52)',
        fontFamily: FONT_META,
        fontSize: 20,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 7 — vlog cover: single neon night field + solid type (no outline / fake chrome / second photo) */
const sigVlogBurst: BuiltinTemplate = {
  ...sigMeta('sig-vlog-burst', '夜出记录 · Vlog', '夜景全出血 + 实心刊头（单图诚实）', 'vibe'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const bone = '#FFF8EC';
    const { doc, frameId } = emptyDoc('夜出记录', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#0C0A10');
    const field = await loadTemplateAsset('neon');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, field, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.42,
        focusY: 0.35,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(H * 0.48),
        fill: 'linear-gradient(180deg, rgba(8,6,14,0.55) 0%, rgba(8,6,14,0.18) 55%, rgba(8,6,14,0) 100%)',
        name: '天空晕',
      }),
      makeVeil(frameId, {
        x: 0,
        y: H - 280,
        width: W,
        height: 280,
        fill: 'linear-gradient(180deg, rgba(8,6,14,0) 0%, rgba(8,6,14,0.72) 100%)',
        name: '刊脚晕',
      }),
      makeRoleText(frameId, 'meta', '第 07 集  ·  夜出', 56, 120, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(255,248,236,0.72)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '今天也要\n出门走走', 56, 260, XHS_SIG_RAMP, {
        name: '标题',
        color: bone,
        fontFamily: FONT_HEI,
        fontSize: 64,
        bold: true,
        lineHeight: 1.08,
      }),
      makeLine(frameId, 56, 410, 64, 0, {
        stroke: 'rgba(255,248,236,0.45)',
        strokeWidth: 2,
        name: '对位线',
        locked: true,
      }),
      makeRoleText(frameId, 'fang', '把路过写成一集', 56, 458, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(255,248,236,0.75)',
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      makeRoleText(frameId, 'meta', '夜行  ·  散步', 56, H - 88, XHS_SIG_RAMP, {
        name: '刊脚',
        color: 'rgba(255,248,236,0.45)',
        fontFamily: FONT_META,
        fontSize: 15,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 8 — travel checklist: alpine cloud-sea hero + grounded pack list */
const sigChecklistTravel: BuiltinTemplate = {
  ...sigMeta('sig-checklist-travel', '海拔清单卡', '云上海拔顶图 + 打包清单', 'travel', ['知识']),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const surface = '#F7F3EA';
    const ink = '#141A22';
    const accent = '#3D5A6C';
    const left = 56;
    const { doc, frameId } = emptyDoc('海拔清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A2430');
    const photo = await loadTemplateAsset('alpine');
    // Bias hard to sky: title lives in the luminous band above the ridge, never on peaks.
    const heroH = 560;
    const nodes: SceneNode[] = [
      makeImageInRect(frameId, assets, photo, 0, 0, W, heroH, {
        name: '底图',
        locked: true,
        focusX: 0.38,
        focusY: 0.06,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(heroH * 0.38),
        fill: 'linear-gradient(180deg, rgba(247,243,234,0.28) 0%, rgba(247,243,234,0.1) 65%, rgba(247,243,234,0) 100%)',
        name: '天空晕',
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 120,
        width: W,
        height: 120,
        fill: 'linear-gradient(180deg, rgba(20,26,34,0) 0%, rgba(20,26,34,0.28) 100%)',
        name: '衔接晕',
      }),
      makeRoleText(frameId, 'meta', '云上海拔  ·  3100 m', left, 160, XHS_SIG_RAMP, {
        name: '地点',
        color: 'rgba(20,26,34,0.58)',
        fontFamily: FONT_META,
        fontSize: 15,
      }),
      makeRoleText(frameId, 'display', '上山前清单', left, 218, XHS_SIG_RAMP, {
        name: '顶标',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 44,
        bold: true,
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 28,
        width: W,
        height: H - heroH + 28,
        fill: surface,
        name: '信息卡',
      }),
      makeAccentBar(frameId, { x: left, y: heroH + 20, width: 56, height: 5, fill: accent }),
      makeRoleText(frameId, 'display', '高海拔周末包', left, heroH + 72, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 36,
        bold: true,
      }),
      makeRoleText(frameId, 'caption', '出发前  ·  勾选再走', left, heroH + 116, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(20,26,34,0.45)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      ...makeChecklistRows(frameId, {
        x: left,
        y: heroH + 168,
        width: W - left * 2,
        rowH: 66,
        items: [
          '冲锋衣 + 薄抓绒',
          '头灯 / 备用电池',
          '高热量零食与水',
          '防晒与护唇膏',
          '身份证件复印件',
        ],
        ink,
        accent,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 9 — cafe tasting board: dedicated cafe plates (never share Plog/Polaroid stock) */
const sigCompareTable: BuiltinTemplate = {
  ...sigMeta('sig-compare-table', '本周探店测评', '2×2 美食格 + 分数叠层', 'review'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#14110E';
    const bone = '#FFF8F0';
    const accent = '#E8C9A8';
    const { doc, frameId } = emptyDoc('本周探店测评', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    // Own cafe set — bakery / drink / noodles / dessert (not Plog food/still/market)
    const imgs = await Promise.all([
      loadTemplateAsset('noodles'),
      loadTemplateAsset('bakery'),
      loadTemplateAsset('drink'),
      loadTemplateAsset('dessert'),
    ]);
    const cards = [
      { name: '虾汤拉面', score: '9.2', note: '汤底清亮' },
      { name: '全麦切片', score: '9.0', note: '外脆内软' },
      { name: '青柠冷泡', score: '8.8', note: '尾韵干净' },
      { name: '莓果千层', score: '8.6', note: '酸甜刚好' },
    ];
    const pad = 40;
    const headH = 220;
    const gap = 12;
    const gridY = headH;
    const gridH = H - gridY - pad;
    const cellW = (W - pad * 2 - gap) / 2;
    const cellH = (gridH - gap) / 2;
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      makeRoleText(frameId, 'meta', '探店笔记  ·  4 家', pad, 88, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(255,248,240,0.55)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '本周探店', pad, 156, XHS_SIG_RAMP, {
        name: '标题',
        color: bone,
        fontFamily: FONT_HEI,
        fontSize: 52,
        bold: true,
      }),
    ];
    cards.forEach((card, i) => {
      const c = i % 2;
      const r = Math.floor(i / 2);
      const x = pad + c * (cellW + gap);
      const y = gridY + r * (cellH + gap);
      const img = imgs[i]!;
      nodes.push(
        makeImageInRect(frameId, assets, img, x, y, cellW, cellH, {
          name: `槽位${i + 1}`,
          mask: 'roundRect',
          maskRadius: 8,
          locked: true,
          focusX: 0.5,
          focusY: 0.4,
        }),
        makeVeil(frameId, {
          x,
          y: y + cellH - 140,
          width: cellW,
          height: 140,
          fill: 'linear-gradient(180deg, rgba(10,8,6,0) 0%, rgba(10,8,6,0.88) 100%)',
          name: `底晕${i + 1}`,
        }),
        makeRoleText(frameId, 'meta', card.score, x + 20, y + cellH - 88, XHS_SIG_RAMP, {
          name: `分${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'display', card.name, x + 20, y + cellH - 44, XHS_SIG_RAMP, {
          name: `名${i + 1}`,
          color: bone,
          fontFamily: FONT_HEI,
          fontSize: 26,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', card.note, x + cellW - 20, y + cellH - 44, XHS_SIG_RAMP, {
          name: `注${i + 1}`,
          align: 'right',
          color: 'rgba(255,248,240,0.55)',
          fontFamily: FONT_SANS,
          fontSize: 16,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 10 — travel listicle 2x2: four distinct scenic places, concrete hooks */
const sigTravelListicle: BuiltinTemplate = {
  ...sigMeta('sig-travel-listicle', '四季路线 · 2×2', '顶刊头 + 四站风景格', 'travel'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#F4F0E6';
    const field = '#12161C';
    const { doc, frameId } = emptyDoc('四季路线', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const imgs = await Promise.all([
      loadTemplateAsset('hills'),
      loadTemplateAsset('snow'),
      loadTemplateAsset('desert'),
      loadTemplateAsset('ocean'),
    ]);
    const labels = [
      { place: '湖岸晨雾', hook: '春' },
      { place: '雪线松林', hook: '冬' },
      { place: '金色沙脊', hook: '秋' },
      { place: '海岸浪线', hook: '夏' },
    ];
    const pad = 40;
    // Header band above the 2×2 grid (cover crops are box-sized; no overshoot).
    const gridY = 304;
    const gridH = H - gridY - 44;
    const gap = 10;
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      ...makePhotoGrid(frameId, assets, imgs, {
        x: pad,
        y: gridY,
        width: W - pad * 2,
        height: gridH,
        cols: 2,
        rows: 2,
        gap,
        radius: 6,
      }),
    ];
    nodes.push(
      makeRoleText(frameId, 'meta', '四季路线  ·  四站', pad, 168, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(244,240,230,0.55)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '四季四站', pad, 232, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 58,
        bold: true,
      }),
      makeRoleText(frameId, 'fang', '挑一个天气就出发', pad, 286, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(244,240,230,0.55)',
        fontFamily: FONT_KAI,
        fontSize: 20,
      }),
    );
    const cellW = (W - pad * 2 - gap) / 2;
    const cellH = (gridH - gap) / 2;
    labels.forEach((lab, i) => {
      const c = i % 2;
      const r = Math.floor(i / 2);
      const cx = pad + c * (cellW + gap);
      const cy = gridY + r * (cellH + gap);
      const inset = 24;
      nodes.push(
        makeVeil(frameId, {
          x: cx,
          y: cy + cellH - 124,
          width: cellW,
          height: 124,
          fill: 'linear-gradient(180deg, rgba(10,12,16,0) 0%, rgba(10,12,16,0.58) 42%, rgba(10,12,16,0.9) 100%)',
          name: `底晕${i + 1}`,
        }),
        makeRoleText(frameId, 'meta', lab.hook, cx + inset, cy + cellH - 64, XHS_SIG_RAMP, {
          name: `季${i + 1}`,
          color: 'rgba(244,240,230,0.72)',
          fontFamily: FONT_META,
          fontSize: 14,
        }),
        makeRoleText(frameId, 'display', lab.place, cx + inset, cy + cellH - 28, XHS_SIG_RAMP, {
          name: `地点${i + 1}`,
          color: ink,
          fontFamily: FONT_HEI,
          fontSize: 26,
          bold: true,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 11 — memo habits: no fake UI emoji bar, soft highlight */
const sigMemoUiHabits: BuiltinTemplate = {
  ...sigMeta('sig-memo-ui-habits', '记事本 · 习惯', '笔记本纸纹 + 晨午晚三带 + 周打卡', 'knowledge'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const paper = '#FAF7F0';
    const ink = '#1A1510';
    const hi = '#EFE2C8';
    const tape = '#C4A882';
    const { doc, frameId } = emptyDoc('记事本习惯', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', paper);
    // Dedicated notebook plate — not the open-book `paper` reserved elsewhere.
    // Stronger grain so the planner reads as stationery, not a flat cream UI.
    const paperTex = await loadTemplateAsset('notebook');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, paperTex, W, H, {
        name: '底图',
        locked: true,
        opacity: 0.68,
        focusX: 0.45,
        focusY: 0.55,
      }),
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: 'rgba(250,247,240,0.52)', name: '底场' }),
      makeTapeStrip(frameId, {
        x: W - 210,
        y: 48,
        width: 132,
        height: 30,
        fill: tape,
        deg: 8,
      }),
    ];
    for (let x = 64; x < W - 40; x += 72) {
      for (let y = 200; y < H - 280; y += 72) {
        nodes.push(
          makeShape(frameId, 'ellipse', {
            x: x - 1.5,
            y: y - 1.5,
            width: 3,
            height: 3,
            fill: 'rgba(26,21,16,0.12)',
            name: '方格点',
            locked: true,
          }),
        );
      }
    }

    const title = makeRoleText(frameId, 'display', '一日学习习惯', 64, 72, XHS_SIG_RAMP, {
      name: '标题',
      color: ink,
      fontFamily: FONT_HEI,
      fontSize: 46,
      bold: true,
    });
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '开学季  ·  按晨 / 午 / 晚拆开', 64, 0, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(26,21,16,0.45)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      22,
    );
    nodes.push(
      title,
      sub,
      makeLine(frameId, 64, textBottom(title) + 12, 120, 0, {
        stroke: ink,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
    );

    const bands = [
      {
        when: '晨',
        clock: '07:00–09:00',
        items: [
          { t: '早起先喝水', d: '起床第一杯，温的就好' },
          { t: '单词卡 20 个', d: '通勤路上翻完一叠' },
        ],
      },
      {
        when: '午',
        clock: '12:30–14:00',
        items: [
          { t: '跟人讲一遍', d: '讲清楚才算真学会' },
          { t: '周末复盘一次', d: '三行：做成 / 卡壳 / 下周' },
        ],
      },
      {
        when: '晚',
        clock: '21:00–22:30',
        items: [
          { t: '数字排毒', d: '九点后把手机留在客厅' },
          { t: '睡前写三行', d: '别写长，写完就关灯' },
        ],
      },
    ];

    const weekY = H - 220;
    const bandTop = textBottom(sub) + 36;
    const bandH = (weekY - 36 - bandTop - 24) / bands.length;
    bands.forEach((band, bi) => {
      const y = bandTop + bi * (bandH + 12);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x: 48,
          y,
          width: W - 96,
          height: bandH,
          fill: bi === 1 ? hi : 'rgba(26,21,16,0.035)',
          stroke: 'rgba(26,21,16,0.1)',
          strokeWidth: 1,
          cornerRadius: 16,
          name: `时段底${bi + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'display', band.when, 84, y + bandH * 0.42, XHS_SIG_RAMP, {
          name: `时段${bi + 1}`,
          color: ink,
          fontFamily: FONT_HEI,
          fontSize: 40,
          bold: true,
        }),
        makeRoleText(frameId, 'meta', band.clock, 84, y + bandH * 0.68, XHS_SIG_RAMP, {
          name: `钟点${bi + 1}`,
          color: 'rgba(26,21,16,0.45)',
          fontFamily: FONT_META,
          fontSize: 16,
        }),
      );
      band.items.forEach((item, ii) => {
        const ix = 220 + ii * 400;
        nodes.push(
          makeRoleText(frameId, 'body', item.t, ix, y + bandH * 0.34, XHS_SIG_RAMP, {
            name: `习惯${bi + 1}-${ii + 1}`,
            color: ink,
            fontFamily: FONT_HEI,
            fontSize: 28,
            bold: true,
          }),
          makeRoleText(frameId, 'caption', item.d, ix, y + bandH * 0.62, XHS_SIG_RAMP, {
            name: `习惯说${bi + 1}-${ii + 1}`,
            color: 'rgba(26,21,16,0.48)',
            fontFamily: FONT_SANS,
            fontSize: 20,
          }),
        );
      });
    });

    const days = ['一', '二', '三', '四', '五', '六', '日'];
    nodes.push(
      makeLine(frameId, 64, weekY - 24, W - 128, 0, {
        stroke: 'rgba(26,21,16,0.12)',
        strokeWidth: 1,
        name: '周分隔',
        locked: true,
      }),
      makeRoleText(frameId, 'meta', '本周打卡', 64, weekY + 8, XHS_SIG_RAMP, {
        name: '周标',
        color: 'rgba(26,21,16,0.5)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
    );
    days.forEach((d, i) => {
      const x = 64 + i * 140;
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y: weekY + 48,
          width: 112,
          height: 88,
          fill: i < 3 ? 'rgba(26,21,16,0.08)' : 'rgba(26,21,16,0.03)',
          stroke: 'rgba(26,21,16,0.16)',
          strokeWidth: 1,
          cornerRadius: 10,
          name: `日格${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', d, x + 56, weekY + 78, XHS_SIG_RAMP, {
          name: `曜日${i + 1}`,
          align: 'center',
          color: ink,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', i < 3 ? '✓' : '·', x + 56, weekY + 112, XHS_SIG_RAMP, {
          name: `勾${i + 1}`,
          align: 'center',
          color: i < 3 ? ink : 'rgba(26,21,16,0.28)',
          fontFamily: FONT_SANS,
          fontSize: 18,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 12 — promo: product hero (headphones) + clean price slab — photo matches SKU */
const sigPromoPrice: BuiltinTemplate = {
  ...sigMeta('sig-promo-price', '耳机套装价签', '产品主图 + 价签明细（图文一致）', 'promo'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#0C0B0A';
    const bone = '#FFF8EC';
    const accent = '#C45C3A';
    const { doc, frameId } = emptyDoc('耳机套装价签', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', ink);
    const photo = await loadTemplateAsset('product');
    const heroH = 760;
    const nodes: SceneNode[] = [
      makeImageInRect(frameId, assets, photo, 0, 0, W, heroH, {
        name: '底图',
        locked: true,
        focusX: 0.5,
        focusY: 0.45,
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 200,
        width: W,
        height: 200,
        fill: 'linear-gradient(180deg, rgba(12,11,10,0) 0%, rgba(12,11,10,0.55) 100%)',
        name: '衔接晕',
      }),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 40,
        width: W,
        height: H - heroH + 40,
        fill: bone,
        name: '价签区',
      }),
      makeRoleText(frameId, 'meta', '限时套装  ·  含礼盒', 56, 88, XHS_SIG_RAMP, {
        name: '标签',
        color: 'rgba(255,248,236,0.78)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '降噪耳机\n礼盒套装', 56, 180, XHS_SIG_RAMP, {
        name: '标题',
        color: bone,
        fontFamily: FONT_HEI,
        fontSize: 56,
        bold: true,
        lineHeight: 1.08,
      }),
      makeAccentBar(frameId, { x: 56, y: heroH + 36, width: 48, height: 5, fill: accent }),
      makeRoleText(frameId, 'display', '¥1068', 56, heroH + 110, XHS_SIG_RAMP, {
        name: '总价',
        color: accent,
        fontFamily: FONT_HEI,
        fontSize: 56,
        bold: true,
      }),
      makeRoleText(frameId, 'meta', '套装价', W - 56, heroH + 118, XHS_SIG_RAMP, {
        name: '价注',
        align: 'right',
        color: 'rgba(12,11,10,0.45)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    ];
    const rows = [
      { label: '主品耳机', price: '¥688' },
      { label: '限时礼盒', price: '¥280' },
      { label: '延保一年', price: '¥100' },
    ];
    rows.forEach((row, i) => {
      const y = heroH + 200 + i * 72;
      nodes.push(
        makeLine(frameId, 56, y - 18, W - 112, 0, {
          stroke: 'rgba(12,11,10,0.1)',
          strokeWidth: 1,
          name: `线${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'body', row.label, 56, y + 8, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: ink,
          fontFamily: FONT_SANS,
          fontSize: 26,
        }),
        makeRoleText(frameId, 'body', row.price, W - 56, y + 8, XHS_SIG_RAMP, {
          name: `价格${i + 1}`,
          align: 'right',
          color: ink,
          fontFamily: FONT_META,
          fontSize: 24,
          bold: true,
        }),
      );
    });
    nodes.push(
      makeRoleText(frameId, 'caption', '服务说明以店内为准', W / 2, H - 56, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(12,11,10,0.4)',
        fontFamily: FONT_SANS,
        fontSize: 16,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

export const XHS_SIGNATURE_BUILTINS: BuiltinTemplate[] = [
  ...XHS_JOURNAL_SIGNATURES,
  sigPlogTriptych,
  sigVibeScriptOcean,
  sigTypeCollisionField,
  sigScrapPolaroid,
  sigQuoteDock,
  sigGridFitness,
  sigVlogBurst,
  sigChecklistTravel,
  sigCompareTable,
  sigTravelListicle,
  sigMemoUiHabits,
  sigPromoPrice,
];

export function listXhsSignatureBuiltins(): BuiltinTemplate[] {
  return [...XHS_SIGNATURE_BUILTINS];
}
