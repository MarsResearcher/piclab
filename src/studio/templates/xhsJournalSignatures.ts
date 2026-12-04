/**
 * Journal / stationery signatures — paper shells with disciplined type.
 * Atmosphere lives on the canvas; stickers are sparse (≤2) and purposeful.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { emptyDoc, makeFrame, makeLine, makeShape } from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { makeRoleText } from './templateType';
import { makeCheckBox, makeNumberBadge } from './xhsCraft';
import { makeVeil } from './templateCraft';
import {
  FONT_HAND,
  FONT_HEI,
  FONT_KAI,
  FONT_META,
  FONT_SANS,
  FONT_SONG,
  FONT_YUAN,
} from './templatePalettes';
import {
  XHS_SIG_H,
  XHS_SIG_RAMP,
  XHS_SIG_W,
  makeTapeStrip,
  makeTornBand,
} from './xhsComposition';
import {
  makeJournalShell,
  makeOffsetShadowCard,
  makeWindowChrome,
} from './xhsAtmosphere';
import { placeSticker } from './stickerAssets';

function put(doc: StudioDocument, nodes: SceneNode[]): void {
  for (const n of nodes) doc.nodes[n.id] = n;
}

function finish(doc: StudioDocument, frame: FrameNode, nodes: SceneNode[]): StudioDocument {
  frame.children.push(...nodes.filter((n) => n.parentId === frame.id).map((n) => n.id));
  put(doc, [frame, ...nodes]);
  return doc;
}

function journalMeta(
  id: string,
  name: string,
  description: string,
  catTag: string,
): Pick<BuiltinTemplate, 'id' | 'name' | 'description' | 'sceneId' | 'tags'> {
  return {
    id: `builtin-xhs-${id}`,
    name,
    description,
    sceneId: 'xhsNote',
    tags: ['签名', '手账', '氛围', catTag],
  };
}

/* Shared stationery tokens — soft, desaturated, China-native */
const PAPER = '#FFFCF8';
const INK = '#1C1916';
const MUTE = 'rgba(28,25,22,0.52)';

