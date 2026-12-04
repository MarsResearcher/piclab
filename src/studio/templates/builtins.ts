/**
 * L1 signature builtins — contrast-first, OFL faces, invented compositions.
 *
 * Font roles (bundled OFL via templatePalettes):
 *   latinDisplay → Bebas/Anton | script → 马善政/文楷 | serifQuote → 文楷/小薇
 *   fang → 小薇 captions | meta → Outfit | display → 得意黑
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import {
  addPageWithFrame,
  emptyDoc,
  makeFrame,
  makeLine,
  makeShape,
} from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { loadTemplateAsset, makeCoverImage, makeImageInRect } from './templateAssets';
import {
  RAMP_CARD,
  RAMP_POSTER,
  RAMP_SQUARE,
  RAMP_WECHAT,
  makeRoleText,
  withHalo,
} from './templateType';
import {
  condenseText,
  makeVeil,
  placeTextAbove,
  placeTextBelow,
  placeTextRight,
  rotateText,
  textBottom,
  textTop,
} from './templateCraft';
import {
  FONT_FANG,
  FONT_HEI,
  FONT_KAI,
  FONT_LATIN_DISPLAY,
  FONT_META,
  FONT_SONG,
  FONT_XING,
} from './templatePalettes';
import {
  XHS_CARD_TYPES,
  XHS_SUITE_PRESETS,
  buildXhsCardDocument,
  buildXhsSuiteDocument,
  type XhsCardTypeId,
} from './xhsCardTypes';
import { XHS_SIGNATURE_BUILTINS } from './xhsSignatures';
import type { XhsTheme } from './xhsTheme';

function put(doc: StudioDocument, nodes: SceneNode[]): void {
  for (const n of nodes) doc.nodes[n.id] = n;
}

function attach(frame: FrameNode, ids: string[]): void {
  frame.children.push(...ids);
}

function finish(doc: StudioDocument, frame: FrameNode, nodes: SceneNode[]): StudioDocument {
  attach(
    frame,
    nodes.map((n) => n.id),
  );
  put(doc, [frame, ...nodes]);
  return doc;
}

/* ═══════════════════════════════════════════════════════════
 * POSTER A — 旷野编辑 (v4 editorial)
 * Brief: 山野诗集封面 · job = "step away"
 * Palette: 青绿山野照片 65% · 深墨绿排版板 25% · 沙金 accent 10%
 *   —— accent 用沙金 #D9A441（低饱和暖色，与照片青绿冷暖对比；
 *       区别于展讯的珊瑚，模板间不雷同）
 * Type: 宋体竖排「旷野」128 / 黑体刊头 22 / 文楷诗句 36 / meta 副题 28
 * Grid: 左轴 72 · 右轴 1008 · 顶部 6% 刊头 · 中部 62% 照片呼吸
 * Signature: 竖排「旷野」+ 中文刊头 / 排版板诗句 + 发丝分隔线
 * ═══════════════════════════════════════════════════════════ */
