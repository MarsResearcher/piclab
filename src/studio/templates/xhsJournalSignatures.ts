/**
 * Journal / stationery signatures — paper shells with disciplined type.
 * Atmosphere lives on the canvas; stickers are sparse (≤2) and purposeful.
 * Recipes stay distinct: diary / timeline / sticky stack / paper tips /
 * spring list / spiral wishlist / emergency memo / three-step card.
 */

import type { FrameNode, SceneNode, StudioDocument } from '../model';
import { emptyDoc, makeFrame, makeLine, makeShape } from '../scenes/helpers';
import type { BuiltinBuildContext, BuiltinTemplate } from './types';
import { makeRoleText } from './templateType';
import { makeCheckBox, makeNumberBadge } from './xhsCraft';
import { makeVeil, placeTextBelow, textBottom } from './templateCraft';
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
  makeTapeStrip,
  makeTornBand,
} from './xhsComposition';
import {
  makeJournalShell,
  makeOffsetShadowCard,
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

/* 1 — spring: blush field + seasonal list that fills the page */
const sigJournalSpring: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-spring',
    '春日清单 · 手账',
    '浅粉纸场 + 四季小事 + 一枚植物角贴',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#F3E4E6';
    const accent = '#B86B78';
    const { doc, frameId } = emptyDoc('春日清单', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const pad = 48;
    const pageX = pad;
    const pageY = pad;
    const pageW = W - pad * 2;
    const pageH = H - pad * 2;
    const colX = pageX + 44;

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
        fontSize: 54,
        bold: true,
      }),
      24,
    );
    const tip = placeTextBelow(
      title,
      makeRoleText(frameId, 'caption', '四件小事，把季节放进日常', colX, 0, XHS_SIG_RAMP, {
        name: '提示',
        color: MUTE,
        fontFamily: FONT_KAI,
        fontSize: 24,
      }),
      32,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
        grid: 'rgba(255,255,255,0.28)',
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
        },
      }),
      kicker,
      title,
      makeLine(frameId, colX, textBottom(title) + 14, 88, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
      tip,
    ];

    const sections = [
      { t: '出门走动一下', d: '散步或拉伸十五分钟，让身体慢慢醒过来。' },
      { t: '把光放进房间', d: '拉开窗帘，换一盆当季小花，情绪也会变亮。' },
      { t: '一顿轻食', d: '用时令蔬菜做一顿简单早餐，味觉也是季节。' },
      { t: '记下今日天气', d: '风、温度、路上的气味——给以后的自己留一行。' },
    ];
    const listTop = textBottom(tip) + 40;
    const footerY = pageY + pageH - 120;
    const step = (footerY - listTop - 40) / sections.length;
    sections.forEach((s, i) => {
      const yy = listTop + i * step;
      nodes.push(
        ...makeNumberBadge(frameId, {
          x: colX,
          y: yy,
          size: 48,
          fill: accent,
          ink: PAPER,
          num: String(i + 1),
          ramp: XHS_SIG_RAMP,
        }),
        makeRoleText(frameId, 'display', s.t, colX + 72, yy + 8, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 34,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.d, colX + 72, yy + 64, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 24,
          lineHeight: 1.45,
        }),
      );
      if (i < sections.length - 1) {
        nodes.push(
          makeLine(frameId, colX + 72, yy + step - 28, pageW - 180, 0, {
            stroke: 'rgba(28,25,22,0.08)',
            strokeWidth: 1,
            name: `分隔${i + 1}`,
            locked: true,
          }),
        );
      }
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
      await placeSticker(frameId, assets, 'illust-plant', W - 200, H - 280, {
        width: 140,
        deg: -4,
        locked: true,
        opacity: 0.92,
      }),
    );
    return finish(doc, frame, nodes);
  },
};