/* 1 — spring energy: blush field + clean list, one botanical accent */
const sigJournalSpring: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-spring',
    '春日清单 · 手账',
    '浅粉纸场 + 编号清单 + 一枚植物角贴',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#F3E4E6';
    const accent = '#B86B78';
    const { doc, frameId } = emptyDoc('春日清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pad = 64;
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        grid: 'rgba(255,255,255,0.28)',
        page: {
          kind: 'plain',
          x: pad,
          y: pad,
          width: W - pad * 2,
          height: H - pad * 2,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.08)',
          strokeWidth: 1,
          radius: 20,
        },
      }),
      makeRoleText(frameId, 'meta', 'SPRING  ·  VOL. 03', pad + 56, pad + 72, XHS_SIG_RAMP, {
        name: '副标',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '春日轻清单', pad + 56, pad + 140, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_SONG,
        fontSize: 64,
        bold: false,
      }),
      makeLine(frameId, pad + 56, pad + 188, 96, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
      makeRoleText(
        frameId,
        'caption',
        '三件小事，把季节放进日常',
        pad + 56,
        pad + 230,
        XHS_SIG_RAMP,
        {
          name: '提示',
          color: MUTE,
          fontFamily: FONT_KAI,
          fontSize: 24,
        },
      ),
    ];
    const sections = [
      { t: '出门走动一下', d: '散步或拉伸十五分钟，让身体慢慢醒过来。' },
      { t: '把光放进房间', d: '拉开窗帘，换一盆当季小花，情绪也会变亮。' },
      { t: '一顿轻食', d: '用时令蔬菜做一顿简单早餐，味觉也是季节。' },
    ];
    sections.forEach((s, i) => {
      const yy = pad + 320 + i * 220;
      nodes.push(
        ...makeNumberBadge(frameId, {
          x: pad + 56,
          y: yy,
          size: 48,
          fill: accent,
          ink: PAPER,
          num: String(i + 1),
          ramp: XHS_SIG_RAMP,
        }),
        makeRoleText(frameId, 'display', s.t, pad + 128, yy + 8, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 34,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.d, pad + 128, yy + 64, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 24,
          lineHeight: 1.55,
        }),
        makeLine(frameId, pad + 128, yy + 140, W - pad * 2 - 184, 0, {
          stroke: 'rgba(28,25,22,0.08)',
          strokeWidth: 1,
          name: `分隔${i + 1}`,
          locked: true,
        }),
      );
    });
    nodes.push(
      await placeSticker(frameId, assets, 'illust-plant', W - 220, H - 280, {
        width: 140,
        deg: -4,
        locked: true,
        opacity: 0.9,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 2 — wishlist spiral: notebook kept, stickers gone, quieter type */
const sigJournalWishlist: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-wishlist',
    '愿望清单 · 线圈本',
    '线圈纸壳 + 勾选行 + 细行线',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E8DFD2';
    const accent = '#8B5A3C';
    const { doc, frameId } = emptyDoc('愿望清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const paperX = 72;
    const paperY = 88;
    const paperW = W - 144;
    const paperH = H - 176;
    const items = [
      '读完一本新书',
      '学会一道家常菜',
      '去一趟近郊小旅',
      '整理好自己的桌面',
      '给朋友写一封信',
      '坐下来喝杯安静的茶',
    ];
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        page: {
          kind: 'spiral',
          x: paperX,
          y: paperY,
          width: paperW,
          height: paperH,
          ring: '#2A3A4A',
          paper: PAPER,
        },
      }),
      makeRoleText(frameId, 'meta', 'WISHLIST  ·  2026', paperX + 88, paperY + 64, XHS_SIG_RAMP, {
        name: '副标',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '慢慢想做的事', paperX + 88, paperY + 128, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_SONG,
        fontSize: 52,
      }),
      makeLine(frameId, paperX + 88, paperY + 168, 72, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
    ];
    items.forEach((t, i) => {
      const yy = paperY + 230 + i * 108;
      nodes.push(
        makeCheckBox(frameId, {
          x: paperX + 88,
          y: yy,
          size: 32,
          stroke: accent,
        }),
        makeRoleText(frameId, 'body', t, paperX + 140, yy + 16, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 30,
        }),
        makeLine(frameId, paperX + 88, yy + 56, paperW - 160, 0, {
          stroke: 'rgba(139,90,60,0.22)',
          strokeWidth: 1,
          name: `行线${i}`,
          locked: true,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 3 — emergency guide: cream + restrained coral, no sticker dump */
const sigJournalEmergency: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-emergency',
    '应急干货 · 手账',
    '米白纸壳 + 重点条 + 短清单',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#F4EFE6';
    const accent = '#C45C3A';
    const { doc, frameId } = emptyDoc('应急干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pad = 56;
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        page: {
          kind: 'plain',
          x: pad,
          y: pad,
          width: W - pad * 2,
          height: H - pad * 2,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.1)',
          strokeWidth: 1.5,
          radius: 12,
        },
      }),
      makeShape(frameId, 'roundRect', {
        x: pad + 48,
        y: pad + 56,
        width: 120,
        height: 40,
        fill: accent,
        cornerRadius: 6,
        name: '标签',
      }),
      makeRoleText(frameId, 'meta', '速存', pad + 108, pad + 76, XHS_SIG_RAMP, {
        name: '属性',
        align: 'center',
        color: PAPER,
        fontFamily: FONT_META,
        fontSize: 18,
        bold: true,
      }),
      makeRoleText(frameId, 'display', '突然生病\n该怎么办', pad + 48, pad + 200, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 64,
        bold: true,
        lineHeight: 1.2,
      }),
      makeRoleText(
        frameId,
        'caption',
        '给身边人的应急备忘 · 收藏备用',
        pad + 48,
        pad + 360,
        XHS_SIG_RAMP,
        {
          name: '副标',
          color: MUTE,
          fontFamily: FONT_KAI,
          fontSize: 24,
        },
      ),
      makeVeil(frameId, {
        x: pad + 48,
        y: pad + 430,
        width: W - pad * 2 - 96,
        height: 520,
        fill: '#F7F1E8',
        name: '信息卡',
      }),
    ];
    const tips = [
      '先量体温，记录开始时间',
      '备好常备药与电解质水',
      '联系可帮忙的亲友',
      '必要时及时就医，不要硬撑',
    ];
    tips.forEach((t, i) => {
      const yy = pad + 480 + i * 100;
      nodes.push(
        makeShape(frameId, 'ellipse', {
          x: pad + 80,
          y: yy + 8,
          width: 12,
          height: 12,
          fill: accent,
          name: `点${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'body', t, pad + 116, yy, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_SANS,
          fontSize: 28,
        }),
      );
    });
    void assets;
    return finish(doc, frame, nodes);
  },
};

/* 4 — time management: ivory + ink editorial, no speech-bubble sludge */
const sigJournalTime: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-time',
    '时间管理 · 编辑页',
    '象牙色纸片 + 大字钩子 + 三条行动',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#EDE6D8';
    const accent = '#3D5A4A';
    const { doc, frameId } = emptyDoc('时间管理', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const cardX = 64;
    const cardY = 80;
    const cardW = W - 128;
    const cardH = H - 160;
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        page: {
          kind: 'offsetCard',
          x: cardX,
          y: cardY,
          width: cardW,
          height: cardH,
          fill: PAPER,
          shadow: 'rgba(61,90,74,0.28)',
          offset: 10,
          stroke: 'rgba(28,25,22,0.12)',
          strokeWidth: 1.5,
          radius: 16,
        },
      }),
      makeRoleText(frameId, 'meta', 'FOCUS  ·  NOTE', cardX + 56, cardY + 64, XHS_SIG_RAMP, {
        name: '标签',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '别把时间\n浪费在忙乱上', cardX + 56, cardY + 160, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 56,
        bold: true,
        lineHeight: 1.22,
      }),
      makeRoleText(
        frameId,
        'fang',
        '三件可立刻开始的事',
        cardX + 56,
        cardY + 340,
        XHS_SIG_RAMP,
        {
          name: '副标',
          color: MUTE,
          fontFamily: FONT_KAI,
          fontSize: 26,
        },
      ),
      makeLine(frameId, cardX + 56, cardY + 390, cardW - 112, 0, {
        stroke: 'rgba(28,25,22,0.1)',
        strokeWidth: 1,
        name: '分隔',
        locked: true,
      }),
    ];
    const tips = [
      { n: '01', t: '写下今日唯一重点' },
      { n: '02', t: '把琐事收进固定时段' },
      { n: '03', t: '睡前复盘三行就够' },
    ];
    tips.forEach((tip, i) => {
      const yy = cardY + 450 + i * 140;
      nodes.push(
        makeRoleText(frameId, 'meta', tip.n, cardX + 56, yy, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'display', tip.t, cardX + 140, yy - 4, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_YUAN,
          fontSize: 34,
          bold: true,
        }),
      );
    });
    nodes.push(
      makeRoleText(frameId, 'caption', 'PicLab · 本地手账', cardX + 56, H - 140, XHS_SIG_RAMP, {
        name: '提示',
        color: MUTE,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 5 — browser window tips: cool sage, quieter chrome */
const sigJournalWindow: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-window',
    '浏览器窗 · 干货',
    '伪窗口纸壳 + 编号要点',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#D9E4DE';
    const accent = '#3A6B5A';
    const { doc, frameId } = emptyDoc('浏览器干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const wx = 56;
    const wy = 72;
    const ww = W - 112;
    const wh = H - 144;
    const tips = [
      { t: '先写结论，再补证据', d: '读者三秒内看懂你在说什么' },
      { t: '一页只讲一个点', d: '信息密度高，也要留白' },
      { t: '用清单替长段', d: '手指滑动时更容易停留' },
      { t: '结尾留一个动作', d: '收藏 / 试一下 / 跟做' },
    ];
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      ...makeWindowChrome(frameId, {
        x: wx,
        y: wy,
        width: ww,
        height: wh,
        fill: PAPER,
        barFill: '#E8F0EB',
        stroke: 'rgba(28,25,22,0.16)',
      }),
      makeRoleText(frameId, 'display', '干货排版四招', wx + 48, wy + 100, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 44,
        bold: true,
      }),
      makeRoleText(frameId, 'meta', 'clearer notes', wx + 48, wy + 156, XHS_SIG_RAMP, {
        name: '副标',
        color: MUTE,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    ];
    tips.forEach((item, i) => {
      const yy = wy + 220 + i * 180;
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x: wx + 48,
          y: yy,
          width: 48,
          height: 48,
          fill: i % 2 === 0 ? accent : '#6A8F7C',
          cornerRadius: 10,
          name: `序号${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', String(i + 1), wx + 72, yy + 24, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          align: 'center',
          color: PAPER,
          fontFamily: FONT_HEI,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'body', item.t, wx + 120, yy + 4, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_SANS,
          fontSize: 30,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', item.d, wx + 120, yy + 52, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 22,
        }),
      );
    });
    void assets;
    return finish(doc, frame, nodes);
  },
};

/* 6 — sticky tips: muted sticky trio, no clip-art stars */
const sigJournalSticky: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-sticky',
    '便签三栏 · Tips',
    '三张低饱和便签 + 前后中节奏',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E6EAF0';
    const colors = ['#F3E6C8', '#E8D5D8', '#D5E4D8'];
    const titles = ['做之前', '做之中', '做之后'];
    const lines = [
      ['定一个小目标', '准备好工具', '把手机放远'],
      ['单任务计时', '遇到卡壳先记录', '每 25 分钟休息'],
      ['复盘一遍', '奖励自己', '写下明天一步'],
    ];
    const { doc, frameId } = emptyDoc('便签 Tips', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const nodes: SceneNode[] = [
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      makeRoleText(frameId, 'display', '今天的三张便签', W / 2, 100, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_SONG,
        fontSize: 48,
      }),
      makeRoleText(frameId, 'meta', 'before  ·  during  ·  after', W / 2, 160, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: MUTE,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    ];
    titles.forEach((title, i) => {
      const x = 48 + i * 344;
      const y = 230;
      const deg = i === 1 ? 0 : i === 0 ? -3 : 4;
      const card = makeOffsetShadowCard(frameId, {
        x,
        y,
        width: 312,
        height: 900,
        fill: colors[i],
        shadow: 'rgba(28,25,22,0.1)',
        offset: 8,
        stroke: 'rgba(28,25,22,0.12)',
        strokeWidth: 1.5,
        radius: 10,
      });
      card.forEach((n) => {
        if ('transform' in n) {
          n.transform = { ...n.transform, rotation: deg };
        }
      });
      nodes.push(
        ...card,
        makeRoleText(frameId, 'display', title, x + 156, y + 72, XHS_SIG_RAMP, {
          name: `标题${i + 1}`,
          align: 'center',
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 34,
          bold: true,
        }),
        makeLine(frameId, x + 48, y + 120, 216, 0, {
          stroke: 'rgba(28,25,22,0.14)',
          strokeWidth: 1,
          name: `线${i + 1}`,
          locked: true,
        }),
      );
      lines[i]!.forEach((line, li) => {
        nodes.push(
          makeRoleText(frameId, 'body', line, x + 40, y + 200 + li * 140, XHS_SIG_RAMP, {
            name: `条目${i + 1}_${li + 1}`,
            color: INK,
            fontFamily: FONT_KAI,
            fontSize: 26,
          }),
        );
      });
    });
    void assets;
    return finish(doc, frame, nodes);
  },
};