const posterFieldStack: BuiltinTemplate = {
  id: 'builtin-poster-field',
  name: '旷野编辑 · 叠字',
  description: '青绿山野全出血 + 竖排大字 · 沙金细字对位 · 深绿排版板',
  sceneId: 'poster',
  tags: ['摄影', '编辑'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1920;
    const M = 72; // 左轴
    const R = W - M; // 右轴
    const bone = '#FFF8EC'; // 主 ink（暖调白）
    const sand = '#D9A441'; // 唯一 accent —— 沙金（低饱和暖色）
    const photo = await loadTemplateAsset('hills');
    const { doc, frameId } = emptyDoc('旷野编辑', 'poster');
    const frame = makeFrame(frameId, W, H, '海报', '#0E1A14');

    // Bias crop upward so the calm sky band is deeper under the vertical title.
    const bg = makeCoverImage(frameId, assets, photo, W, H, {
      name: '山野底',
      locked: true,
      focusX: 0.48,
      focusY: 0.28,
    });
    // Stronger sky veil — contrast from value, not from type stroke.
    const topVeil = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: W,
      height: 820,
      fill: 'linear-gradient(180deg, rgba(8,18,12,0.55) 0%, rgba(8,18,12,0.28) 38%, rgba(8,18,12,0.08) 72%, rgba(8,18,12,0) 100%)',
      name: '顶晕',
    });
    // Narrow column veil behind vertical title so both glyphs read over rock if they kiss the ridge.
    const titleVeil = makeVeil(frameId, {
      x: M - 12,
      y: 240,
      width: 168,
      height: 360,
      fill: 'linear-gradient(90deg, rgba(8,18,12,0.42) 0%, rgba(8,18,12,0.18) 70%, rgba(8,18,12,0) 100%)',
      name: '竖题晕',
    });

    // Masthead clears the top ~1/10 safe band.
    const issue = makeRoleText(frameId, 'meta', '\u65f7\u91ce\u7b14\u8bb0  \u00b7  \u7b2c 08 \u671f', M, 220, RAMP_POSTER, {
      color: 'rgba(255,248,236,0.88)',
      fontFamily: FONT_META,
      bold: false,
      fontSize: 22,
    });
    const date = makeRoleText(frameId, 'meta', '2026.08', R, 220, RAMP_POSTER, {
      color: 'rgba(255,248,236,0.72)',
      align: 'right',
      fontFamily: FONT_META,
      bold: false,
      fontSize: 22,
    });

    // Vertical Song in sky; column veil keeps contrast without outline.
    const zh = makeRoleText(frameId, 'display', '旷野', M + 76, 340, RAMP_POSTER, {
      color: bone,
      fontSize: 128,
      fontFamily: FONT_SONG,
      bold: false,
      writingMode: 'vertical',
      lineHeight: 1.14,
    });

    // ── Mid photo breathes; Latin + verse live on the dark footer band ──
    const panelY = Math.round(H * 0.72);
    const panel = makeVeil(frameId, {
      x: 0,
      y: panelY,
      width: W,
      height: H - panelY,
      fill: '#14241C',
      name: '排版板',
    });
    const topRule = makeLine(frameId, M, panelY + 32, W - M * 2, 0, {
      stroke: 'rgba(217,164,65,0.55)',
      strokeWidth: 1,
      name: '板顶线',
      locked: true,
    });
    const en = makeRoleText(frameId, 'meta', '\u653e\u7a7a\u4e00\u4e0b', M, panelY + 88, RAMP_POSTER, {
      color: sand,
      fontFamily: FONT_META,
      bold: true,
      fontSize: 28,
    });
    const enRule = makeLine(frameId, M, panelY + 118, 80, 0, {
      stroke: 'rgba(217,164,65,0.7)',
      strokeWidth: 1.5,
      name: '对位线',
      locked: true,
    });
    const verse = makeRoleText(
      frameId,
      'serifQuote',
      '把脚步放慢\n云才会停在肩上',
      M,
      panelY + 196,
      RAMP_POSTER,
      { color: bone, fontSize: 36, lineHeight: 1.48, fontFamily: FONT_SONG },
    );
    const innerRule = makeLine(frameId, M, panelY + 300, W - M * 2, 0, {
      stroke: 'rgba(255,248,236,0.16)',
      strokeWidth: 1,
      name: '板内线',
      locked: true,
    });
    const barL = makeRoleText(frameId, 'meta', 'PicLab  \u00b7  \u5468\u672b', M, panelY + 416, RAMP_POSTER, {
      color: 'rgba(255,248,236,0.7)',
      fontFamily: FONT_META,
      fontSize: 22,
    });
    const barR = makeRoleText(frameId, 'caption', '田埂 · 晨雾 · 远峰', R, panelY + 416, RAMP_POSTER, {
      color: 'rgba(255,248,236,0.58)',
      align: 'right',
      fontFamily: FONT_FANG,
      fontSize: 22,
    });

    return finish(doc, frame, [
      bg,
      topVeil,
      titleVeil,
      issue,
      date,
      zh,
      panel,
      topRule,
      en,
      enRule,
      verse,
      innerRule,
      barL,
      barR,
    ]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * POSTER B — exhibition collage
 * Brief: gallery opening · job = "come see"
 * Palette: 摄影 field 60% · 奶油 panel 30% · 珊瑚 accent 10%
 * Type: 得意黑 title 92 / 小薇 fang 26 / meta 刊头 22
 * Grid: 照片 72% 高出血 · 下方奶油排版板 28% · 左轴 56
 * Signature: 珊瑚索引带横跨照片下缘 + 竖排日期轴 + 单色排版板
 * ═══════════════════════════════════════════════════════════ */
const posterCollage: BuiltinTemplate = {
  id: 'builtin-poster-collage',
  name: '展讯拼贴 · 斜切',
  description: '建筑蒙版拼贴 + 斜切色带 + 展讯层级',
  sceneId: 'poster',
  tags: ['编辑', '极简'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1920;
    const M = 56; // 排版板左轴
    const ink = '#12141A';
    const bone = '#F4F0E8';
    const coral = '#E85D4C';
    const photo = await loadTemplateAsset('architecture');
    const detail = await loadTemplateAsset('concrete');
    const kraft = await loadTemplateAsset('kraft');
    const { doc, frameId } = emptyDoc('展讯拼贴', 'poster');
    const frame = makeFrame(frameId, W, H, '海报', ink);

    // ── field: photo 68% + collage strip + kraft 排版板 ─────
    const field = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: W,
      height: H,
      fill: ink,
      name: '底场',
    });
    const panelY = Math.round(H * 0.68);
    const plate = makeImageInRect(frameId, assets, photo, 0, 0, W, panelY + 12, {
      name: '主图',
      locked: true,
      focusX: 0.42,
      focusY: 0.38,
    });
    // 斜切拼贴条：混凝土细节压在主图下缘，兑现「拼贴」承诺
    const stripY = panelY - 120;
    const stripFrame = makeShape(frameId, 'rect', {
      x: W * 0.44 - 10,
      y: stripY - 10,
      width: W * 0.52 + 20,
      height: 188,
      fill: bone,
      name: '拼贴衬',
      locked: true,
    });
    stripFrame.transform = { ...stripFrame.transform, rotation: -4 };
    const strip = makeImageInRect(frameId, assets, detail, W * 0.44, stripY, W * 0.52, 168, {
      name: '拼贴条',
      locked: true,
      focusX: 0.6,
      focusY: 0.45,
    });
    strip.transform = { ...strip.transform, rotation: -4 };

    const kraftPlate = makeImageInRect(frameId, assets, kraft, 0, panelY, W, H - panelY, {
      name: '纸纹',
      locked: true,
      opacity: 0.45,
    });
    const panel = makeVeil(frameId, {
      x: 0,
      y: panelY,
      width: W,
      height: H - panelY,
      fill: 'rgba(244,240,232,0.82)',
      name: '排版板',
    });
    // 珊瑚斜切索引带 —— 唯一 accent
    const band = makeShape(frameId, 'rect', {
      x: M - 8,
      y: panelY - 18,
      width: 248,
      height: 36,
      fill: coral,
      name: '索引带',
      locked: true,
    });
    band.transform = { ...band.transform, rotation: -2 };

    const when = rotateText(
      withHalo(
        makeRoleText(frameId, 'meta', '8.16 — 9.30', W - 56, 280, RAMP_POSTER, {
          color: bone,
          fontSize: 26,
          fontFamily: FONT_META,
          align: 'center',
        }),
        'rgba(18,20,26,0.55)',
        4,
      ),
      90,
    );
    const show = withHalo(
      makeRoleText(frameId, 'meta', '\u5c55\u8baf  \u00b7  \u7b2c 04 \u671f', M, 96, RAMP_POSTER, {
        color: bone,
        fontFamily: FONT_META,
        bold: true,
        fontSize: 22,
      }),
      'rgba(18,20,26,0.5)',
      3,
    );

    const title = makeRoleText(frameId, 'display', '光影入室', M, panelY + 148, RAMP_POSTER, {
      color: ink,
      fontSize: 88,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'fang', '城市更新 · 空间叙事联展', M, 0, RAMP_POSTER, {
        color: 'rgba(18,20,26,0.68)',
        fontFamily: FONT_FANG,
        fontSize: 26,
      }),
      36,
    );
    const foot = placeTextBelow(
      sub,
      makeRoleText(
        frameId,
        'caption',
        '\u514d\u8d39\u9884\u7ea6  \u00b7  \u4e8c\u697c\u5c55\u5385  \u00b7  \u5468\u516d\u65e5',
        M,
        0,
        RAMP_POSTER,
        { color: 'rgba(18,20,26,0.58)', fontFamily: FONT_META, fontSize: 20 },
      ),
      48,
    );

    return finish(doc, frame, [
      field,
      plate,
      stripFrame,
      strip,
      kraftPlate,
      panel,
      band,
      when,
      show,
      title,
      sub,
      foot,
    ]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * CARD A — portrait atelier (dual page)
 * Brief: designer business card · job = "who & how"
 * Palette: 深褐 panel 30% · 米纸 field 60% · 朱红 accent 10%
 * Type: 宋体竖排姓名 72 / 马善政「昭」112 / meta 职衔 14
 * Grid: 左 360 深色栏（肖像+职衔） · 右 米纸（姓名+联系）
 * Signature: 椭圆肖像 + 竖排姓名 + 肖像环细线 + 背面朱印
 * ═══════════════════════════════════════════════════════════ */
const cardPortraitStrip: BuiltinTemplate = {
  id: 'builtin-card-portrait',
  name: '肖像侧栏 · 名片',
  description: '椭圆肖像 + 竖排姓名 · 正背面信息',
  sceneId: 'card',
  tags: ['摄影', '极简'],
  build: async ({ assets }) => {
    const W = 1050;
    const H = 600;
    const ink = '#1A1410';
    const paper = '#F7F2EA';
    const accent = '#8B2E2E';
    const photo = await loadTemplateAsset('portrait');
    const kraft = await loadTemplateAsset('kraft');
    const { doc, frameId } = emptyDoc('肖像名片', 'card');
    const frame = makeFrame(frameId, W, H, '正面', paper);

    // ── 右：牛皮纸纹米纸场（对齐朱印名片的纸材语气）────────
    const paperTex = makeImageInRect(frameId, assets, kraft, 360, 0, W - 360, H, {
      name: '纸纹',
      locked: true,
      opacity: 0.32,
    });
    const paperVeil = makeVeil(frameId, {
      x: 360,
      y: 0,
      width: W - 360,
      height: H,
      fill: 'rgba(247,242,234,0.82)',
      name: '纸场',
    });

    // ── 左：深褐侧栏 360px（30%）───────────────────────────
    const band = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: 360,
      height: H,
      fill: ink,
      name: '侧栏',
    });
    const face = makeImageInRect(frameId, assets, photo, 60, 72, 240, 320, {
      name: '肖像',
      mask: 'ellipse',
      locked: true,
      focusX: 0.5,
      focusY: 0.32,
    });
    const ring = makeShape(frameId, 'ellipse', {
      x: 50,
      y: 62,
      width: 260,
      height: 340,
      fill: 'transparent',
      stroke: 'rgba(247,242,234,0.28)',
      strokeWidth: 1.5,
      name: '肖像环',
    });
    const role = makeRoleText(frameId, 'meta', '\u827a\u672f\u603b\u76d1', 60, 464, RAMP_CARD, {
      color: 'rgba(247,242,234,0.72)',
      fontFamily: FONT_META,
      fontSize: 14,
      bold: true,
    });

    const nameV = makeRoleText(frameId, 'display', '林昭', 452, 96, RAMP_CARD, {
      color: ink,
      fontSize: 72,
      fontFamily: FONT_SONG,
      bold: false,
      writingMode: 'vertical',
      align: 'left',
    });
    const en = makeRoleText(frameId, 'meta', '\u89c6\u89c9\u5de5\u4f5c\u5ba4', 560, 120, RAMP_CARD, {
      color: accent,
      fontSize: 18,
      fontFamily: FONT_META,
      bold: true,
      writingMode: 'vertical',
    });
    const line = makeLine(frameId, 452, 348, 120, 0, {
      stroke: accent,
      strokeWidth: 2,
      name: '细线',
      locked: true,
    });
    const contact = makeRoleText(
      frameId,
      'body',
      'studio@piclab.local\n+86 138 0000 0000',
      452,
      424,
      RAMP_CARD,
      { color: ink, fontSize: 17, lineHeight: 1.55, fontFamily: FONT_META },
    );

    finish(doc, frame, [paperTex, paperVeil, band, face, ring, role, nameV, en, line, contact]);

    // ── 背面：深褐底 + 牛皮纸内卡 + 朱印 ───────────────────
    const { frameId: backId } = addPageWithFrame(doc, {
      name: '背面',
      width: W,
      height: H,
      fill: ink,
      activate: false,
    });
    const back = doc.nodes[backId] as FrameNode;
    const backTex = makeImageInRect(backId, assets, kraft, 40, 40, W - 80, H - 80, {
      name: '背纸纹',
      locked: true,
      opacity: 0.36,
    });
    const backPaper = makeVeil(backId, {
      x: 40,
      y: 40,
      width: W - 80,
      height: H - 80,
      fill: 'rgba(247,242,234,0.84)',
      name: '内卡',
    });
    const mark = makeRoleText(backId, 'script', '昭', W / 2, H / 2 - 44, RAMP_CARD, {
      color: accent,
      align: 'center',
      fontSize: 112,
      fontFamily: FONT_KAI,
    });
    const backLine = makeLine(backId, W / 2 - 60, H / 2 + 52, 120, 0, {
      stroke: accent,
      strokeWidth: 1.5,
      name: '背线',
      locked: true,
    });
    const url = makeRoleText(backId, 'meta', 'piclab.studio / linzhao', W / 2, H - 112, RAMP_CARD, {
      color: ink,
      align: 'center',
      fontFamily: FONT_META,
      fontSize: 16,
    });
    attach(back, [backTex.id, backPaper.id, mark.id, backLine.id, url.id]);
    put(doc, [back, backPaper, mark, backLine, url]);
    doc.activePageId = doc.pages[0]!.id;
    return doc;
  },
};

