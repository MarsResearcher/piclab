/**
 * Journal / stationery signatures — paper shells with disciplined type.
 * Atmosphere lives on the canvas; stickers are sparse (≤2) and purposeful.
 * Recipes stay distinct: diary / timeline / sticky stack / paper tips /
 * spring season grid / spiral wish board / emergency memo / three-step card.
 * v0.1.38: scrapbook / real-photo materials around those recipes (live type kept).
 * v0.1.39: kraft / paper shell materials so polaroids sit on a real page face.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { emptyDoc, makeFrame, makeLine, makeShape } from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { makeRoleText } from './templateType';
import { makeVeil, placeTextBelow, textBottom } from './templateCraft';
import { loadTemplateAsset } from './templateAssets';
import {
  FONT_HAND,
  FONT_HEI,
  FONT_KAI,
  FONT_META,
  FONT_SANS,
} from './templatePalettes';
import {
  XHS_SIG_H,
  XHS_SIG_RAMP,
  XHS_SIG_W,
  makePolaroid,
  makeTapeStrip,
  makeTornBand,
} from './xhsComposition';
import {
  makeJournalShell,
  makeOffsetShadowCard,
} from './xhsAtmosphere';
import { placeSticker } from './stickerAssets';

/** Soft kraft plate for journal page faces — keeps type live and readable. */
function kraftFace(texture: ImageData, opacity = 0.42) {
  return {
    texture,
    opacity,
    blend: 'multiply' as GlobalCompositeOperation,
    grain: 0.28,
  };
}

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

