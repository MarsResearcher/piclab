/**
 * Xiaohongshu visual-signature builtins — composition recipes + stock photos.
 * Cohesive PicLab editorial language: confident type, limited palettes, sparse chrome.
 * Strong local palettes; do not run through applyXhsTheme.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { emptyDoc, makeFrame, makeLine, makeShape } from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { loadTemplateAsset, makeCoverImage, makeImageInRect } from './templateAssets';
import { makeVeil } from './templateCraft';
import { makeRoleText, withHalo } from './templateType';
import { makeAccentBar, makeNumberBadge, makePillBadge } from './xhsCraft';
import {
  FONT_HEI,
  FONT_KAI,
  FONT_LATIN_DISPLAY,
  FONT_LATIN_SERIF,
  FONT_META,
  FONT_SANS,
  FONT_SONG,
} from './templatePalettes';
import {
  XHS_SIG_H,
  XHS_SIG_RAMP,
  XHS_SIG_W,
  makeChecklistRows,
  makeCompareTable,
  makeGlassPanel,
  makeOutlinedDisplayText,
  makePhotoGrid,
  makePolaroid,
  makePriceModule,
  makeTapeStrip,
  makeVideoChrome,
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

/* 1 — triptych plog: photo strips + hairline title dock, no HOT badge */
const sigPlogTriptych: BuiltinTemplate = {
  ...sigMeta('sig-plog-triptych', '三横条 · Plog', '三槽生活感拼贴 + 中带标题', 'plog'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const { doc, frameId } = emptyDoc('三横条 Plog', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A1510');
    // Warm-tone set: food / coffee / market — bowl reads as hero band
    const a = await loadTemplateAsset('food');
    const b = await loadTemplateAsset('still');
    const c = await loadTemplateAsset('market');
    const gap = 10;
    const band = (H - gap * 2) / 3;
    const nodes: SceneNode[] = [
      makeImageInRect(frameId, assets, a, 0, 0, W, band, { name: '槽位1', locked: true }),
      makeImageInRect(frameId, assets, b, 0, band + gap, W, band, { name: '槽位2', locked: true }),
      makeImageInRect(frameId, assets, c, 0, (band + gap) * 2, W, band, {
        name: '槽位3',
        locked: true,
      }),
      makeGlassPanel(frameId, {
        x: 96,
        y: band + gap + band / 2 - 58,
        width: W - 192,
        height: 116,
        fill: 'rgba(255,252,248,0.94)',
        radius: 6,
      }),
      makeRoleText(frameId, 'display', '今日份生活', W / 2, band + gap + band / 2 - 10, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: '#1A1510',
        fontFamily: FONT_SONG,
        fontSize: 44,
      }),
      makeRoleText(frameId, 'meta', 'PLOG  ·  SLOW AFTERNOON', W / 2, band + gap + band / 2 + 34, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(26,21,16,0.48)',
        fontFamily: FONT_META,
        fontSize: 15,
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
    const { doc, frameId } = emptyDoc('航拍海岸', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#0A1820');
    const photo = await loadTemplateAsset('ocean');
    // Bias crop slightly left so sand (type zone) stays generous in 3:4.
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.32,
        focusY: 0.5,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: Math.round(W * 0.46),
        height: H,
        fill: 'linear-gradient(90deg, rgba(250,246,238,0.22) 0%, rgba(250,246,238,0.08) 55%, rgba(250,246,238,0) 100%)',
        name: '沙带晕',
      }),
      makeRoleText(frameId, 'meta', '马尔代夫  ·  航拍', 64, 168, XHS_SIG_RAMP, {
        name: '地点',
        color: 'rgba(14,26,34,0.62)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '跟浪线走', 64, 280, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 72,
        bold: true,
      }),
      makeLine(frameId, 64, 332, 96, 0, {
        stroke: 'rgba(14,26,34,0.35)',
        strokeWidth: 2,
        name: '对位线',
        locked: true,
      }),
      makeRoleText(frameId, 'fang', '把假期写成一条白线', 64, 380, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(14,26,34,0.55)',
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      makeRoleText(frameId, 'meta', 'COAST  ·  NOTE', 64, H - 96, XHS_SIG_RAMP, {
        name: '刊脚',
        color: 'rgba(14,26,34,0.4)',
        fontFamily: FONT_META,
        fontSize: 16,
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
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.55,
        focusY: 0.42,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(H * 0.52),
        fill: 'linear-gradient(180deg, rgba(255,244,230,0.18) 0%, rgba(255,244,230,0.06) 55%, rgba(255,244,230,0) 100%)',
        name: '天空晕',
      }),
      makeRoleText(frameId, 'meta', 'NEOM  ·  HISMA', W / 2, 168, XHS_SIG_RAMP, {
        name: '地点',
        align: 'center',
        color: 'rgba(26,18,12,0.55)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '这一年\n向外走', W / 2, 320, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 88,
        bold: true,
        lineHeight: 1.12,
      }),
      makeLine(frameId, W / 2 - 36, 520, 72, 0, {
        stroke: 'rgba(26,18,12,0.35)',
        strokeWidth: 2,
        name: '对位线',
        locked: true,
      }),
      makeRoleText(frameId, 'fang', '把脚印留在脊线上', W / 2, 568, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(26,18,12,0.58)',
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      withHalo(
        makeRoleText(frameId, 'meta', 'OPEN RIDGE  ·  2026', W / 2, H - 110, XHS_SIG_RAMP, {
          name: '刊脚',
          align: 'center',
          color: bone,
          fontFamily: FONT_META,
          fontSize: 16,
        }),
        'rgba(12,8,6,0.55)',
        3,
      ),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 4 — polaroid scrap: two frames + one tape, quieter title */
const sigScrapPolaroid: BuiltinTemplate = {
  ...sigMeta('sig-scrap-polaroid', '宝丽来拼贴', '白边相框 + 胶布 + 底栏标题', 'scrapbook'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const bone = '#F4EDE3';
    const ink = '#2A1F18';
    const tape = '#C9A892';
    const { doc, frameId } = emptyDoc('宝丽来拼贴', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', bone);
    const a = await loadTemplateAsset('flowers');
    const b = await loadTemplateAsset('still');
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: bone, name: '底场' }),
      ...makePolaroid(frameId, assets, a, {
        x: 96,
        y: 180,
        width: 460,
        height: 560,
        deg: -5,
        slotName: '槽位1',
      }),
      ...makePolaroid(frameId, assets, b, {
        x: 480,
        y: 360,
        width: 440,
        height: 540,
        deg: 4,
        slotName: '槽位2',
      }),
      makeTapeStrip(frameId, { x: 220, y: 160, width: 200, height: 36, fill: tape, deg: -14 }),
      ...makePillBadge(frameId, {
        x: 72,
        y: 72,
        width: 148,
        height: 40,
        fill: ink,
        label: 'Diary',
        labelColor: bone,
        ramp: XHS_SIG_RAMP,
        name: '标签',
      }),
      makeRoleText(frameId, 'display', '今日份浪漫', 72, H - 120, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_SONG,
        fontSize: 48,
      }),
      makeRoleText(frameId, 'caption', 'scrapbook  ·  keep the light', 72, H - 60, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(42,31,24,0.5)',
        fontFamily: FONT_LATIN_SERIF,
        fontSize: 20,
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
    const bone = '#F4ECF8';
    const { doc, frameId } = emptyDoc('湖树暮色', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A1424');
    const photo = await loadTemplateAsset('mist');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, {
        name: '底图',
        locked: true,
        focusX: 0.62,
        focusY: 0.4,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: Math.round(H * 0.48),
        fill: 'linear-gradient(180deg, rgba(20,12,36,0.28) 0%, rgba(20,12,36,0.08) 70%, rgba(20,12,36,0) 100%)',
        name: '天空晕',
      }),
      makeRoleText(frameId, 'meta', 'WĀNAKA  ·  BLUE HOUR', W / 2, 156, XHS_SIG_RAMP, {
        name: '地点',
        align: 'center',
        color: 'rgba(244,236,248,0.72)',
        fontFamily: FONT_META,
        fontSize: 17,
      }),
      withHalo(
        makeRoleText(frameId, 'display', '等风来', W / 2, 280, XHS_SIG_RAMP, {
          name: '标题',
          align: 'center',
          color: bone,
          fontFamily: FONT_HEI,
          fontSize: 80,
          bold: true,
        }),
        'rgba(16,10,28,0.45)',
        4,
      ),
      withHalo(
        makeRoleText(frameId, 'fang', '湖面比心情更平静', W / 2, 372, XHS_SIG_RAMP, {
          name: '副标',
          align: 'center',
          color: 'rgba(244,236,248,0.78)',
          fontFamily: FONT_KAI,
          fontSize: 26,
        }),
        'rgba(16,10,28,0.4)',
        3,
      ),
      makeLine(frameId, W / 2 - 28, 420, 56, 0, {
        stroke: 'rgba(244,236,248,0.45)',
        strokeWidth: 1.5,
        name: '对位线',
        locked: true,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 6 — fitness grid: dark editorial */
const sigGridFitness: BuiltinTemplate = {
  ...sigMeta('sig-grid-fitness', '健身网格 · Train', '深色大图 + 2×2 网格', 'plog'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#0E0E10';
    const bone = '#F2F0EA';
    const accent = '#E8E2D0';
    const { doc, frameId } = emptyDoc('健身网格', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', ink);
    const hero = await loadTemplateAsset('street');
    const g1 = await loadTemplateAsset('concrete');
    const g2 = await loadTemplateAsset('bridge');
    const g3 = await loadTemplateAsset('city');
    const g4 = await loadTemplateAsset('architecture');
    const pad = 40;
    const heroH = 620;
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: ink, name: '底场' }),
      makeImageInRect(frameId, assets, hero, pad, 120, W - pad * 2, heroH, {
        name: '槽位1',
        mask: 'roundRect',
        maskRadius: 8,
        locked: true,
      }),
      ...makePhotoGrid(frameId, assets, [g1, g2, g3, g4], {
        x: pad,
        y: 120 + heroH + 20,
        width: W - pad * 2,
        height: 420,
        cols: 2,
        rows: 2,
        gap: 12,
        radius: 8,
      }),
      makeRoleText(frameId, 'latinDisplay', 'TRAIN', pad, 56, XHS_SIG_RAMP, {
        name: '标题',
        color: accent,
        fontFamily: FONT_LATIN_DISPLAY,
        fontSize: 48,
        bold: true,
      }),
      makeRoleText(frameId, 'meta', '本周训练记录', W - pad, 64, XHS_SIG_RAMP, {
        name: '副标',
        align: 'right',
        color: bone,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 7 — vlog: portrait slot + soft outline, no neon field */
const sigVlogBurst: BuiltinTemplate = {
  ...sigMeta('sig-vlog-burst', '描边大字 · Vlog', '夜色底 + 中心人像槽 + 描边刊头', 'vibe'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const { doc, frameId } = emptyDoc('描边大字 Vlog', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#121014');
    const photo = await loadTemplateAsset('portrait');
    const field = await loadTemplateAsset('city');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, field, W, H, { name: '底图', locked: true, opacity: 0.45 }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: H,
        fill: 'rgba(12,10,16,0.55)',
        name: '蒙版',
      }),
      makeImageInRect(frameId, assets, photo, W / 2 - 240, H / 2 - 300, 480, 600, {
        name: '槽位1',
        mask: 'roundRect',
        maskRadius: 12,
        locked: true,
      }),
      makeOutlinedDisplayText(frameId, 'VLOG', W / 2, 160, {
        fontSize: 108,
        color: 'rgba(0,0,0,0)',
        strokeColor: 'rgba(255,248,236,0.88)',
        strokeWidth: 3,
        fontFamily: FONT_LATIN_DISPLAY,
        align: 'center',
        name: '标题',
      }),
      makeRoleText(frameId, 'display', '今天也要出门', W / 2, H - 160, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: '#FFF8EC',
        fontFamily: FONT_HEI,
        fontSize: 40,
        bold: true,
      }),
      ...makeVideoChrome(frameId),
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
    const { doc, frameId } = emptyDoc('海拔清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#1A2430');
    const photo = await loadTemplateAsset('alpine');
    const heroH = 560;
    const nodes: SceneNode[] = [
      makeImageInRect(frameId, assets, photo, 0, 0, W, heroH, {
        name: '底图',
        locked: true,
        focusX: 0.4,
        focusY: 0.35,
      }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: heroH,
        fill: 'linear-gradient(180deg, rgba(12,18,28,0.2) 0%, rgba(12,18,28,0) 45%, rgba(12,18,28,0.35) 100%)',
        name: '顶图晕',
      }),
      withHalo(
        makeRoleText(frameId, 'meta', 'ABOVE CLOUDS  ·  3100m', 56, 148, XHS_SIG_RAMP, {
          name: '地点',
          color: 'rgba(247,243,234,0.85)',
          fontFamily: FONT_META,
          fontSize: 17,
        }),
        'rgba(10,14,22,0.45)',
        3,
      ),
      withHalo(
        makeRoleText(frameId, 'display', '上山前清单', 56, 230, XHS_SIG_RAMP, {
          name: '顶标',
          color: '#F7F3EA',
          fontFamily: FONT_HEI,
          fontSize: 44,
          bold: true,
        }),
        'rgba(10,14,22,0.5)',
        4,
      ),
      makeVeil(frameId, {
        x: 0,
        y: heroH - 36,
        width: W,
        height: H - heroH + 36,
        fill: surface,
        name: '信息卡',
      }),
      makeAccentBar(frameId, { x: 56, y: heroH + 28, width: 64, height: 6, fill: accent }),
      makeRoleText(frameId, 'display', '高海拔周末包', 56, heroH + 88, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 40,
        bold: true,
      }),
      makeRoleText(frameId, 'caption', 'pack list  ·  before the ridge', 56, heroH + 136, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(20,26,34,0.48)',
        fontFamily: FONT_META,
        fontSize: 17,
      }),
      ...makeChecklistRows(frameId, {
        x: 56,
        y: heroH + 196,
        width: W - 112,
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

/* 9 — compare table */
const sigCompareTable: BuiltinTemplate = {
  ...sigMeta('sig-compare-table', '四列测评表', '顶图行 + 属性对比网格', 'review'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const surface = '#FFFCF7';
    const ink = '#1A1510';
    const accent = '#8B5A3C';
    const { doc, frameId } = emptyDoc('四列测评', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', '#EFE6DA');
    const imgs = await Promise.all([
      loadTemplateAsset('product'),
      loadTemplateAsset('still'),
      loadTemplateAsset('food'),
      loadTemplateAsset('market'),
    ]);
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: '#EFE6DA', name: '底场' }),
      makeRoleText(frameId, 'display', '本周测评', 56, 80, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 48,
        bold: true,
      }),
      makeRoleText(frameId, 'meta', 'side-by-side review', 56, 136, XHS_SIG_RAMP, {
        name: '副标',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      ...makeCompareTable(frameId, assets, imgs, {
        x: 40,
        y: 190,
        width: W - 80,
        height: 1080,
        headers: ['A 款', 'B 款', 'C 款', 'D 款'],
        rows: [
          ['口感实干', '香甜柔', '清爽甜', '浓郁醇'],
          ['★★★★', '★★★', '★★★★', '★★★'],
          ['日常', '礼物', '轻食', '分享'],
          ['9.2', '8.6', '9.0', '8.8'],
        ],
        surface,
        ink,
        accent,
        border: 'rgba(26,21,16,0.12)',
      }),
    ];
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
      { place: '布拉伊湖', hook: '春' },
      { place: '云海尖峰', hook: '冬' },
      { place: '希斯马脊', hook: '秋' },
      { place: '环礁浪线', hook: '夏' },
    ];
    const pad = 40;
    const gridY = 240;
    const gridH = H - gridY - 56;
    const gap = 14;
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      makeRoleText(frameId, 'meta', 'ESCAPE MAP  ·  4 STOPS', pad, 72, XHS_SIG_RAMP, {
        name: '刊头',
        color: 'rgba(244,240,230,0.55)',
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'display', '四季四站', pad, 140, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_HEI,
        fontSize: 56,
        bold: true,
      }),
      makeRoleText(frameId, 'fang', '挑一个天气就出发', pad, 196, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(244,240,230,0.55)',
        fontFamily: FONT_KAI,
        fontSize: 22,
      }),
      ...makePhotoGrid(frameId, assets, imgs, {
        x: pad,
        y: gridY,
        width: W - pad * 2,
        height: gridH,
        cols: 2,
        rows: 2,
        gap,
        radius: 8,
      }),
    ];
    const cellW = (W - pad * 2 - gap) / 2;
    const cellH = (gridH - gap) / 2;
    labels.forEach((lab, i) => {
      const c = i % 2;
      const r = Math.floor(i / 2);
      const cx = pad + c * (cellW + gap);
      const cy = gridY + r * (cellH + gap);
      nodes.push(
        makeVeil(frameId, {
          x: cx,
          y: cy + cellH - 88,
          width: cellW,
          height: 88,
          fill: 'linear-gradient(180deg, rgba(18,22,28,0) 0%, rgba(18,22,28,0.72) 100%)',
          name: `底晕${i + 1}`,
        }),
        makeRoleText(frameId, 'meta', lab.hook, cx + 20, cy + cellH - 52, XHS_SIG_RAMP, {
          name: `季${i + 1}`,
          color: 'rgba(244,240,230,0.55)',
          fontFamily: FONT_META,
          fontSize: 15,
        }),
        makeRoleText(frameId, 'display', lab.place, cx + 20, cy + cellH - 22, XHS_SIG_RAMP, {
          name: `地点${i + 1}`,
          color: ink,
          fontFamily: FONT_HEI,
          fontSize: 24,
          bold: true,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 11 — memo habits: no fake UI emoji bar, soft highlight */
const sigMemoUiHabits: BuiltinTemplate = {
  ...sigMeta('sig-memo-ui-habits', '记事本 · 习惯', '点阵纸 + 编号清单', 'knowledge'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const paper = '#FAF7F0';
    const ink = '#1A1510';
    const hi = '#EFE2C8';
    const { doc, frameId } = emptyDoc('记事本习惯', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', paper);
    const paperTex = await loadTemplateAsset('paper');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, paperTex, W, H, {
        name: '底图',
        locked: true,
        opacity: 0.28,
      }),
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: 'rgba(250,247,240,0.9)', name: '底场' }),
    ];
    for (let x = 64; x < W - 40; x += 72) {
      for (let y = 220; y < H - 100; y += 72) {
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
    const habits = [
      '早起后先喝水',
      '单词卡每日 20 个',
      '晚间数字排毒',
      '周末复盘一次',
      '跟人讲一遍',
      '睡前写三行总结',
    ];
    nodes.push(
      makeRoleText(frameId, 'display', '六大学习习惯', 64, 100, XHS_SIG_RAMP, {
        name: '标题',
        color: ink,
        fontFamily: FONT_SONG,
        fontSize: 48,
      }),
      makeRoleText(frameId, 'caption', 'memo  ·  habits that stick', 64, 156, XHS_SIG_RAMP, {
        name: '副标',
        color: 'rgba(26,21,16,0.42)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    );
    habits.forEach((h, i) => {
      const yy = 240 + i * 160;
      if (i % 2 === 0) {
        nodes.push(
          makeVeil(frameId, {
            x: 56,
            y: yy - 28,
            width: W - 112,
            height: 80,
            fill: hi,
            name: `高亮${i + 1}`,
          }),
        );
      }
      nodes.push(
        ...makeNumberBadge(frameId, {
          x: 72,
          y: yy - 8,
          size: 44,
          fill: ink,
          ink: paper,
          num: String(i + 1),
          ramp: XHS_SIG_RAMP,
        }),
        makeRoleText(frameId, 'body', h, 140, yy + 14, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: ink,
          fontFamily: FONT_SANS,
          fontSize: 30,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 12 — promo price: dark commerce panel over product, restrained accent */
const sigPromoPrice: BuiltinTemplate = {
  ...sigMeta('sig-promo-price', '价签促销模块', '顶钩子 + 中价 + 底服务表', 'promo'),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const ink = '#0C0B0A';
    const bone = '#FFF8EC';
    const accent = '#C45C3A';
    const { doc, frameId } = emptyDoc('价签促销', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', ink);
    const photo = await loadTemplateAsset('still');
    const nodes: SceneNode[] = [
      makeCoverImage(frameId, assets, photo, W, H, { name: '底图', locked: true }),
      makeVeil(frameId, {
        x: 0,
        y: 0,
        width: W,
        height: H,
        fill: 'linear-gradient(180deg, rgba(12,11,10,0.62) 0%, rgba(12,11,10,0.28) 42%, rgba(12,11,10,0.78) 100%)',
        name: '蒙版',
      }),
      makeRoleText(frameId, 'meta', 'LIMITED  ·  OFFER', 72, 96, XHS_SIG_RAMP, {
        name: '标签',
        color: 'rgba(255,248,236,0.7)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '年终限时', 72, 180, XHS_SIG_RAMP, {
        name: '标题',
        color: bone,
        fontFamily: FONT_HEI,
        fontSize: 64,
        bold: true,
      }),
      makeRoleText(frameId, 'fang', '本季精选套装 · 含礼盒', 72, 250, XHS_SIG_RAMP, {
        name: '提示',
        color: 'rgba(255,248,236,0.65)',
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      ...makePriceModule(frameId, {
        x: 72,
        y: 420,
        width: W - 144,
        height: 380,
        price: '¥1068',
        rows: [
          { label: '主品耳机', price: '¥688' },
          { label: '限时礼盒', price: '¥280' },
          { label: '延保一年', price: '¥100' },
        ],
        surface: bone,
        ink,
        accent,
      }),
      makeRoleText(frameId, 'caption', '服务说明以店内为准', W / 2, H - 80, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: 'rgba(255,248,236,0.5)',
        fontFamily: FONT_SANS,
        fontSize: 18,
      }),
    ];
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