/* 2 — wishlist spiral: denser checklist filling the coil page */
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
    const paperX = 56;
    const paperY = 56;
    const paperW = W - 112;
    const paperH = H - 112;
    const colX = paperX + 84;

    const items = [
      { tag: '读', t: '读完一本新书' },
      { tag: '厨', t: '学会一道家常菜' },
      { tag: '行', t: '去一趟近郊小旅' },
      { tag: '整', t: '整理好自己的桌面' },
      { tag: '信', t: '给朋友写一封信' },
      { tag: '茶', t: '坐下来喝杯安静的茶' },
      { tag: '影', t: '重看一部喜欢的电影' },
      { tag: '步', t: '傍晚散步绕一圈公园' },
      { tag: '花', t: '给房间换一束当季花' },
    ];

    const kicker = makeRoleText(frameId, 'meta', '愿望清单  ·  慢慢做', colX, paperY + 48, XHS_SIG_RAMP, {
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
        fontSize: 48,
        bold: true,
      }),
      24,
    );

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
      kicker,
      title,
      makeLine(frameId, colX, textBottom(title) + 12, 72, 0, {
        stroke: accent,
        strokeWidth: 2,
        name: '标题线',
        locked: true,
      }),
    ];

    const listTop = textBottom(title) + 40;
    const footerY = paperY + paperH - 64;
    const step = (footerY - listTop - 24) / items.length;
    items.forEach((item, i) => {
      const yy = listTop + i * step;
      nodes.push(
        makeCheckBox(frameId, {
          x: colX,
          y: yy,
          size: 28,
          stroke: accent,
        }),
        makeRoleText(frameId, 'meta', item.tag, colX + 48, yy + 14, XHS_SIG_RAMP, {
          name: `类${i + 1}`,
          color: accent,
          fontFamily: FONT_META,
          fontSize: 16,
          bold: true,
        }),
        makeRoleText(frameId, 'body', item.t, colX + 88, yy + 14, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_KAI,
          fontSize: 28,
        }),
        makeLine(frameId, colX, yy + step - 18, paperW - 150, 0, {
          stroke: 'rgba(139,90,60,0.2)',
          strokeWidth: 1,
          name: `行线${i}`,
          locked: true,
        }),
      );
    });

    nodes.push(
      makeRoleText(
        frameId,
        'caption',
        '勾掉一项就够开心  ·  不赶进度',
        colX,
        footerY + 8,
        XHS_SIG_RAMP,
        {
          name: '页脚',
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 18,
        },
      ),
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

    void assets;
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
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
      makeShape(frameId, 'roundRect', {
        x: wx,
        y: wy,
        width: ww,
        height: wh,
        fill: PAPER,
        stroke: 'rgba(28,25,22,0.12)',
        strokeWidth: 1.5,
        cornerRadius: 14,
        name: '纸壳',
        locked: true,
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
    void assets;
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
      makeVeil(frameId, { x: 0, y: 0, width: W, height: H, fill: field, name: '底场' }),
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
    void assets;
    return finish(doc, frame, nodes);
  },
};

/* 7 — torn diary: dated entries + torn band quote as content */
const sigJournalTorn: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-torn',
    '撕边笔记 · 日记',
    '纸壳 + 撕边带 + 多段随记',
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
    const pageY = 72;
    const pageW = W - 112;
    const pageH = H - 144;
    const colX = W / 2;

    const date = makeRoleText(frameId, 'meta', '3 月 12 日  ·  周三', colX, pageY + 56, XHS_SIG_RAMP, {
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
        fontSize: 48,
        bold: true,
      }),
      24,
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
        },
      }),
      makeTapeStrip(frameId, {
        x: W / 2 - 90,
        y: pageY - 20,
        width: 180,
        height: 36,
        fill: 'rgba(138,107,90,0.45)',
        deg: -4,
      }),
      date,
      title,
    ];

    let prev = title;
    const entryGap = 44;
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
        i === 0 ? 48 : entryGap,
      );
      nodes.push(line);
      prev = line;
    }

    const bandY = textBottom(prev) + 40;
    const quote = makeRoleText(frameId, 'script', '慢一点也没关系', colX, bandY + 72, XHS_SIG_RAMP, {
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
        height: 144,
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
          lineHeight: 1.55,
        },
      ),
      56,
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
      32,
    );
    nodes.push(evening, close);

    const moodY = pageY + pageH - 148;
    nodes.push(
      makeLine(frameId, W / 2 - 40, textBottom(close) + 28, 80, 0, {
        stroke: 'rgba(138,107,90,0.35)',
        strokeWidth: 1,
        name: '尾线',
        locked: true,
      }),
      makeShape(frameId, 'roundRect', {
        x: pageX + 64,
        y: moodY,
        width: pageW - 128,
        height: 108,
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

/* 8 — steps: circle rhythm + publishable cooking three-step */
const sigJournalSteps: BuiltinTemplate = {
  ...journalMeta(
    'sig-journal-steps',
    '三步法 · 家常菜',
    '步骤卡 + 编号节奏（少贴纸）',
    '生活',
  ),
  build: async ({ assets }: BuiltinBuildContext) => {
    const W = XHS_SIG_W;
    const H = XHS_SIG_H;
    const field = '#EFE8E0';
    const accent = '#A86B4A';
    const { doc, frameId } = emptyDoc('三步法干货', 'xhsNote');
    const frame = makeFrame(frameId, W, H, '笔记', field);
    const steps = [
      { n: '01', t: '焯一下牛肉', d: '热水下去，撇掉浮沫，肉更干净不腥。' },
      { n: '02', t: '番茄炒出沙', d: '多炒一会儿出红油，汤底才有味道。' },
      { n: '03', t: '小火慢炖', d: '盖上盖子四十分钟，出锅前加点糖提鲜。' },
    ];

    const kicker = makeRoleText(frameId, 'meta', '家常  ·  三步就够', W / 2, 108, XHS_SIG_RAMP, {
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
        fontSize: 52,
        bold: true,
      }),
      24,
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
      24,
    );

    const nodes: SceneNode[] = [
      makeJournalShell(frameId, assets, {
        width: W,
        height: H,
        field,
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

    const listTop = textBottom(sub) + 48;
    const footerY = H - 120;
    const step = (footerY - listTop - 40) / steps.length;
    steps.forEach((s, i) => {
      const yy = listTop + i * step;
      nodes.push(
        makeShape(frameId, 'ellipse', {
          x: 120,
          y: yy,
          width: 80,
          height: 80,
          fill: accent,
          name: `序号${i + 1}`,
          locked: true,
        }),
        makeRoleText(frameId, 'meta', s.n, 160, yy + 40, XHS_SIG_RAMP, {
          name: `属性${i + 1}`,
          align: 'center',
          color: PAPER,
          fontFamily: FONT_META,
          fontSize: 22,
          bold: true,
        }),
        makeRoleText(frameId, 'display', s.t, 232, yy + 12, XHS_SIG_RAMP, {
          name: `条目${i + 1}`,
          color: INK,
          fontFamily: FONT_HEI,
          fontSize: 36,
          bold: true,
        }),
        makeRoleText(frameId, 'body', s.d, 232, yy + 78, XHS_SIG_RAMP, {
          name: `说明${i + 1}`,
          color: MUTE,
          fontFamily: FONT_SANS,
          fontSize: 26,
          lineHeight: 1.45,
        }),
      );
      if (i < steps.length - 1) {
        nodes.push(
          makeLine(frameId, 158, yy + 100, 0, step - 120, {
            stroke: 'rgba(168,107,74,0.28)',
            strokeWidth: 2,
            name: `连线${i + 1}`,
            locked: true,
          }),
        );
      }
    });

    nodes.push(
      makeRoleText(frameId, 'caption', '出锅前尝一口盐，不够再补', W / 2, footerY + 16, XHS_SIG_RAMP, {
        name: '页脚',
        align: 'center',
        color: MUTE,
        fontFamily: FONT_SANS,
        fontSize: 18,
      }),
      await placeSticker(frameId, assets, 'paperclip', W - 190, 96, {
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