/* ═══════════════════════════════════════════════════════════
 * CARD B — cinnabar seal
 * Brief: letterpress designer · job = "name sticks"
 * Palette: 米纸 field 60% · 纸纹 30% · 朱红 accent 10%
 * Type: 马善政 印 96 / 得意黑 name 56 / 小薇 title 18 / Outfit meta 15
 * Grid: 左轴 90 · 印章右下（黄金角）· 信息单列左排
 * Signature: 大方朱印 + 极端留白 + 朱红细线收尾
 * ═══════════════════════════════════════════════════════════ */
const cardSeal: BuiltinTemplate = {
  id: 'builtin-card-seal',
  name: '朱印留白 · 名片',
  description: '大方朱印 + 极端留白 · 信息极简',
  sceneId: 'card',
  tags: ['极简'],
  build: async ({ assets }) => {
    const W = 1050;
    const H = 600;
    const paper = '#F3EDE3';
    const ink = '#1C1814';
    const seal = '#9B1B1B';
    const tex = await loadTemplateAsset('paper');
    const { doc, frameId } = emptyDoc('朱印名片', 'card');
    const frame = makeFrame(frameId, W, H, '正面', paper);

    // ── field: 纸纹弱化打底（不喧宾夺主）────────────────────
    const bg = makeCoverImage(frameId, assets, tex, W, H, {
      name: '纸纹',
      opacity: 0.42,
      locked: true,
    });

    // ── 右下黄金角：朱印 + 细线（签名区，10% 面积）──────────
    const stamp = makeShape(frameId, 'roundRect', {
      x: W - 300,
      y: 96,
      width: 208,
      height: 208,
      fill: seal,
      cornerRadius: 12,
      name: '印面',
      locked: true,
    });
    const sealChar = makeRoleText(frameId, 'script', '印', W - 196, 200, RAMP_CARD, {
      color: paper,
      align: 'center',
      fontSize: 92,
      fontFamily: FONT_KAI,
    });
    const sealLine = makeLine(frameId, W - 300, 344, 208, 0, {
      stroke: seal,
      strokeWidth: 1.5,
      name: '印线',
      locked: true,
    });

    // ── 左轴 90：姓名 → 职衔 → 细线 → 联系方式（层级 2:1）──
    const name = makeRoleText(frameId, 'display', '沈砚', 90, 168, RAMP_CARD, {
      color: ink,
      fontSize: 56,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const title = makeRoleText(frameId, 'fang', '独立设计师 · 字体与印刷', 90, 248, RAMP_CARD, {
      color: 'rgba(28,24,20,0.62)',
      fontFamily: FONT_FANG,
      fontSize: 22,
    });
    const rule = makeLine(frameId, 90, 320, 160, 0, {
      stroke: seal,
      strokeWidth: 2,
      name: '细线',
      locked: true,
    });
    const meta = makeRoleText(
      frameId,
      'meta',
      '\u5fae\u4fe1  shenyan.print\n\u90ae\u7bb1  hi@shenyan.design',
      90,
      384,
      RAMP_CARD,
      { color: ink, fontSize: 15, lineHeight: 1.6, fontFamily: FONT_META },
    );

    return finish(doc, frame, [bg, stamp, sealChar, sealLine, name, title, rule, meta]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * AD A — price split
 * Brief: weekend set promo · job = "price at a glance"
 * Palette: 摄影 field 60% · 奶油 panel 30% · 深褐 ink + 价格 CTA 10%
 * Type: Bebas price 184 / 得意黑 title 60 / Outfit meta 22 / 小薇 unit 24
 * Grid: 照片 52% 高出血 · 奶油价区 48% · 左轴 72
 * Signature: 巨价数字压住照片下缘（halo 可读）+ 奶油价区
 * ═══════════════════════════════════════════════════════════ */
const adPriceSplit: BuiltinTemplate = {
  id: 'builtin-ad-price',
  name: '分屏巨价 · 广告',
  description: '上摄影 + 巨价压线 · 促销一眼可读',
  sceneId: 'ad',
  tags: ['促销', '摄影'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const M = 72; // 左轴
    const ink = '#14110E';
    const cream = '#FFF6E8';
    const photo = await loadTemplateAsset('food');
    const kraft = await loadTemplateAsset('kraft');
    const { doc, frameId } = emptyDoc('分屏巨价', 'ad');
    const frame = makeFrame(frameId, W, H, '广告', ink);

    const photoH = Math.round(H * 0.52);
    const photoBand = makeImageInRect(frameId, assets, photo, 0, 0, W, photoH, {
      name: '美食',
      locked: true,
      focusX: 0.48,
      focusY: 0.42,
    });
    // Soft bridge so the hard 52/48 split reads as one composition
    const bridge = makeVeil(frameId, {
      x: 0,
      y: photoH - 72,
      width: W,
      height: 96,
      fill: 'linear-gradient(180deg, rgba(20,17,14,0) 0%, rgba(20,17,14,0.45) 55%, rgba(255,246,232,0.95) 100%)',
      name: '接缝晕',
    });

    const eyebrow = withHalo(
      makeRoleText(frameId, 'meta', '\u5468\u672b\u5957\u9910', M, 72, RAMP_SQUARE, {
        color: cream,
        fontFamily: FONT_META,
        bold: true,
        fontSize: 22,
        name: '刊头',
      }),
      'rgba(20,17,14,0.55)',
      3,
    );
    const num = placeTextBelow(
      eyebrow,
      condenseText(
        withHalo(
          makeRoleText(frameId, 'latinDisplay', '128', M, 0, RAMP_SQUARE, {
            color: cream,
            fontSize: 168,
            fontFamily: FONT_LATIN_DISPLAY,
            bold: true,
            name: '巨价',
          }),
          'rgba(20,17,14,0.5)',
          6,
        ),
        0.88,
      ),
      52,
    );
    const unit = placeTextBelow(
      num,
      withHalo(
        makeRoleText(frameId, 'caption', '元起  ·  含软饮', M + 4, 0, RAMP_SQUARE, {
          color: cream,
          fontFamily: FONT_FANG,
          fontSize: 24,
          name: '价注',
        }),
        'rgba(20,17,14,0.5)',
        3,
      ),
      18,
    );

    const kraftPlate = makeImageInRect(frameId, assets, kraft, 0, photoH, W, H - photoH, {
      name: '价区纸纹',
      locked: true,
      opacity: 0.48,
    });
    const panel = makeVeil(frameId, {
      x: 0,
      y: photoH,
      width: W,
      height: H - photoH,
      fill: 'rgba(255,246,232,0.78)',
      name: '价区',
    });
    const title = makeRoleText(frameId, 'display', '周末双人餐', M, Math.round(H * 0.62), RAMP_SQUARE, {
      color: ink,
      fontSize: 56,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const support = placeTextBelow(
      title,
      makeRoleText(frameId, 'fang', '时令轻食  ·  含两杯软饮', M, 0, RAMP_SQUARE, {
        color: 'rgba(20,17,14,0.55)',
        fontFamily: FONT_FANG,
        fontSize: 24,
      }),
      28,
    );
    const cta = makeShape(frameId, 'roundRect', {
      x: M,
      y: Math.max(Math.round(H * 0.84), textBottom(support) + 36),
      width: 248,
      height: 64,
      fill: ink,
      cornerRadius: 6,
      name: '按钮',
    });
    const ctaT = makeRoleText(
      frameId,
      'meta',
      '立即预订',
      M + 124,
      cta.transform.y + 32,
      RAMP_SQUARE,
      {
        color: cream,
        align: 'center',
        fontFamily: FONT_META,
        bold: true,
        fontSize: 20,
      },
    );

    return finish(doc, frame, [
      photoBand,
      bridge,
      kraftPlate,
      panel,
      eyebrow,
      num,
      unit,
      title,
      support,
      cta,
      ctaT,
    ]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * AD B — material corner
 * Brief: stone texture homeware · job = "touch it"
 * Palette: 石材 field 60% · 深罩 30% · 沙金 accent 10%
 * Type: meta 品牌 28 / 得意黑 title 76 / 小薇 sub 26 / meta 编号 24
 * Grid: 右上角饰方盘 · 左下信息左轴 64
 * Signature: 沙金角盘 + 左信息块（无抢戏 CTA）
 * ═══════════════════════════════════════════════════════════ */
const adTexture: BuiltinTemplate = {
  id: 'builtin-ad-texture',
  name: '材质角饰 · 广告',
  description: '石材质感全场 + 角标编号 · 克制促销',
  sceneId: 'ad',
  tags: ['摄影'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const ink = '#0F1216';
    const bone = '#F2EEE6';
    const accent = '#D4A574';
    const photo = await loadTemplateAsset('stone');
    const { doc, frameId } = emptyDoc('材质角饰', 'ad');
    const frame = makeFrame(frameId, W, H, '广告', ink);

    const fabric = await loadTemplateAsset('fabric');
    const bg = makeCoverImage(frameId, assets, photo, W, H, {
      name: '石材',
      locked: true,
      focusX: 0.55,
      focusY: 0.42,
    });
    // Gradient shade — not a hard slab
    const shade = makeVeil(frameId, {
      x: 0,
      y: H * 0.58,
      width: W,
      height: H * 0.42,
      fill: 'linear-gradient(180deg, rgba(10,12,16,0) 0%, rgba(10,12,16,0.55) 38%, rgba(10,12,16,0.86) 100%)',
      name: '下罩',
    });
    // Material corner — fabric texture under sand wash (not a flat fill)
    const chipTex = makeImageInRect(frameId, assets, fabric, W - 232, 48, 172, 172, {
      name: '角饰纹',
      locked: true,
      opacity: 0.55,
      focusX: 0.4,
      focusY: 0.35,
    });
    const chip = makeShape(frameId, 'rect', {
      x: W - 232,
      y: 48,
      width: 172,
      height: 172,
      fill: 'rgba(212,165,116,0.78)',
      name: '角饰',
      locked: true,
    });
    const sku = makeRoleText(frameId, 'meta', '\u7f16\u53f7\n04', W - 146, 106, RAMP_SQUARE, {
      color: ink,
      align: 'center',
      fontFamily: FONT_META,
      bold: true,
      fontSize: 24,
      lineHeight: 1.25,
    });
    const brand = makeRoleText(frameId, 'meta', '\u539f\u6599\u5de5\u574a', 64, 740, RAMP_SQUARE, {
      color: accent,
      fontFamily: FONT_META,
      bold: true,
      fontSize: 28,
    });
    const title = placeTextBelow(
      brand,
      makeRoleText(frameId, 'display', '触感系列', 64, 0, RAMP_SQUARE, {
        color: bone,
        fontSize: 76,
        fontFamily: FONT_HEI,
        bold: true,
      }),
      36,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'fang', '天然纹理  ·  限量配色', 64, 0, RAMP_SQUARE, {
        color: 'rgba(242,238,230,0.72)',
        fontFamily: FONT_FANG,
        fontSize: 26,
      }),
      32,
    );

    return finish(doc, frame, [bg, shade, chipTex, chip, sku, brand, title, sub]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * SOCIAL A — night quote
 * Brief: city-night essay · job = "slow down"
 * Palette: 墨色字场 40% · 霓虹照片 60% · 金色 accent 10%
 * Type: 马善政 夜 120 / 文楷 quote 48 / Outfit issue 20 / 小薇 credit 20
 * Grid: 左字场 44% · 右照片 56% · 金分线 · 阅读路径纵向
 * Signature: 金色单字 mark 起手 + 三行金句 + 底部 credit
 * ═══════════════════════════════════════════════════════════ */
const socialQuoteCover: BuiltinTemplate = {
  id: 'builtin-social-quote',
  name: '金句夜城 · 社交',
  description: '霓虹夜景侧图 + 左列金句 · 无底坞',
  sceneId: 'social',
  tags: ['摄影', '编辑'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const ink = '#0B0910';
    const bone = '#FFF6E8';
    const gold = '#E8C56A';
    const photo = await loadTemplateAsset('neon');
    const { doc, frameId } = emptyDoc('金句夜城', 'social');
    const frame = makeFrame(frameId, W, H, '方图', ink);

    const splitX = Math.round(W * 0.44);
    // Soft ink field — gradient edge into the photo instead of a hard slab
    const field = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: splitX + 48,
      height: H,
      fill: 'linear-gradient(90deg, rgba(11,9,16,1) 0%, rgba(11,9,16,0.96) 72%, rgba(11,9,16,0) 100%)',
      name: '字场',
    });
    const plate = makeImageInRect(frameId, assets, photo, splitX, 0, W - splitX, H, {
      name: '夜城',
      locked: true,
      focusX: 0.55,
      focusY: 0.4,
    });
    const hair = makeLine(frameId, splitX, 72, 0, H - 144, {
      stroke: gold,
      strokeWidth: 2,
      name: '分线',
      locked: true,
    });

    const issue = makeRoleText(frameId, 'meta', '\u591c\u57ce\u91d1\u53e5  \u00b7  03', 56, 76, RAMP_SQUARE, {
      color: gold,
      fontFamily: FONT_META,
      bold: true,
      fontSize: 20,
    });
    const mark = placeTextBelow(
      issue,
      makeRoleText(frameId, 'script', '夜', 56, 0, RAMP_SQUARE, {
        color: gold,
        fontSize: 120,
        align: 'left',
        fontFamily: FONT_XING,
      }),
      48,
    );
    const quote = placeTextBelow(
      mark,
      makeRoleText(frameId, 'serifQuote', '灯光把城市\n变成一张\n旧照片', 56, 0, RAMP_SQUARE, {
        color: bone,
        fontSize: 48,
        lineHeight: 1.5,
        fontFamily: FONT_SONG,
      }),
      40,
    );
    const credit = makeRoleText(frameId, 'caption', '夜记 · 城市随笔', 56, 884, RAMP_SQUARE, {
      color: 'rgba(255,246,232,0.55)',
      fontFamily: FONT_FANG,
      fontSize: 20,
    });

    return finish(doc, frame, [plate, field, hair, issue, mark, quote, credit]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * SOCIAL B — open house announce
 * Brief: studio open house · job = "save the date"
 * Palette: 静物照片 50% · 左罩 40% · 珊瑚日期带 10%
 * Type: 黑体日期 128 / 黑体主标 72 / 小薇 caption 22 / meta 刊头 24
 * Grid: 右 240 日期带 · 左 62% 文字块 · 左轴 48
 * Signature: 珊瑚竖日期带 + 中文双行标题 + 珊瑚地点
 * ═══════════════════════════════════════════════════════════ */
const socialAnnounce: BuiltinTemplate = {
  id: 'builtin-social-announce',
  name: '活动角饰 · 社交',
  description: '静物底 + 日期条带 + 双语报名',
  sceneId: 'social',
  tags: ['促销', '摄影'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const bone = '#FFF8F0';
    const coral = '#C45C45';
    const photo = await loadTemplateAsset('still');
    const { doc, frameId } = emptyDoc('活动角饰', 'social');
    const frame = makeFrame(frameId, W, H, '方图', '#120E0C');

    const kraft = await loadTemplateAsset('kraft');
    const bg = makeCoverImage(frameId, assets, photo, W, H, {
      name: '静物',
      locked: true,
      focusX: 0.55,
      focusY: 0.4,
    });
    const veil = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: Math.round(W * 0.64),
      height: H,
      fill: 'linear-gradient(90deg, rgba(8,6,4,0.78) 0%, rgba(8,6,4,0.42) 70%, rgba(8,6,4,0) 100%)',
      name: '左罩',
    });

    // Date band with kraft grain under coral wash — less flat chrome
    const bandTex = makeImageInRect(frameId, assets, kraft, W - 240, 0, 240, H, {
      name: '日期带纹',
      locked: true,
      opacity: 0.28,
    });
    const band = makeShape(frameId, 'rect', {
      x: W - 240,
      y: 0,
      width: 240,
      height: H,
      fill: 'rgba(196,92,69,0.9)',
      name: '日期带',
      locked: true,
    });
    const month = makeRoleText(frameId, 'meta', '\u516b\u6708', W - 120, 96, RAMP_SQUARE, {
      color: bone,
      align: 'center',
      fontSize: 22,
      fontFamily: FONT_META,
      bold: true,
    });
    const day = condenseText(
      makeRoleText(frameId, 'display', '16', W - 120, 200, RAMP_SQUARE, {
        color: bone,
        align: 'center',
        fontSize: 128,
        fontFamily: FONT_HEI,
        bold: true,
      }),
      0.86,
    );
    const time = makeRoleText(frameId, 'meta', '\u5468\u516d\n14:00', W - 120, 760, RAMP_SQUARE, {
      color: bone,
      align: 'center',
      fontFamily: FONT_META,
      fontSize: 20,
      bold: true,
      lineHeight: 1.5,
    });

    const en = makeRoleText(frameId, 'meta', '\u5de5\u4f5c\u5ba4\u9080\u8bf7', 48, 620, RAMP_SQUARE, {
      color: 'rgba(255,248,240,0.78)',
      fontSize: 24,
      fontFamily: FONT_META,
      bold: true,
    });
    const zh = placeTextBelow(
      en,
      makeRoleText(frameId, 'display', '开放日', 48, 0, RAMP_SQUARE, {
        color: bone,
        fontSize: 72,
        fontFamily: FONT_HEI,
        bold: true,
      }),
      28,
    );
    const where = placeTextBelow(
      zh,
      makeRoleText(frameId, 'caption', '二楼展厅  ·  免费入场', 48, 0, RAMP_SQUARE, {
        color: coral,
        fontFamily: FONT_FANG,
        fontSize: 22,
      }),
      36,
    );

    return finish(doc, frame, [bg, veil, bandTex, band, month, day, time, en, zh, where]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * WECHAT A — headline photo (full-bleed + left type field)
 * Brief: wechat headline · job = "swipe stops here"
 * Format: ~2.35:1 (1800×766) · Chinese-first · one focus
 * Signature: forest full-bleed + left ink veil + lemon seam + Hei title
 * Asset: forest · Export hint 900×383
 * ═══════════════════════════════════════════════════════════ */
const wechatHeadlinePhoto: BuiltinTemplate = {
  id: 'builtin-wechat-headline-photo',
  name: '头条 · 摄影横幅',
  description: '全出血摄影 + 左侧字场 · 公众号头条比例',
  sceneId: 'wechatCover',
  tags: ['摄影', '编辑'],
  build: async ({ assets }) => {
    const W = 1800;
    const H = 766;
    const bone = '#FFF8EC';
    const lemon = '#FFE566';
    const ink = '#0A1610';
    const photo = await loadTemplateAsset('forest');
    const { doc, frameId } = emptyDoc('头条摄影', 'wechatCover');
    const frame = makeFrame(frameId, W, H, '头条', ink);

    // Full-bleed cover; bias right so light shafts sit in the photo half.
    const bg = makeCoverImage(frameId, assets, photo, W, H, {
      name: '风景',
      locked: true,
      focusX: 0.68,
      focusY: 0.4,
    });
    // Soft left type field — one composition, not a hard split slab.
    const field = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: Math.round(W * 0.48),
      height: H,
      fill: 'linear-gradient(90deg, rgba(6,14,10,0.96) 0%, rgba(6,14,10,0.82) 48%, rgba(6,14,10,0.28) 78%, rgba(6,14,10,0) 100%)',
      name: '字场晕',
    });

    // Stack with measured gaps — text anchors are middle-baseline.
    const colX = 118;
    const title = makeRoleText(frameId, 'display', '把风景\n写成标题', colX, Math.round(H * 0.44), RAMP_WECHAT, {
      color: bone,
      align: 'left',
      fontSize: 88,
      lineHeight: 1.08,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const col = placeTextAbove(
      title,
      makeRoleText(frameId, 'meta', '深度专栏  ·  周末', colX, 0, RAMP_WECHAT, {
        color: lemon,
        align: 'left',
        fontFamily: FONT_META,
        bold: true,
        fontSize: 28,
      }),
      48,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'fang', '公众号头条  ·  一屏停住', colX, 0, RAMP_WECHAT, {
        color: 'rgba(255,248,236,0.78)',
        align: 'left',
        fontFamily: FONT_FANG,
        fontSize: 26,
      }),
      44,
    );
    const ruleY = Math.round((textBottom(title) + textTop(sub)) / 2);
    const rule = makeLine(frameId, colX, ruleY, 120, 0, {
      stroke: 'rgba(255,229,102,0.65)',
      strokeWidth: 2,
      name: '短线',
      locked: true,
    });
    const seam = makeShape(frameId, 'rect', {
      x: 78,
      y: Math.round(textTop(col) - 8),
      width: 7,
      height: Math.round(textBottom(sub) - textTop(col) + 16),
      fill: lemon,
      name: '竖标',
    });

    return finish(doc, frame, [bg, field, seam, col, title, rule, sub]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * WECHAT B — editorial color blocks
 * Brief: opinion column · job = "one clear point"
 * Palette: 墨绿底 70% · 金标 10% · 骨色字 20%
 * Signature: asymmetric rail + authored title lockup (not a sparse slab)
 * ═══════════════════════════════════════════════════════════ */
const wechatHeadlineBlocks: BuiltinTemplate = {
  id: 'builtin-wechat-headline-blocks',
  name: '头条 · 色块编辑',
  description: '色块分区 + 栏目名 + 主标题 · 公众号头条比例',
  sceneId: 'wechatCover',
  tags: ['编辑', '极简'],
  build: async () => {
    const W = 1800;
    const H = 766;
    const bone = '#FFF8EC';
    const field = '#163022';
    const deep = '#0A1610';
    const accent = '#C9A227';
    const railW = Math.round(W * 0.22);
    const { doc, frameId } = emptyDoc('头条色块', 'wechatCover');
    const frame = makeFrame(frameId, W, H, '头条', field);

    const left = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: railW,
      height: H,
      fill: deep,
      name: '左色场',
    });
    const bar = makeVeil(frameId, {
      x: railW,
      y: 0,
      width: 8,
      height: H,
      fill: accent,
      name: '金线',
    });
    // Rail volume: folio + readable 「读」 mark (secondary, not competing).
    const folio = makeRoleText(frameId, 'meta', 'VOL. 08', Math.round(railW / 2), Math.round(H * 0.12), RAMP_WECHAT, {
      color: 'rgba(201,162,39,0.88)',
      align: 'center',
      fontFamily: FONT_META,
      bold: true,
      fontSize: 26,
    });
    const mark = makeRoleText(frameId, 'display', '读', Math.round(railW / 2), Math.round(H * 0.56), RAMP_WECHAT, {
      color: 'rgba(201,162,39,0.42)',
      align: 'center',
      fontSize: 180,
      fontFamily: FONT_HEI,
      bold: true,
    });
    mark.locked = true;

    // Authored stage: corner ticks + centered lockup + quiet folio plate.
    const stageX = railW + 8;
    const stageW = W - stageX;
    const colX = stageX + Math.round(stageW * 0.1);
    const tick = 36;
    const tickStroke = 'rgba(201,162,39,0.72)';
    const corners = [
      makeLine(frameId, colX, Math.round(H * 0.16), tick, 0, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-上左横',
        locked: true,
      }),
      makeLine(frameId, colX, Math.round(H * 0.16), 0, tick, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-上左竖',
        locked: true,
      }),
      makeLine(frameId, W - Math.round(stageW * 0.1) - tick, Math.round(H * 0.16), tick, 0, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-上右横',
        locked: true,
      }),
      makeLine(frameId, W - Math.round(stageW * 0.1), Math.round(H * 0.16), 0, tick, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-上右竖',
        locked: true,
      }),
      makeLine(frameId, colX, Math.round(H * 0.86), tick, 0, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-下左横',
        locked: true,
      }),
      makeLine(frameId, colX, Math.round(H * 0.86) - tick, 0, tick, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-下左竖',
        locked: true,
      }),
      makeLine(frameId, W - Math.round(stageW * 0.1) - tick, Math.round(H * 0.86), tick, 0, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-下右横',
        locked: true,
      }),
      makeLine(frameId, W - Math.round(stageW * 0.1), Math.round(H * 0.86) - tick, 0, tick, {
        stroke: tickStroke,
        strokeWidth: 2,
        name: '角-下右竖',
        locked: true,
      }),
    ];

    const lockX = stageX + Math.round(stageW / 2);
    // Title first, then measured stack — kicker must clear the 2-line Hei box.
    const title = makeRoleText(frameId, 'display', '一屏讲清\n一件事', lockX, Math.round(H * 0.46), RAMP_WECHAT, {
      color: bone,
      align: 'center',
      fontSize: 88,
      fontFamily: FONT_HEI,
      bold: true,
      lineHeight: 1.08,
    });
    const col = placeTextAbove(
      title,
      makeRoleText(frameId, 'meta', '栏目  ·  深度', lockX, 0, RAMP_WECHAT, {
        color: accent,
        align: 'center',
        fontFamily: FONT_META,
        bold: true,
        fontSize: 28,
      }),
      48,
    );
    const foot = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '本周精选  ·  公众号头条', lockX, 0, RAMP_WECHAT, {
        color: 'rgba(255,248,236,0.7)',
        align: 'center',
        fontFamily: FONT_FANG,
        fontSize: 26,
      }),
      48,
    );
    const ruleY = Math.round((textBottom(title) + textTop(foot)) / 2) - 2;
    const rule = makeVeil(frameId, {
      x: lockX - 64,
      y: ruleY,
      width: 128,
      height: 5,
      fill: accent,
      name: '金短线',
    });
    // Quiet plate number on the far stage — volume without competing.
    const plate = makeRoleText(frameId, 'latinDisplay', '08', W - Math.round(stageW * 0.07), Math.round(H * 0.78), RAMP_WECHAT, {
      color: 'rgba(255,248,236,0.12)',
      align: 'right',
      fontFamily: FONT_LATIN_DISPLAY,
      fontSize: 120,
      bold: true,
    });
    plate.locked = true;

    return finish(doc, frame, [left, bar, folio, mark, ...corners, col, title, rule, foot, plate]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * WECHAT C — sub square number hook
 * Brief: sub-item square · job = "benefit hook"
 * Signature: 「07条实用清单」 as one lockup · exclusive checklist plate
 * Asset: checklist (not shared with scenic L1 mist quote)
 * ═══════════════════════════════════════════════════════════ */
const wechatSubSquare: BuiltinTemplate = {
  id: 'builtin-wechat-sub-square',
  name: '次条 · 数字钩子',
  description: '1:1 次条方图 · 左数字右图',
  sceneId: 'wechatCover',
  tags: ['促销', '极简'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const bone = '#FFF8EC';
    const coral = '#B8322B';
    const photo = await loadTemplateAsset('checklist');
    const { doc, frameId } = emptyDoc('次条方图', 'wechatCover');
    const frame = makeFrame(frameId, W, H, '次条', '#120E0C');

    const split = Math.round(W * 0.5);
    const bg = makeImageInRect(frameId, assets, photo, split, 0, W - split, H, {
      name: '清单图',
      locked: true,
      focusX: 0.42,
      focusY: 0.45,
    });
    // Slight dark wash so desk plate holds contrast against coral type.
    const photoVeil = makeVeil(frameId, {
      x: split,
      y: 0,
      width: W - split,
      height: H,
      fill: 'linear-gradient(90deg, rgba(14,12,11,0.35) 0%, rgba(14,12,11,0.08) 35%, rgba(14,12,11,0) 100%)',
      name: '图侧晕',
    });
    const field = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: split,
      height: H,
      fill: '#0E0C0B',
      name: '字场',
    });
    const tick = makeShape(frameId, 'rect', {
      x: split - 7,
      y: 0,
      width: 7,
      height: H,
      fill: coral,
      name: '边标',
    });

    const colX = 56;
    const meta = makeRoleText(frameId, 'meta', '次条  ·  收藏', colX, 140, RAMP_SQUARE, {
      color: 'rgba(255,248,236,0.58)',
      align: 'left',
      fontFamily: FONT_META,
      bold: true,
      fontSize: 22,
    });
    // 「07条」 as one unit (right of number, bottom-aligned) + 「实用清单」 below — no AABB hits.
    const num = makeRoleText(frameId, 'display', '07', colX, 360, RAMP_SQUARE, {
      color: coral,
      align: 'left',
      fontSize: 168,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const unit = placeTextRight(
      num,
      makeRoleText(frameId, 'display', '条', 0, 0, RAMP_SQUARE, {
        color: coral,
        align: 'left',
        fontSize: 52,
        fontFamily: FONT_HEI,
        bold: true,
      }),
      6,
      'bottom',
    );
    const title = placeTextBelow(
      num,
      makeRoleText(frameId, 'display', '实用清单', colX, 0, RAMP_SQUARE, {
        color: bone,
        align: 'left',
        fontSize: 56,
        fontFamily: FONT_HEI,
        bold: true,
      }),
      32,
    );
    // If 「条」 hangs below 「07」, push title further so it clears both.
    const unitClear = placeTextBelow(unit, title, 20);
    const titleFinal = textTop(unitClear) > textTop(title) ? unitClear : title;
    const ruleY = Math.round(textBottom(titleFinal) + 28);
    const rule = makeLine(frameId, colX, ruleY, 96, 0, {
      stroke: 'rgba(184,50,43,0.8)',
      strokeWidth: 3,
      name: '短线',
      locked: true,
    });
    const sub = placeTextBelow(
      titleFinal,
      makeRoleText(frameId, 'caption', '打开就能用  ·  周末备着', colX, 0, RAMP_SQUARE, {
        color: 'rgba(255,248,236,0.7)',
        align: 'left',
        fontFamily: FONT_FANG,
        fontSize: 24,
      }),
      44,
    );

    return finish(doc, frame, [bg, photoVeil, field, tick, meta, num, unit, titleFinal, rule, sub]);
  },
};

/* ═══════════════════════════════════════════════════════════
 * XHS — card-type shelf + suites (structure × theme) + photo side
 * ═══════════════════════════════════════════════════════════ */
const XHS_CARD_THEME: Partial<Record<XhsCardTypeId, Partial<XhsTheme>>> = {
  cover: { skin: 'bigType', palette: 'night', bg: 'solid', typeScale: 'lg' },
  body: { skin: 'magazine', palette: 'mistBlue', bg: 'solid', typeScale: 'md' },
  plain: { skin: 'memoPaper', palette: 'inkMinimal', bg: 'rules', typeScale: 'md' },
  summary: { skin: 'magazine', palette: 'mistBlue', bg: 'solid', typeScale: 'md' },
  tips: { skin: 'magazine', palette: 'forest', bg: 'solid', typeScale: 'md' },
  compare: { skin: 'magazine', palette: 'inkMinimal', bg: 'solid', typeScale: 'md' },
  steps: { skin: 'classic', palette: 'clay', bg: 'solid', typeScale: 'md' },
  stats: { skin: 'magazine', palette: 'mistBlue', bg: 'solid', typeScale: 'md' },
  faq: { skin: 'magazine', palette: 'forest', bg: 'solid', typeScale: 'md' },
  checklist: { skin: 'memoPaper', palette: 'amber', bg: 'rules', typeScale: 'md' },
  quote: { skin: 'magazine', palette: 'night', bg: 'solid', typeScale: 'lg' },
  ending: { skin: 'magazine', palette: 'inkMinimal', bg: 'solid', typeScale: 'md' },
};

function shelfTag(shelf: 'cover' | 'inner' | 'ending'): string {
  switch (shelf) {
    case 'cover':
      return '封面';
    case 'inner':
    case 'ending':
      return '内页';
    default: {
      const _e: never = shelf;
      void _e;
      return '内页';
    }
  }
}

const xhsCardBuiltins: BuiltinTemplate[] = XHS_CARD_TYPES.map((meta) => ({
  id: `builtin-xhs-card-${meta.id}`,
  name: `小红书 · ${meta.label}`,
  description: meta.description,
  sceneId: 'xhsNote' as const,
  tags: [shelfTag(meta.shelf), '文字干货', '编辑'],
  build: async () =>
    buildXhsCardDocument(meta.id, XHS_CARD_THEME[meta.id] ?? { skin: 'classic', palette: 'peach' }),
}));

const xhsSuiteBuiltins: BuiltinTemplate[] = XHS_SUITE_PRESETS.map((suite) => ({
  id: `builtin-xhs-suite-${suite.id}`,
  name: `成套 · ${suite.name}`,
  description: suite.description,
  sceneId: 'xhsNote' as const,
  tags: ['成套', '编辑'],
  build: async () => buildXhsSuiteDocument(suite.cardTypes, suite.theme, suite.name),
}));

const xhsSignatureBuiltins: BuiltinTemplate[] = XHS_SIGNATURE_BUILTINS;

/* Photography side branch — not text-as-image main path */
const xhsProductSquare: BuiltinTemplate = {
  id: 'builtin-xhs-product-square',
  name: '产品方图 · 1:1',
  description: '静物产品位 · 简标',
  sceneId: 'xhsNote',
  tags: ['摄影', '促销'],
  build: async ({ assets }) => {
    const W = 1080;
    const H = 1080;
    const bone = '#FFF8EC';
    const ink = '#0C0B0A';
    // Own gadget plate — never reuse promo headphone `product.jpg`
    const photo = await loadTemplateAsset('gadget');
    const { doc, frameId } = emptyDoc('产品方图', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '方图', '#F0F0F0');

    const bg = makeCoverImage(frameId, assets, photo, W, H, {
      name: '产品',
      locked: true,
      focusX: 0.5,
      focusY: 0.48,
    });
    const topVeil = makeVeil(frameId, {
      x: 0,
      y: 0,
      width: W,
      height: 240,
      fill: 'linear-gradient(180deg, rgba(12,11,10,0.42) 0%, rgba(12,11,10,0) 100%)',
      name: '顶晕',
    });
    const tag = makeShape(frameId, 'roundRect', {
      x: 48,
      y: 48,
      width: 128,
      height: 48,
      fill: ink,
      cornerRadius: 6,
      name: '标签',
    });
    const tagT = makeRoleText(frameId, 'meta', '新品', 112, 72, RAMP_SQUARE, {
      color: bone,
      align: 'center',
      fontSize: 20,
      fontFamily: FONT_META,
      bold: true,
    });
    // Deeper editorial dock — measured title/sub stack, not a thin bar
    const bar = makeVeil(frameId, {
      x: 0,
      y: H - 220,
      width: W,
      height: 220,
      fill: 'linear-gradient(180deg, rgba(12,11,10,0) 0%, rgba(12,11,10,0.78) 36%, rgba(12,11,10,0.94) 100%)',
      name: '底栏',
    });
    const title = makeRoleText(frameId, 'display', '值得入手', 56, H - 108, RAMP_SQUARE, {
      color: bone,
      fontSize: 52,
      fontFamily: FONT_HEI,
      bold: true,
    });
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '本周好物 · 实测手感', 56, 0, RAMP_SQUARE, {
        color: 'rgba(255,248,236,0.58)',
        fontFamily: FONT_META,
        fontSize: 20,
      }),
      22,
    );

    return finish(doc, frame, [bg, topVeil, tag, tagT, bar, title, sub]);
  },
};

const builtinTemplates: BuiltinTemplate[] = [
  posterFieldStack,
  posterCollage,
  cardPortraitStrip,
  cardSeal,
  adPriceSplit,
  adTexture,
  socialQuoteCover,
  socialAnnounce,
  wechatHeadlinePhoto,
  wechatHeadlineBlocks,
  wechatSubSquare,
  ...xhsSignatureBuiltins,
  ...xhsCardBuiltins,
  ...xhsSuiteBuiltins,
  xhsProductSquare,
];

export function listBuiltinTemplates(): BuiltinTemplate[] {
  return [...builtinTemplates];
}

export function getBuiltinTemplate(id: string): BuiltinTemplate | undefined {
  return builtinTemplates.find((t) => t.id === id);
}

export async function buildBuiltinDocument(
  id: string,
  ctx: BuiltinBuildContext,
): Promise<StudioDocument | null> {
  const tpl = getBuiltinTemplate(id);
  if (!tpl) return null;
  return tpl.build(ctx);
}