/* 7 — torn note: one band, one tape, one script line */
const sigJournalTorn: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-torn',
    '撕边笔记 · 胶布',
    '纸壳 + 一条撕边带 + 一句手写感',
    '手账',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E8E0D4';
    const accent = '#8A6B5A';
    const { doc, frameId } = emptyDoc('撕边笔记', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        page: {
          kind: 'plain',
          x: 72,
          y: 120,
          width: W - 144,
          height: H - 260,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.1)',
          strokeWidth: 1.5,
          radius: 4,
        },
      }),
      makeTapeStrip(frameId, {
        x: W / 2 - 90,
        y: 96,
        width: 180,
        height: 36,
        fill: 'rgba(138,107,90,0.45)',
        deg: -4,
      }),
      makeRoleText(frameId, 'meta', 'TODAY  ·  NOTE', W / 2, 220, XHS_SIG_RAMP, {
        name: '标签',
        align: 'center',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '今天想记住', W / 2, 290, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_SONG,
        fontSize: 52,
      }),
      ...makeTornBand(frameId, {
        x: 96,
        y: 380,
        width: W - 192,
        height: 140,
        fill: '#D9C8B8',
      }),
      makeRoleText(frameId, 'script', '慢一点也没关系', W / 2, 450, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_HAND,
        fontSize: 40,
      }),
      makeRoleText(
        frameId,
        'body',
        '把情绪写下来，把清单划掉，\n然后去睡一个好觉。',
        W / 2,
        620,
        XHS_SIG_RAMP,
        {
          name: '条目1',
          align: 'center',
          color: MUTE,
          fontFamily: FONT_KAI,
          fontSize: 28,
          lineHeight: 1.7,
        },
      ),
      makeRoleText(frameId, 'caption', '手账壳可换 · 内容可改', W / 2, H - 200, XHS_SIG_RAMP, {
        name: '提示',
        align: 'center',
        color: 'rgba(28,25,22,0.35)',
        fontFamily: FONT_META,
        fontSize: 18,
      }),
    ];
    return finish(doc, frame, nodes);
  },
};