/* 1 — spring: blush field + 2×2 season moments + botanical polaroids */
const sigJournalSpring: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-spring',
    '春日清单 · 手账',
    '浅粉纸场 + 春感四格 + 植物相框拼贴',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#F3E4E6';
    const accent = '#B86B78';
    const cell = 'rgba(184,107,120,0.08)';
    const tape = '#C9A090';
    const { doc, frameId } = emptyDoc('春日清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pad = 48;
    const pageX = pad;
    const pageY = pad;
    const pageW = W - pad * 2;
    const pageH = H - pad * 2;
    const colX = pageX + 44;
    const iris = await loadTemplateAsset('iris');
    const blossom = await loadTemplateAsset('blossom');
    const kraft = await loadTemplateAsset('kraft');

    const kicker = makeRoleText(frameId, 'meta', '春日  ·  第 03 期', colX, pageY + 56, XHS_SIG_RAMP, {
      name: '副标',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '春日轻清单', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 52,
        bold: true,
      }),
      22,
    );
    const tip = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '把季节拆成四格，随手记', colX, 0, XHS_SIG_RAMP, {
        name: '提示',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      26,
    );
    const quote = placeTextBelow(
      tip,
      makeRoleText(frameId, 'script', '风暖了，人也该慢一点', colX, 0, XHS_SIG_RAMP, {
        name: '春句',
        color: accent,
        fontFamily: FONT_HAND,
        fontSize: 34,
      }),
      36,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        grid: 'rgba(255,255,255,0.28)',
        fieldMaterial: { grain: 0.12 },
        page: {
          kind: 'plain',
          x: pageX,
          y: pageY,
          width: pageW,
          height: pageH,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.08)',
          strokeWidth: 1,
          radius: 20,
          material: kraftFace(kraft, 0.4),
        },
      }),
      makeTapeStrip(frameId, {
        x: W / 2 - 100,
        y: pageY - 16,
        width: 200,
        height: 34,
        fill: tape,
        deg: -3,
      }),
      kicker,
      title,
      makeLine(frameId, colX, textBottom(title) + 12, 88, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
      tip,
      quote,
      ...makePolaroid(frameId, assets, blossom, {
        x: W - 214,
        y: pageY + 20,
        width: 148,
        height: 176,
        pad: 10,
        footer: 24,
        deg: 8,
        slotName: '樱花片',
        frameName: '樱花框',
      }),
      makeTapeStrip(frameId, {
        x: W - 186,
        y: pageY + 10,
        width: 84,
        height: 24,
        fill: 'rgba(184,107,120,0.55)',
        deg: 14,
      }),
    ];

    const moments = [
      { mark: '光', t: '拉开窗帘', d: '让上午的光落进房间' },
      { mark: '风', t: '出门走一圈', d: '散步十五分钟就够' },
      { mark: '食', t: '一顿轻食', d: '时令菜简单炒一盘' },
      { mark: '记', t: '记下天气', d: '风 · 温度 · 路上气味' },
    ];
    const gridTop = Math.max(textBottom(quote) + 36, pageY + 210);
    const footerY = pageY + pageH - 88;
    const gridH = footerY - gridTop - 24;
    const gap = 20;
    const cellW = (pageW - 88 - gap) / 2;
    const cellH = (gridH - gap) / 2;
    moments.forEach((m, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = colX + col * (cellW + gap);
      const y = gridTop + row * (cellH + gap);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y,
          width: cellW,
          height: cellH,
          fill: cell,
          stroke: 'rgba(184,107,120,0.18)',
          strokeWidth: 1,
          cornerRadius: 18,
          name: `春格${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'display', m.mark, x + 28, y + cellH * 0.28, XHS_SIG_RAMP, {
          name: `春记${i + 1}`,
          color: accent,
          fontFamily: FONT_HEI,
          fontSize: 48,
          bold: true,
        }),
        makeRoleText(frameId, 'body', m.t, x + 28, y + cellH * 0.55, XHS_SIG_RAMP, {
          name: `春题${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 28,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', m.d, x + 28, y + cellH * 0.74, XHS_SIG_RAMP, {
          name: `春说${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 20,
        }),
      );
    });

    nodes.push(
      makeVeil(frameId, {
        x: colX,
        y: footerY,
        width: pageW - 220,
        height: 72,
        fill: 'rgba(184,107,120,0.1)',
        name: '观察底',
      }),
      makeRoleText(
        frameId,
        'meta',
        '本周观察  ·  樱花刚开  ·  傍晚风还凉',
        colX + 28,
        footerY + 36,
        XHS_SIG_RAMP,
        {
          name: '页脚',
          color: accent,
          fontFamily: FONT_META,
          fontSize: 18,
        },
      ),
      ...makePolaroid(frameId, assets, iris, {
        x: W - 200,
        y: footerY - 24,
        width: 128,
        height: 152,
        pad: 9,
        footer: 22,
        deg: -6,
        slotName: '鸢尾片',
        frameName: '鸢尾框',
      }),
      makeTapeStrip(frameId, {
        x: W - 172,
        y: footerY - 32,
        width: 70,
        height: 20,
        fill: tape,
        deg: -16,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 2 — wishlist spiral: wish-board + object/place polaroids */
const sigJournalWishlist: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-wishlist',
    '愿望清单 · 线圈本',
    '线圈纸壳 + 本季主愿 + 愿望墙 + 物件相框',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E8DFD2';
    const accent = '#8B5A3C';
    const chip = 'rgba(139,90,60,0.07)';
    const tape = '#B89578';
    const { doc, frameId } = emptyDoc('愿望清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const paperX = 56;
    const paperY = 56;
    const paperW = W - 112;
    const paperH = H - 112;
    const colX = paperX + 84;
    const trail = await loadTemplateAsset('trail');
    const tea = await loadTemplateAsset('tea');
    const kraft = await loadTemplateAsset('kraft');

    const hero = { tag: '本季', t: '去一趟近郊小旅', d: '春末或初秋，带本小书' };
    const items = [
      { tag: '读', t: '读完一本新书' },
      { tag: '厨', t: '学会一道家常菜' },
      { tag: '整', t: '整理好自己的桌面' },
      { tag: '信', t: '给朋友写一封信' },
      { tag: '茶', t: '坐下来喝杯安静的茶' },
      { tag: '影', t: '重看一部喜欢的电影' },
      { tag: '步', t: '傍晚散步绕一圈公园' },
      { tag: '花', t: '给房间换一束当季花' },
    ];

    const kicker = makeRoleText(frameId, 'meta', '愿望墙  ·  慢慢做', colX, paperY + 44, XHS_SIG_RAMP, {
      name: '副标',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '慢慢想做的事', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 46,
        bold: true,
      }),
      22,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
        page: {
          kind: 'spiral',
          x: paperX,
          y: paperY,
          width: paperW,
          height: paperH,
          ring: '#2A3A4A',
          paper: PAPER,
          material: kraftFace(kraft, 0.44),
        },
      }),
      makeTapeStrip(frameId, {
        x: colX + 280,
        y: paperY + 36,
        width: 110,
        height: 28,
        fill: tape,
        deg: 8,
      }),
      kicker,
      title,
      makeLine(frameId, colX, textBottom(title) + 12, 72, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
    ];

    const heroY = textBottom(title) + 36;
    const heroH = 188;
    const heroW = paperW - 140;
    const photoW = 148;
    const textW = heroW - photoW - 28;
    nodes.push(
      makeShape(frameId, 'roundRect', {
        x: colX,
        y: heroY,
        width: heroW,
        height: heroH,
        fill: 'rgba(139,90,60,0.1)',
        stroke: 'rgba(139,90,60,0.22)',
        strokeWidth: 1.5,
        cornerRadius: 16,
        name: '主愿底',
        locked: true,
      }),
      makeRoleText(frameId, 'meta', hero.tag, colX + 32, heroY + 44, XHS_SIG_RAMP, {
        name: '主愿标',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 16,
        bold: true,
      }),
      makeRoleText(frameId, 'display', hero.t, colX + 32, heroY + 96, XHS_SIG_RAMP, {
        name: '主愿题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 34,
        bold: true,
      }),
      makeRoleText(frameId, 'caption', hero.d, colX + 32, heroY + 140, XHS_SIG_RAMP, {
        name: '主愿说',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 22,
      }),
      ...makePolaroid(frameId, assets, trail, {
        x: colX + textW + 8,
        y: heroY + 16,
        width: photoW,
        height: heroH - 28,
        pad: 10,
        footer: 22,
        deg: 3,
        slotName: '小旅片',
        frameName: '小旅框',
      }),
      makeTapeStrip(frameId, {
        x: colX + textW + 36,
        y: heroY + 8,
        width: 72,
        height: 22,
        fill: 'rgba(139,90,60,0.5)',
        deg: -8,
      }),
    );

    const boardTop = heroY + heroH + 28;
    // Reserve a scrapbook dock under the wish wall for the tea polaroid.
    const dockH = 168;
    const footerY = paperY + paperH - 48;
    const boardBottom = footerY - dockH;
    const boardH = boardBottom - boardTop - 12;
    const cols = 2;
    const rows = 4;
    const gapX = 18;
    const gapY = 14;
    const chipW = (paperW - 140 - gapX) / cols;
    const chipH = (boardH - gapY * (rows - 1)) / rows;
    items.forEach((item, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const x = colX + c * (chipW + gapX);
      const y = boardTop + r * (chipH + gapY);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y,
          width: chipW,
          height: chipH,
          fill: chip,
          stroke: 'rgba(139,90,60,0.16)',
          strokeWidth: 1,
          cornerRadius: 12,
          name: `愿卡${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', item.tag, x + 22, y + chipH * 0.36, XHS_SIG_RAMP, {
          name: `类${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 16,
          bold: true,
        }),
        makeRoleText(frameId, 'body', item.t, x + 58, y + chipH * 0.36, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 24,
        }),
      );
    });

    nodes.push(
      makeRoleText(
        frameId,
        'caption',
        '勾掉一项就够开心  ·  不赶进度',
        colX,
        boardBottom + 36,
        XHS_SIG_RAMP,
        {
          name: '页脚',
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 18,
        },
      ),
      ...makePolaroid(frameId, assets, tea, {
        x: W - 248,
        y: boardBottom + 4,
        width: 148,
        height: dockH - 12,
        pad: 10,
        footer: 24,
        deg: -5,
        slotName: '茶点片',
        frameName: '茶点框',
      }),
      makeTapeStrip(frameId, {
        x: W - 216,
        y: boardBottom - 4,
        width: 76,
        height: 22,
        fill: tape,
        deg: 10,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 3 — emergency: hook kept; two blocks fill the page */
const sigJournalEmergency: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-emergency',
    '应急干货 · 手账',
    '米白纸壳 + 应急钩子 + 立刻做 / 常备物',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#F4EFE6';
    const accent = '#C45C3A';
    const { doc, frameId } = emptyDoc('应急干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pad = 40;
    const colX = pad + 40;
    const kraft = await loadTemplateAsset('kraft');

    const kicker = makeRoleText(frameId, 'meta', '速存 · 应急备忘', colX, pad + 52, XHS_SIG_RAMP, {
      name: '属性',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
      bold: true,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '突然生病\n该怎么办', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 52,
        bold: true,
        lineHeight: 1.14,
      }),
      24,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '给身边人的短清单，先稳住再判断', colX, 0, XHS_SIG_RAMP, {
        name: '副标',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      28,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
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
          material: kraftFace(kraft, 0.38),
        },
      }),
      kicker,
      title,
      sub,
    ];

    const section1Y = textBottom(sub) + 36;
    const packY = H - pad - 420;
    nodes.push(
      makeRoleText(frameId, 'meta', '立刻做', colX, section1Y, XHS_SIG_RAMP, {
        name: '分组1',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
        bold: true,
      }),
      makeVeil(frameId, {
        x: colX,
        y: section1Y + 32,
        width: 3,
        height: packY - section1Y - 64,
        fill: accent,
        name: '左轨',
      }),
    );

    const tips = [
      '先量体温，记下开始时间与症状',
      '备好常备药与电解质水，少量多次喝',
      '联系可帮忙的亲友，说明住址与门锁',
      '必要时及时就医，不要硬撑到深夜',
    ];
    const tipStep = (packY - section1Y - 80) / tips.length;
    tips.forEach((t, i) => {
      const yy = section1Y + 48 + i * tipStep;
      nodes.push(
        makeRoleText(frameId, 'meta', String(i + 1).padStart(2, '0'), colX + 24, yy, XHS_SIG_RAMP, {
          name: `序号${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 20,
          bold: true,
        }),
        makeRoleText(frameId, 'body', t, colX + 90, yy, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_SANS,
          fontSize: 28,
        }),
      );
    });

    nodes.push(
      makeLine(frameId, colX, packY, W - pad * 2 - 80, 0, {
        stroke: 'rgba(28,25,22,0.1)',
        strokeWidth: 1,
        name: '分隔',
        locked: true,
      }),
      makeRoleText(frameId, 'meta', '包里常备', colX, packY + 36, XHS_SIG_RAMP, {
        name: '分组2',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 18,
        bold: true,
      }),
    );

    const pack = [
      { t: '退烧药', d: '按说明书剂量' },
      { t: '体温计', d: '电子或水银均可' },
      { t: '口罩', d: '外出就医备用' },
      { t: '紧急联系人', d: '写在手机壳里' },
      { t: '电解质水', d: '小口慢慢补水' },
      { t: '就医卡包', d: '医保卡与现金' },
    ];
    const cardW = (W - pad * 2 - 96 - 24) / 2;
    const cardH = 112;
    pack.forEach((p, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = colX + col * (cardW + 24);
      const y = packY + 76 + row * (cardH + 16);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y,
          width: cardW,
          height: cardH,
          fill: 'rgba(196,92,58,0.08)',
          cornerRadius: 12,
          name: `常备底${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'display', p.t, x + 28, y + 36, XHS_SIG_RAMP, {
          name: `常备${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 28,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', p.d, x + 28, y + 76, XHS_SIG_RAMP, {
          name: `常备注${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 20,
        }),
      );
    });

    return finish(doc, frame, nodes);
  },
};

/* 4 — time: day timeline filling the ivory card */
const sigJournalTime: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-time',
    '时间管理 · 日程页',
    '象牙色纸片 + 大字钩子 + 一日时间轴',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#EDE6D8';
    const accent = '#3D5A4A';
    const { doc, frameId } = emptyDoc('时间管理', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const cardX = 48;
    const cardY = 48;
    const cardW = W - 96;
    const cardH = H - 96;
    const colX = cardX + 44;
    const kraft = await loadTemplateAsset('kraft');

    const kicker = makeRoleText(frameId, 'meta', '专注  ·  今天怎么排', colX, cardY + 44, XHS_SIG_RAMP, {
      name: '标签',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '别把时间\n浪费在忙乱上', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 50,
        bold: true,
        lineHeight: 1.16,
      }),
      22,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'fang', '一份可跟做的一日时间轴', colX, 0, XHS_SIG_RAMP, {
        name: '副标',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      26,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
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
          material: kraftFace(kraft, 0.4),
        },
      }),
      kicker,
      title,
      sub,
      makeLine(frameId, colX, textBottom(sub) + 22, cardW - 88, 0, {
        stroke: 'rgba(28,25,22,0.1)',
        strokeWidth: 1,
        name: '分隔',
        locked: true,
      }),
    ];

    const slots = [
      { t: '09:00', title: '唯一重点', body: '写下今天只做这一件的事' },
      { t: '11:30', title: '琐事收口', body: '邮件、回消息、跑腿集中处理' },
      { t: '14:00', title: '深工作', body: '手机放远，计时 90 分钟' },
      { t: '17:30', title: '动一下身', body: '散步或拉伸，换口气' },
      { t: '21:00', title: '三行复盘', body: '做成了什么 · 卡在哪 · 明天一步' },
      { t: '22:00', title: '关机睡觉', body: '把明天第一件事写在便签上' },
    ];
    const listTop = textBottom(sub) + 48;
    const bottomY = cardY + cardH - 48;
    const step = (bottomY - listTop) / slots.length;
    const railX = colX + 16;
    nodes.push(
      makeVeil(frameId, {
        x: railX,
        y: listTop + 8,
        width: 3,
        height: step * (slots.length - 1) + 8,
        fill: 'rgba(61,90,74,0.28)',
        name: '时间轴',
      }),
    );
    slots.forEach((slot, i) => {
      const yy = listTop + i * step;
      nodes.push(
        makeShape(frameId, 'ellipse', {
          x: railX - 7,
          y: yy + 8,
          width: 17,
          height: 17,
          fill: accent,
          name: `节点${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', slot.t, colX + 44, yy + 16, XHS_SIG_RAMP, {
          name: `时刻${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 20,
          bold: true,
        }),
        makeRoleText(frameId, 'display', slot.title, colX + 170, yy + 12, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 30,
          bold: true,
        }),
        makeRoleText(frameId, 'body', slot.body, colX + 170, yy + 56, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 22,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 5 — paper-shell café tips filling the page */
const sigJournalWindow: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-window',
    '纸壳要点 · 周末',
    '薄纸壳 + 探店避坑，一页四个重点',
    '知识',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#D9E4DE';
    const accent = '#3A6B5A';
    const { doc, frameId } = emptyDoc('周末探店', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const wx = 40;
    const wy = 40;
    const ww = W - 80;
    const wh = H - 80;
    const colX = wx + 36;
    const kraft = await loadTemplateAsset('kraft');

    const tips = [
      { t: '先看翻台节奏', d: '周末中午人多就错峰到，别卡在门口干等。' },
      { t: '点单留半份弹性', d: '主食 + 一份可分享，吃完再加更稳。' },
      { t: '座位看光线与声', d: '靠窗好拍照，靠里更适合聊天长谈。' },
      { t: '离开前记一笔', d: '口味、价位、下次还来吗——三条就够。' },
    ];

    const kicker = makeRoleText(frameId, 'meta', '周末  ·  探店笔记', colX, wy + 40, XHS_SIG_RAMP, {
      name: '副标',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
      bold: true,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '咖啡馆避坑四条', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 46,
        bold: true,
      }),
      22,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '下次出门前可以再翻一遍', colX, 0, XHS_SIG_RAMP, {
        name: '提示',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 22,
      }),
      24,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
        page: {
          kind: 'plain',
          x: wx,
          y: wy,
          width: ww,
          height: wh,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.12)',
          strokeWidth: 1.5,
          radius: 14,
          material: kraftFace(kraft, 0.38),
        },
      }),
      makeVeil(frameId, {
        x: colX,
        y: wy + 28,
        width: 48,
        height: 4,
        fill: accent,
        name: '眉线',
      }),
      kicker,
      title,
      sub,
    ];

    const listTop = textBottom(sub) + 28;
    const bottom = wy + wh - 36;
    const blockH = (bottom - listTop - 18 * (tips.length - 1)) / tips.length;
    tips.forEach((item, i) => {
      const yy = listTop + i * (blockH + 18);
      const lead = i === 0;
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x: colX,
          y: yy,
          width: ww - 72,
          height: blockH,
          fill: lead ? 'rgba(58,107,90,0.1)' : 'rgba(28,25,22,0.035)',
          cornerRadius: 12,
          name: `块${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', String(i + 1).padStart(2, '0'), colX + 28, yy + blockH * 0.38, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          color: lead ? accent : MUTE,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'body', item.t, colX + 100, yy + blockH * 0.34, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 32,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', item.d, colX + 100, yy + blockH * 0.62, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 22,
          lineHeight: 1.4,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 6 — sticky stack: three horizontal desk notes (not tall sparse columns) */
const sigJournalSticky: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-sticky',
    '便签三栏 · 出门记',
    '三张横向便签叠放 + 出门前后备忘',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E6EAF0';
    const colors = ['#F3E6C8', '#E8D5D8', '#D5E4D8'];
    const titles = ['出门前', '路上记', '回家写'];
    const stamps = ['08:40', '14:20', '21:05'];
    const lines = [
      ['带折叠伞 · 充电宝满电', '钥匙放固定口袋 · 地铁卡别落家'],
      ['那家面馆排队 20 分', '公园新开了花店 · 阳光很好'],
      ['照片存相册 · 写三行感觉', '明天早餐买菜 · 早点睡觉'],
    ];
    const { doc, frameId } = emptyDoc('便签 Tips', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const kraft = await loadTemplateAsset('kraft');

    const title = makeRoleText(frameId, 'display', '今天的三张便签', W / 2, 84, XHS_SIG_RAMP, {
      name: '标题',
      align: 'center',
      color: INK,
      fontFamily: FONT_HEI,
      fontSize: 44,
      bold: true,
    });
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'meta', '出门前  ·  路上记  ·  回家写', W / 2, 0, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: MUTE,
        fontFamily: FONT_META,
        fontSize: 18,
      }),
      24,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: kraftFace(kraft, 0.4),
      }),
      title,
      sub,
    ];

    const stackTop = textBottom(sub) + 28;
    const stackBottom = H - 36;
    const gap = 20;
    const noteH = (stackBottom - stackTop - gap * 2) / 3;
    const noteW = W - 80;
    const extras = ['别忘了带耳机', '顺路拍一张天空', '给自己泡杯热的'];
    titles.forEach((noteTitle, i) => {
      const x = 40 + (i === 1 ? 6 : i === 2 ? -4 : 0);
      const y = stackTop + i * (noteH + gap);
      const deg = i === 0 ? -1.2 : i === 1 ? 1.0 : -0.6;
      const card = makeOffsetShadowCard(frameId, {
        x,
        y,
        width: noteW,
        height: noteH,
        fill: colors[i],
        shadow: 'rgba(28,25,22,0.1)',
        offset: 8,
        stroke: 'rgba(28,25,22,0.12)',
        strokeWidth: 1.5,
        radius: 12,
      });
      card.forEach((n) => {
        if ('transform' in n) {
          n.transform = { ...n.transform, rotation: deg };
        }
      });
      nodes.push(
        ...card,
        makeRoleText(frameId, 'display', noteTitle, x + 44, y + 56, XHS_SIG_RAMP, {
          name: `标题${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 34,
          bold: true,
        }),
        makeRoleText(frameId, 'meta', stamps[i]!, x + noteW - 48, y + 56, XHS_SIG_RAMP, {
          name: `时间戳${i + 1}`,
          align: 'right',
          color: MUTE,
          fontFamily: FONT_META,
          fontSize: 18,
        }),
        makeLine(frameId, x + 44, y + 96, noteW - 88, 0, {
          stroke: 'rgba(28,25,22,0.14)',
          strokeWidth: 1,
          name: `线${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'body', lines[i]![0]!, x + 44, y + 148, XHS_SIG_RAMP, {
          name: `条目${i + 1}_1`,
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 28,
        }),
        makeRoleText(frameId, 'body', lines[i]![1]!, x + 44, y + 210, XHS_SIG_RAMP, {
          name: `条目${i + 1}_2`,
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 28,
        }),
        makeRoleText(frameId, 'caption', extras[i]!, x + 44, y + noteH - 48, XHS_SIG_RAMP, {
          name: `条目${i + 1}_3`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 20,
        }),
      );
    });
    return finish(doc, frame, nodes);
  },
};

/* 7 — torn diary: dated entries + torn band quote as content */
const sigJournalTorn: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-torn',
    '撕边笔记 · 日记',
    '纸壳 + 撕边带 + 书脊相框 + 三感',
    '手账',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#E8E0D4';
    const accent = '#8A6B5A';
    const band = '#D9C8B8';
    const { doc, frameId } = emptyDoc('撕边笔记', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pageX = 56;
    const pageY = 64;
    const pageW = W - 112;
    const pageH = H - 128;
    const colX = W / 2;
    const books = await loadTemplateAsset('books');
    const kraft = await loadTemplateAsset('kraft');

    const date = makeRoleText(frameId, 'meta', '3 月 12 日  ·  周三', colX, pageY + 48, XHS_SIG_RAMP, {
      name: '日期',
      align: 'center',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
    });
    const title = placeTextBelow(
      date,
      makeRoleText(frameId, 'display', '今天想记住', colX, 0, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 46,
        bold: true,
      }),
      22,
    );

    const entries = [
      '09:20  阳光刚好照到桌面，泡了杯淡茶。',
      '12:40  把待办划掉两项，心情轻了一点。',
      '16:15  下楼走了一圈，风里有点花香。',
    ];

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
        page: {
          kind: 'plain',
          x: pageX,
          y: pageY,
          width: pageW,
          height: pageH,
          fill: PAPER,
          stroke: 'rgba(28,25,22,0.1)',
          strokeWidth: 1.5,
          radius: 4,
          material: kraftFace(kraft, 0.42),
        },
      }),
      makeTapeStrip(frameId, {
        x: W / 2 - 90,
        y: pageY - 18,
        width: 180,
        height: 36,
        fill: 'rgba(138,107,90,0.45)',
        deg: -4,
      }),
      ...makePolaroid(frameId, assets, books, {
        x: pageX + 36,
        y: pageY + 28,
        width: 132,
        height: 158,
        pad: 9,
        footer: 22,
        deg: -8,
        slotName: '书脊片',
        frameName: '书脊框',
      }),
      makeTapeStrip(frameId, {
        x: pageX + 58,
        y: pageY + 20,
        width: 72,
        height: 22,
        fill: 'rgba(138,107,90,0.5)',
        deg: -14,
      }),
      date,
      title,
    ];

    let prev = title;
    for (let i = 0; i < entries.length; i++) {
      const line = placeTextBelow(
        prev,
        makeRoleText(frameId, 'body', entries[i]!, colX, 0, XHS_SIG_RAMP, {
          name: `记${i + 1}`,
          align: 'center',
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 26,
        }),
        i === 0 ? 40 : 36,
      );
      nodes.push(line);
      prev = line;
    }

    const bandY = textBottom(prev) + 24;
    const quote = makeRoleText(frameId, 'script', '慢一点也没关系', colX, bandY + 68, XHS_SIG_RAMP, {
      name: '撕边句',
      align: 'center',
      color: INK,
      fontFamily: FONT_HAND,
      fontSize: 40,
    });
    nodes.push(
      ...makeTornBand(frameId, {
        x: pageX + 28,
        y: bandY,
        width: pageW - 56,
        height: 136,
        fill: band,
      }),
      quote,
    );

    const evening = placeTextBelow(
      quote,
      makeRoleText(
        frameId,
        'body',
        '21:10  把情绪写下来，把清单划掉，\n然后去睡一个好觉。',
        colX,
        0,
        XHS_SIG_RAMP,
        {
          name: '晚记',
          align: 'center',
          color: MUTE,
          fontFamily: FONT_KAI,
          fontSize: 26,
          lineHeight: 1.5,
        },
      ),
      44,
    );
    const close = placeTextBelow(
      evening,
      makeRoleText(frameId, 'caption', '明天只留一件重要的事就够了。', colX, 0, XHS_SIG_RAMP, {
        name: '收束',
        align: 'center',
        color: accent,
        fontFamily: FONT_SANS,
        fontSize: 22,
      }),
      24,
    );
    const tomorrow = placeTextBelow(
      close,
      makeRoleText(frameId, 'body', '明日便签  ·  把唯一重点写在桌上', colX, 0, XHS_SIG_RAMP, {
        name: '明便签',
        align: 'center',
        color: accent,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      32,
    );
    nodes.push(evening, close, tomorrow);

    const senses = [
      { k: '见', v: '窗边的光', d: '偏暖' },
      { k: '听', v: '楼下风声', d: '很轻' },
      { k: '感', v: '肩膀松了', d: '放松' },
    ];
    const pageBottom = pageY + pageH;
    const senseTop = textBottom(tomorrow) + 28;
    const moodH = 108;
    const moodY = pageBottom - 28 - moodH;
    const senseH = Math.max(140, moodY - senseTop - 20);
    const senseW = (pageW - 128 - 24) / 3;
    senses.forEach((s, i) => {
      const x = pageX + 64 + i * (senseW + 12);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y: senseTop,
          width: senseW,
          height: senseH,
          fill: 'rgba(138,107,90,0.08)',
          stroke: 'rgba(138,107,90,0.18)',
          strokeWidth: 1,
          cornerRadius: 12,
          name: `感底${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', s.k, x + senseW / 2, senseTop + senseH * 0.26, XHS_SIG_RAMP, {
          name: `感标${i + 1}`,
          align: 'center',
          color: accent,
          fontFamily: FONT_META,
          fontSize: 18,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.v, x + senseW / 2, senseTop + senseH * 0.5, XHS_SIG_RAMP, {
          name: `感值${i + 1}`,
          align: 'center',
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 26,
        }),
        makeRoleText(frameId, 'caption', s.d, x + senseW / 2, senseTop + senseH * 0.74, XHS_SIG_RAMP, {
          name: `感注${i + 1}`,
          align: 'center',
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 18,
        }),
      );
    });

    nodes.push(
      makeShape(frameId, 'roundRect', {
        x: pageX + 64,
        y: moodY,
        width: pageW - 128,
        height: moodH,
        fill: 'rgba(138,107,90,0.1)',
        cornerRadius: 12,
        name: '情绪底',
        locked: true,
      }),
      makeRoleText(frameId, 'meta', '今日情绪', colX, moodY + 32, XHS_SIG_RAMP, {
        name: '情绪标',
        align: 'center',
        color: accent,
        fontFamily: FONT_META,
        fontSize: 16,
      }),
      makeRoleText(frameId, 'body', '轻  ·  稳  ·  想早睡', colX, moodY + 72, XHS_SIG_RAMP, {
        name: '情绪值',
        align: 'center',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 28,
        bold: true,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 8 — steps: circle rhythm + cooking three-step + 备料 strip */
const sigJournalSteps: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-steps',
    '三步法 · 家常菜',
    '步骤卡 + 备料条 + 番茄静物角',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#EFE8E0';
    const accent = '#A86B4A';
    const { doc, frameId } = emptyDoc('三步法干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const tomato = await loadTemplateAsset('tomato');
    const kraft = await loadTemplateAsset('kraft');
    const steps = [
      { n: '01', t: '焯一下牛肉', d: '热水下去，撇掉浮沫，肉更干净不腥。' },
      { n: '02', t: '番茄炒出沙', d: '多炒一会儿出红油，汤底才有味道。' },
      { n: '03', t: '小火慢炖', d: '盖上盖子四十分钟，出锅前加点糖提鲜。' },
    ];
    const pantry = [
      { t: '牛腩', d: '500g' },
      { t: '番茄', d: '3 个' },
      { t: '葱姜', d: '少许' },
      { t: '料酒', d: '2 勺' },
    ];

    const kicker = makeRoleText(frameId, 'meta', '家常  ·  三步就够', W / 2, 96, XHS_SIG_RAMP, {
      name: '标签',
      align: 'center',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
    });
    const title = placeTextBelow(
      kicker,
      makeRoleText(frameId, 'display', '番茄炖牛腩', W / 2, 0, XHS_SIG_RAMP, {
        name: '标题',
        align: 'center',
        color: INK,
        fontFamily: FONT_HEI,
        fontSize: 50,
        bold: true,
      }),
      22,
    );
    const sub = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '一个人也能做完的晚饭', W / 2, 0, XHS_SIG_RAMP, {
        name: '副标',
        align: 'center',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      22,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        fieldMaterial: { grain: 0.1 },
        page: {
          kind: 'offsetCard',
          x: 48,
          y: 48,
          width: W - 96,
          height: H - 96,
          fill: PAPER,
          shadow: 'rgba(168,107,74,0.22)',
          offset: 10,
          stroke: 'rgba(28,25,22,0.1)',
          strokeWidth: 1.5,
          radius: 16,
          material: kraftFace(kraft, 0.4),
        },
      }),
      kicker,
      title,
      makeLine(frameId, W / 2 - 48, textBottom(title) + 12, 96, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
      sub,
    ];

    const listTop = textBottom(sub) + 36;
    const stepGap = 118;
    steps.forEach((s, i) => {
      const yy = listTop + i * stepGap;
      nodes.push(
        makeShape(frameId, 'ellipse', {
          x: 120,
          y: yy,
          width: 76,
          height: 76,
          fill: accent,
          name: `序号${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', s.n, 158, yy + 38, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          align: 'center',
          color: PAPER,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'display', s.t, 228, yy + 10, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 34,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.d, 228, yy + 68, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 24,
          lineHeight: 1.4,
        }),
      );
      if (i < steps.length - 1) {
        nodes.push(
          makeLine(frameId, 156, yy + 90, 0, stepGap - 104, {
            stroke: 'rgba(168,107,74,0.28)',
            strokeWidth: 2,
            name: `连线${i + 1}`,
            locked: true,
          }),
        );
      }
    });

    const tips = [
      { t: '火候', d: '焯水后换清水再炖，汤更清。' },
      { t: '收汁', d: '最后十分钟开盖，汤更浓。' },
    ];
    const footerY = H - 88;
    const pantryY = listTop + steps.length * stepGap + 16;
    const available = footerY - 40 - pantryY;
    const pantryH = Math.round(available * 0.38);
    const tipH = Math.round(available * 0.34);
    const metaH = available - pantryH - tipH - 32;
    const tipY = pantryY + pantryH + 16;
    const metaY = tipY + tipH + 16;
    const pantryLabel = makeRoleText(frameId, 'meta', '今日备料', 120, pantryY + 36, XHS_SIG_RAMP, {
      name: '备料标',
      color: accent,
      fontFamily: FONT_META,
      fontSize: 18,
      bold: true,
    });
    nodes.push(
      makeShape(frameId, 'roundRect', {
        x: 100,
        y: pantryY,
        width: W - 200,
        height: pantryH,
        fill: 'rgba(168,107,74,0.08)',
        stroke: 'rgba(168,107,74,0.16)',
        strokeWidth: 1,
        cornerRadius: 16,
        name: '备料底',
        locked: true,
      }),
      pantryLabel,
    );
    const chipW = (W - 280) / pantry.length;
    pantry.forEach((p, i) => {
      const x = 140 + i * chipW;
      nodes.push(
        makeRoleText(frameId, 'body', p.t, x + chipW / 2, pantryY + pantryH * 0.48, XHS_SIG_RAMP, {
          name: `料${i + 1}`,
          align: 'center',
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 26,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', p.d, x + chipW / 2, pantryY + pantryH * 0.72, XHS_SIG_RAMP, {
          name: `量${i + 1}`,
          align: 'center',
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 18,
        }),
      );
    });

    const tipW = (W - 220 - 16) / 2;
    tips.forEach((tip, i) => {
      const x = 100 + i * (tipW + 16);
      nodes.push(
        makeShape(frameId, 'roundRect', {
          x,
          y: tipY,
          width: tipW,
          height: tipH,
          fill: 'rgba(168,107,74,0.06)',
          stroke: 'rgba(168,107,74,0.14)',
          strokeWidth: 1,
          cornerRadius: 14,
          name: `贴士底${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', tip.t, x + 28, tipY + tipH * 0.32, XHS_SIG_RAMP, {
          name: `贴士标${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 16,
          bold: true,
        }),
        makeRoleText(frameId, 'caption', tip.d, x + 28, tipY + tipH * 0.62, XHS_SIG_RAMP, {
          name: `贴士${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 20,
        }),
      );
    });

    nodes.push(
      makeShape(frameId, 'roundRect', {
        x: 100,
        y: metaY,
        width: W - 200,
        height: metaH,
        fill: 'rgba(168,107,74,0.1)',
        cornerRadius: 12,
        name: '餐次底',
        locked: true,
      }),
      makeRoleText(
        frameId,
        'body',
        '约 2 人份  ·  准备 15 分  ·  炖 40 分',
        W / 2,
        metaY + metaH * 0.5,
        XHS_SIG_RAMP,
        {
          name: '餐次',
          align: 'center',
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 24,
          bold: true,
        },
      ),
      makeRoleText(frameId, 'caption', '出锅前尝一口盐，不够再补', W / 2, footerY, XHS_SIG_RAMP, {
        name: '页脚',
        align: 'center',
        color: MUTE,
        fontFamily: FONT_SANS,
        fontSize: 18,
      }),
      await placeSticker(frameId, assets, 'paperclip', W - 190, 88, {
        width: 48,
        deg: 18,
        locked: true,
        opacity: 0.85,
      }),
      ...makePolaroid(frameId, assets, tomato, {
        x: W - 228,
        y: 168,
        width: 140,
        height: 168,
        pad: 10,
        footer: 22,
        deg: 7,
        slotName: '番茄片',
        frameName: '番茄框',
      }),
      makeTapeStrip(frameId, {
        x: W - 198,
        y: 160,
        width: 72,
        height: 22,
        fill: 'rgba(168,107,74,0.55)',
        deg: -12,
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