/* 8 — steps: numbered editorial, one quiet sticker */
const sigJournalSteps: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-steps',
    '三步法 · 编辑干货',
    '步骤卡 + 编号节奏（少贴纸）',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#EFE8E0';
    const accent = '#A86B4A';
    const { doc, frameId } = emptyDoc('三步法干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const steps = [
      { n: '01', t: '找准痛点', d: '先写清楚「为什么要看」' },
      { n: '02', t: '拆成三步', d: '每步都能独立成一张图' },
      { n: '03', t: '留一个动作', d: '结尾给读者一个可执行的下一步' },
    ];
    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        page: {
          kind: 'offsetCard',
          x: 56,
          y: 64,
          width: W - 112,
          height: H - 128,
          fill: PAPER,
          shadow: 'rgba(168,107,74,0.22)',
          offset: 10,
          stroke: 'rgba(28,25,22,0.1)',
          strokeWidth: 1.5,
          radius: 16,
        },
      }),
      makeRoleText(frameId, 'meta', 'METHOD  ·  3 STEPS', W / 2, 140, XHS_SIG_RAMP, {
        name: '标签',
        align: 'center',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      makeRoleText(frameId, 'display', '干货也要有节奏', W / 2, 210, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_SONG,
        fontSize: 48,
      }),
      makeLine(frameId, W / 2 - 48, 250, 96, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
    ];
    steps.forEach((s, i) => {
      const yy = 340 + i * 260;
      nodes.push(
        makeShape(frameId, 'ellipse', {
          x: 120,
          y: yy,
          width: 72,
          height: 72,
          fill: accent,
          name: `序号${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', s.n, 156, yy + 36, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          align: 'center',
          color: PAPER,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'display', s.t, 220, yy + 12, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 36,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.d, 220, yy + 72, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 26,
        }),
      );
    });
    nodes.push(
      await placeSticker(frameId, assets, 'paperclip', W - 200, 120, {
        width: 48,
        deg: 18,
        locked: true,
        opacity: 0.85,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

export const XHS_JOURNAL_SIGNATURES: BuiltinTemplate[] = [
  sigJournalSpring,
  sigJournalWishlist,
  sigJournalEmergency,
  sigJournalTime,
  sigJournalWindow,
  sigJournalSticky,
  sigJournalTorn,
  sigJournalSteps,
];
