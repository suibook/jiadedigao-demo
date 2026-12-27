/* 家的底稿 — interactive web prototype. No external dependencies, data stays in localStorage. */
(function () {
  'use strict';
  var LS_KEY = 'jiadedigao_prototype_v1';
  var PROTO_VERSION = 4;
  var app = document.getElementById('app');

  var ICONS = {
    home: '<path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    pen: '<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11z"/><path d="M13.5 6.5l4 4"/><path d="M4 20l1-4.5"/>',
    receipt: '<path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/>',
    box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    tool: '<path d="M14.5 6.5a5 5 0 0 0-6.8 6.8L3 18l3 3 4.7-4.7a5 5 0 0 0 6.8-6.8l-2.8 2.8-2.7-2.7z"/>',
    shield: '<path d="M12 3l7 3v6c0 4.4-2.8 7.8-7 9-4.2-1.2-7-4.6-7-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    sparkle: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    camera: '<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.2"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
    unlock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 7.2-2.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    arrowLeft: '<path d="M15 5l-7 7 7 7"/>',
    arrowRight: '<path d="M9 5l7 7-7 7"/>',
    alert: '<path d="M12 3L2.8 19h18.4z"/><path d="M12 9v4M12 16.5v.1"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.7"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 6.2A10.5 10.5 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 4M6.4 7.3A17 17 0 0 0 2.5 12s3.5 6 9.5 6c1.3 0 2.4-.3 3.5-.7M10 10a2.8 2.8 0 0 0 4 4"/>',
    user: '<circle cx="12" cy="8" r="3.2"/><path d="M5 21c.5-4 3.2-6.5 7-6.5s6.5 2.5 7 6.5"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.3a3 3 0 0 1 0 5.4"/><path d="M17.5 14c2.1.8 3.5 2.8 3.5 6"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7z"/><path d="M10 20h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    droplet: '<path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    brush: '<path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-4.2 0l-1.8-1.8a3 3 0 0 1 0-4.2z"/><path d="M14 4l2-2 6 6-2 2M6 15l3 3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.2 8.5A7.5 7.5 0 0 1 19 9M4.9 15A7.5 7.5 0 0 0 17.8 15.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
    phone: '<path d="M6.5 3h3l1.5 5-2 1.5a14 14 0 0 0 5.5 5.5l1.5-2 5 1.5v3a2 2 0 0 1-2 2C10.6 19.5 4.5 13.4 4.5 5a2 2 0 0 1 2-2z"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    signal: '<path d="M4 20v-4M9 20v-8M14 20V7M19 20V4"/>',
    wifi: '<path d="M3.5 9.5a13 13 0 0 1 17 0M7 13a8 8 0 0 1 10 0M10.5 16.4a3 3 0 0 1 3 0"/><circle cx="12" cy="19" r=".8" fill="currentColor" stroke="none"/>',
    battery: '<rect x="2.5" y="7.5" width="17.5" height="9" rx="2"/><path d="M22 10.5v3"/><rect x="5" y="10" width="12" height="4" rx="1" fill="currentColor" stroke="none"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M8 19h8"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    dot: '<circle cx="12" cy="12" r="2"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="M21 15l-5-5L5 20"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    cad: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h2.5M8 12h5M8 15h2.5M15 9l2.5 3-2.5 3"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'
  };

  function icon(name, cls) { return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.dot) + '</svg>'; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function money(n) { var x = Number(n) || 0; return '¥' + x.toLocaleString('zh-CN'); }

  function seedState() {
    return {
      version: PROTO_VERSION,
      onboardingDone: false,
      careMode: false,
      drawingAcks: {
        plan: { id: 'ACK-01', by: '林溪（业主）', at: '2026.12.20 10:20', version: 'v2', note: '演示确认记录' },
        elec: { id: 'ACK-02', by: '林溪（业主）', at: '2026.12.20 10:20', version: 'v1', note: '演示确认记录' },
        water: { id: 'ACK-03', by: '林溪（业主）', at: '2026.12.20 10:20', version: 'v1', note: '演示确认记录' },
        render: { id: 'ACK-04', by: '林溪（业主）', at: '2026.12.20 10:20', version: 'v1', note: '演示确认记录' }
      },
      project: { name: '梧桐里小家', city: '杭州', area: 89, updatedAt: '2026.12.27', startMode: 'handover', baselineVersion: 1, baselineDirty: false, targetBudget: 160000 },
      stages: [
        { id: 'handover', num: 1, title: '验房收房', icon: 'home', state: 'done', summary: '从第一张照片开始，保留了最初的样子' },
        { id: 'requirements', num: 2, title: '梳理需求', icon: 'list', state: 'done', summary: '把家人的想法收成一份基线' },
        { id: 'design', num: 3, title: '设计', icon: 'pen', state: 'done', summary: '平面布置方案 v2 已确认' },
        { id: 'quote', num: 4, title: '报价', icon: 'receipt', state: 'doing', summary: '先看口径，再谈总价' },
        { id: 'contract', num: 5, title: '签合同', icon: 'file', state: 'done', summary: '合同已归档 · 付款节点已记录' },
        { id: 'materials', num: 6, title: '材料进场', icon: 'box', state: 'doing', summary: '已验收 4 / 7 项' },
        { id: 'construction', num: 7, title: '施工', icon: 'tool', state: 'doing', summary: '水电改造 · 等待确认' },
        { id: 'completion', num: 8, title: '竣工验收', icon: 'shield', state: 'todo', summary: '完成关键节点后开启' },
        { id: 'report', num: 9, title: '完工汇报', icon: 'sparkle', state: 'todo', summary: '把这段旅程整理成一份报告' },
        { id: 'warranty', num: 10, title: '入住维保', icon: 'heart', state: 'life', summary: '保修与责任，留在这里' }
      ],
      nodes: [
        { id: 'mep', title: '水电改造', icon: 'bolt', status: 'submitted', by: '工长', byAvatar: 'terracotta', submittedAt: '今天 10:26', evidence: ['mep', 'mepDetail'], checklist: [
          { title: '点位与确认图纸一致', note: '客厅、厨房、主卫共 14 个点位' },
          { title: '打压试验 0.8 MPa · 30 分钟无压降', note: '已上传打压记录照片' },
          { title: '线径、管材与报价清单一致', note: '电线 2.5 / 4 平方；水管 PPR' },
          { title: '隐蔽前全景与近景留档', note: '2 张现场照片已上传' }
        ], desc: '厨房、卫生间的水电点位已封槽前留档。' },
        { id: 'waterproof', title: '防水工程', icon: 'droplet', status: 'doing', by: '工长', byAvatar: 'terracotta', desc: '地面与墙面防水已完成，明天开始闭水试验。', photo: 'waterproof' },
        { id: 'tiling', title: '泥瓦工程', icon: 'grid', status: 'todo', desc: '等待水电与防水完成后开始。' },
        { id: 'carpentry', title: '木作与吊顶', icon: 'box', status: 'todo', desc: '等待泥瓦完成后开始。' },
        { id: 'painting', title: '油漆涂装', icon: 'brush', status: 'todo', desc: '等待木作完成后开始。' },
        { id: 'install', title: '安装与收尾', icon: 'tool', status: 'todo', desc: '最后一个施工节点。' }
      ],
      requirements: [
        { id: 'req1', title: '主卧想要一张 1.8 米的床', desc: '要留出两侧各 70cm 的过道。', by: '家人', avatar: 'terracotta', status: 'pending', tag: '家具', priority: '最好有', room: '主卧', date: '今天 09:12' },
        { id: 'req2', title: '厨房预留洗碗机位', desc: '16 套嵌入式，靠近水槽。', by: '林溪', avatar: 'gold', status: 'accepted', tag: '设备', priority: '必须有', room: '厨房', date: '11月18日' },
        { id: 'req3', title: '客厅不要电视，用投影', desc: '幕布藏在吊顶里，留好电位。', by: '林溪', avatar: 'gold', status: 'accepted', tag: '设备', priority: '最好有', room: '客厅', date: '11月18日' },
        { id: 'req4', title: '卫生间做干湿分离', desc: '洗手台外移，早晨不用抢。', by: '家人', avatar: 'terracotta', status: 'accepted', tag: '功能', priority: '必须有', room: '卫生间', date: '11月20日' },
        { id: 'req5', title: '风格：胡桃木 + 奶油白', desc: '不要复杂吊顶，全屋暖色为主。', by: '林溪', avatar: 'gold', status: 'accepted', tag: '风格', priority: '风格锚点', room: '全屋', date: '11月21日' },
        { id: 'req6', title: '想改成开放式厨房', desc: '喜欢通透，又有点担心油烟。', by: '家人', avatar: 'terracotta', status: 'pending', tag: '功能', priority: '可放弃', room: '厨房', date: '今天 09:15' },
        { id: 'req7', title: '做饭油烟大，排烟要强', desc: '几乎每天开火，烟道条件要先确认。', by: '林溪', avatar: 'gold', status: 'accepted', tag: '功能', priority: '必须有', room: '厨房', date: '11月19日' }
      ],
      quotes: {
        reference: null,
        list: [
          { id: 'anzhu', name: '施工方 A', mark: 'A', total: 96800, date: '12月2日', note: '水电按实结算；垃圾清运未列。', cls: '' },
          { id: 'qinghe', name: '施工方 B', mark: 'B', total: 103200, date: '12月3日', note: '水电点位内包干；含垃圾清运。', cls: 'qinghe' }
        ],
        differences: [
          { id: 'd1', level: 'high', tag: '疑似漏项', title: '垃圾清运：施工方 A 未列', desc: '施工方 B 已列 ¥1,800。请确认施工方 A 报价是否包含垃圾清运及外运。', refs: ['施工方 A · 原文第 3 页', '施工方 B · 原文第 4 页'] },
          { id: 'd2', level: 'medium', tag: '口径不同', title: '防水高度：1.8m vs 到顶', desc: '施工方 A 按 1.8m 计，施工方 B 按到顶。需确认淋浴区实际做法和闭水验收标准。', refs: ['施工方 A · 原文第 2 页', '施工方 B · 原文第 3 页'] },
          { id: 'd3', level: 'medium', tag: '计价方式', title: '水电计费方式不同', desc: '施工方 A“按实结算”，施工方 B“点位内包干”。同口径总价还不能直接比较。', refs: ['施工方 A · 原文第 1 页', '施工方 B · 原文第 1 页'] },
          { id: 'd4', level: 'low', tag: '单价差异', title: '管理费相差 ¥300', desc: '施工方 A ¥4,800，施工方 B ¥5,100；差异不大，可顺便确认服务内容。', refs: ['施工方 A · 原文第 4 页', '施工方 B · 原文第 4 页'] }
        ]
      },
      report: { showCost: false, showPeople: false, published: false, link: 'https://fangzi.example/r/8Kx3pQ' },
      warranties: [],
      records: [
        { id: 'r1', type: 'photo', title: '水电改造 · 隐蔽前影像', body: '厨房、卫生间的水电点位已封槽前留档。打压试验 0.8 MPa，30 分钟无压降。', photo: 'mep', by: '工长', byRole: '工长', byAvatar: 'terracotta', date: '今天 10:26', stage: 'construction', stageTitle: '施工', node: 'mep' },
        { id: 'r2', type: 'photo', title: '防水工程 · 涂刷完成', body: '地面和墙面防水已完成，等待闭水试验。', photo: 'waterproof', by: '工长', byRole: '工长', byAvatar: 'terracotta', date: '昨天 17:40', stage: 'construction', stageTitle: '施工', node: 'waterproof' },
        { id: 'r3', type: 'photo', title: '收房第一天的窗边', body: '今天收房了。站在客厅里，光比想象中好。', photo: 'window', by: '林溪', byRole: '主账号', byAvatar: 'gold', date: '11月10日', stage: 'handover', stageTitle: '收房', node: null },
        { id: 'r4', type: 'file', title: '施工方 A 报价单.pdf', body: 'PDF · 2.4 MB · 待核实 4 项', by: '林溪', byRole: '主账号', byAvatar: 'gold', date: '12月2日', stage: 'quote', stageTitle: '报价', node: null, fileMeta: 'PDF · 2.4 MB' },
        { id: 'r5', type: 'note', title: '需求基线 v1', body: '5 条已确认需求 · 3 个风格锚点', by: '林溪', byRole: '主账号', byAvatar: 'gold', date: '11月21日', stage: 'requirements', stageTitle: '需求', node: null },
        { id: 'r6', type: 'note', title: '家人：主卧的床想买 1.8 米', body: '要留出两侧各 70cm 的过道。等她有空一起量一下。', by: '家人', byRole: '共决家人', byAvatar: 'terracotta', date: '今天 09:12', stage: 'requirements', stageTitle: '需求', node: null }
      ]
    };
  }

  function baseUi() {
    return { startMode: 'handover', sheet: null, archiveFilter: 'all', collabTab: 'todo', inviteRole: 'worker', inviteGenerated: false, aiOpen: false, addReqOpen: false, rejectOpen: false, rejectTarget: null, firstPhoto: null, firstDoc: false, quickPhoto: null, flash: null, viewer: null, viewerZoom: 1, viewerPage: 0, workerLarge: false, celebrate: null, fileFilter: 'all', fileId: null };
  }
  var ui = baseUi();
  var state = loadState();
  var toastTimer = null;
  var lastPath = '';
  var inviteRoles = {
    co_owner: { label: '共决家人', short: '家人', glyph: 'users', desc: '一起做决定，但只看到你允许的模块。', sees: ['需求墙与验收节点', '你勾选查看的预算摘要'], hides: ['项目管理与成员授权', '你未授权的合同和费用'], valid: '到项目结束', rule: '可直接加入，无需再次确认', approve: false },
    designer: { label: '设计师', short: '设计', glyph: 'pen', desc: '只看到设计任务与你共享的需求基线。', sees: ['最新已共享需求基线', '量房资料与分配的设计任务', '自己的设计成果'], hides: ['其他设计师的方案', '报价对比与合同金额', '后续施工节点'], valid: '设计确认后 7 天', rule: '主号确认后加入', approve: true },
    contractor: { label: '工长', short: '工长', glyph: 'tool', desc: '负责施工范围，也能随时查看全部已确认的设计图纸。', sees: ['全部已确认设计图纸（高清、可放大）', '被分配的施工节点', '相关节点验收与整改进度'], hides: ['其他投标方和未确认的设计方案', '完整预算与合同全文', '其他工种的过程记录与验收'], valid: '节点通过后 7 天', rule: '主号确认后加入', approve: true },
    worker: { label: '工人', short: '工人', glyph: 'bolt', desc: '做自己负责的节点，也能看清全部已确认的设计图纸。', sees: ['全部已确认设计图纸（高清、可放大）', '仅「水电改造」节点的验收要点 4 项', '自己提交的记录与业主反馈'], hides: ['总预算与报价', '合同与付款记录', '家人聊天和联系方式', '其他工人的过程记录与验收'], valid: '验收通过后 7 天', rule: '主号确认后加入', approve: true },
    supplier: { label: '材料商', short: '材料', glyph: 'box', desc: '仅关联自己的材料与交付记录。', sees: ['与自己订单相关的材料记录', '该材料的交付与验收节点', '自己提交的价格与凭证'], hides: ['完整合同与其他供应商', '业主的总预算', '其他节点与家人信息'], valid: '材料验收后 7 天', rule: '主号确认后加入', approve: true }
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === PROTO_VERSION) return parsed;
      }
    } catch (e) {}
    return seedState();
  }
  function saveState() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

  function getRoute() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (raw.charAt(0) !== '/') raw = '/' + raw;
    var qsplit = raw.split('?');
    var path = qsplit[0] || '/welcome';
    return { path: path, parts: path.split('/').filter(Boolean), query: new URLSearchParams(qsplit[1] || '') };
  }
  function go(path, flash) { ui.flash = flash || null; if (('#' + path) === location.hash) { render(); } else { location.hash = path; } }

  function acceptedRequirements() { return state.requirements.filter(function (r) { return r.status === 'accepted'; }); }
  function pendingRequirements() { return state.requirements.filter(function (r) { return r.status === 'pending'; }); }
  function unresolvedDiffs() { return state.quotes.differences.filter(function (d) { return !d.resolved; }); }
  function pendingTasks() {
    var tasks = [];
    state.nodes.filter(function (n) { return n.status === 'submitted'; }).forEach(function (n) {
      tasks.push({ key: 'node:' + n.id, kind: 'node', icon: 'shield', label: '待你确认 · 验收', title: n.title + '，等你验收', desc: n.by + ' ' + (n.submittedAt || '刚刚') + ' 提交 · ' + (n.evidence ? n.evidence.length : 0) + ' 张现场照片', href: '#/node/' + n.id, photo: n.photo || (n.id === 'mep' ? 'mep' : null) });
    });
    var pending = pendingRequirements();
    if (pending.length) {
      tasks.push({ key: 'requirements', kind: 'req', icon: 'list', label: '家人协同 · 需求', title: pending.length + ' 条家人需求待确认', desc: '家人：' + pending[0].title + (pending.length > 1 ? ' 等' : ''), href: '#/requirements', photo: null });
    }
    var diffs = unresolvedDiffs();
    if (diffs.length) {
      tasks.push({ key: 'quotes', kind: 'quote', icon: 'receipt', label: '报价 · AI 辅助', title: '报价还有 ' + diffs.length + ' 处待核实', desc: '先对齐口径，再决定参考哪一份', href: '#/quotes', photo: null });
    }
    return tasks;
  }
  function stageById(id) { return state.stages.filter(function (s) { return s.id === id; })[0]; }
  function stageStatus(id) {
    if (id === 'construction') {
      var ns = state.nodes;
      if (ns.some(function (n) { return ['submitted', 'doing', 'rectify'].indexOf(n.status) >= 0; })) return 'doing';
      if (ns.every(function (n) { return n.status === 'accepted' || n.status === 'skipped'; })) return 'done';
      return 'todo';
    }
    if (id === 'quote') return (unresolvedDiffs().length === 0 && state.quotes.reference) ? 'done' : 'doing';
    if (id === 'report') return state.report.published ? 'done' : 'todo';
    if (id === 'warranty') return 'life';
    var s = stageById(id); return s ? s.state : 'todo';
  }
  function completedStageCount() { return state.stages.filter(function (s) { return s.id !== 'warranty' && stageStatus(s.id) === 'done'; }).length; }
  function stageSummary(id) {
    if (id === 'requirements') return '需求基线 v' + state.project.baselineVersion + ' · ' + acceptedRequirements().length + ' 条已确认';
    if (id === 'quote') { var u = unresolvedDiffs().length; return '2 份可对比 · ' + (u ? u + ' 处待核实' : '口径已核实'); }
    if (id === 'construction') {
      var submitted = state.nodes.filter(function (n) { return n.status === 'submitted'; })[0];
      var doing = state.nodes.filter(function (n) { return n.status === 'doing'; })[0];
      if (submitted) return submitted.title + '待你确认' + (doing ? ' · ' + doing.title + '进行中' : '');
      if (doing) return doing.title + '进行中';
      if (state.nodes.every(function (n) { return n.status === 'accepted' || n.status === 'skipped'; })) return '所有节点已通过';
      return '每一道工序，都留下验收记录';
    }
    if (id === 'report') return state.report.published ? '已发布 · 只读 H5 可分享' : '把这段旅程整理成一份报告';
    if (id === 'warranty') return state.warranties.length ? state.warranties.length + ' 条责任记录 · 待竣工验收日起算' : '通过验收后，在这里记录责任与保修';
    var s = stageById(id); return s ? s.summary : '';
  }
  function stageStateLabel(id) { var st = stageStatus(id); return st === 'done' ? '完成' : st === 'doing' ? '进行中' : st === 'life' ? '长期' : '未开始'; }
  function stageHref(id) {
    if (id === 'handover') return '#/stage/handover';
    if (id === 'requirements') return '#/requirements';
    if (id === 'design') return '#/stage/design';
    if (id === 'quote') return '#/quotes';
    if (id === 'contract') return '#/stage/contract';
    if (id === 'materials') return '#/stage/materials';
    if (id === 'construction') return '#/stage/construction';
    if (id === 'completion') return '#/stage/completion';
    if (id === 'report') return '#/report';
    if (id === 'warranty') return '#/warranty';
    return '#/journey';
  }
  function nodeStatusLabel(status) { return ({submitted:'待你确认',doing:'进行中',todo:'待开始',accepted:'已通过',rectify:'待整改',skipped:'已跳过'})[status] || status; }
  function nodeStatusPill(status) { return '<span class="pill ' + ({submitted:'gold',doing:'gold',todo:'muted',accepted:'green',rectify:'coral',skipped:'muted'}[status] || 'muted') + '">' + nodeStatusLabel(status) + '</span>'; }

  function photoTag(key, alt, cls) { return '<img class="' + (cls || '') + '" src="' + window.SAMPLE_PHOTOS[key] + '" alt="' + esc(alt || '示意照片') + '">'; }
  function recordThumb(r) { if (r.type === 'photo' && r.photo) return photoTag(r.photo, r.title, 'record-thumb'); if (r.type === 'file') return '<div class="record-thumb icon">' + icon('file') + '</div>'; return '<div class="record-thumb icon teal">' + icon('pen') + '</div>'; }
  function recordCard(r) { return '<a class="record-card" href="#/record/' + esc(r.id) + '">' + recordThumb(r) + '<div class="record-body"><div class="record-title">' + esc(r.title) + '</div><div class="record-desc">' + esc(r.body) + '</div><div class="record-meta"><span class="record-stage">' + esc(r.stageTitle || '档案') + '</span><span>' + esc(r.by || '') + '</span><span class="record-date">' + esc(r.date || '') + '</span></div></div></a>'; }

  function statusBarHtml() {
    return '<div class="device-status"><span>9:41</span><span class="status-icons">' + icon('signal') + icon('wifi') + icon('battery') + '</span></div>';
  }

  function desktopAsideHtml() {
    var diffs = unresolvedDiffs().length;
    return [
      '<aside class="intro-panel">',
        '<div><div class="intro-brand"><span class="mark">家</span><span class="brand-word">家的底稿</span></div><div class="intro-kicker">HOME LEDGER · MILKY GLASS V0.7</div></div>',
        '<h1 class="intro-title">把每一步，<br><em>都记成家的底稿。</em></h1>',
        '<p class="intro-desc">这不是装修公司的 CRM。是一个由业主掌握、按节点授权的装修项目账本。先用网页把体验跑通，再带你去微信小程序。</p>',
        '<div class="intro-tags"><span class="intro-tag">业主主权</span><span class="intro-tag">按节点授权</span><span class="intro-tag">证据留档</span><span class="intro-tag">AI 有出处</span></div>',
        '<div class="quick-links">',
          '<a class="quick-link" href="#/node/mep"><span><b>看一次水电验收</b><small>待你确认 · 3 张现场照片</small></span><span class="ql-arrow">→</span></a>',
          '<a class="quick-link" href="#/quotes"><span><b>看一次报价对比</b><small>' + (diffs ? diffs + ' 处待核实 · 同口径' : '口径已核实') + '</small></span><span class="ql-arrow">→</span></a>',
          '<a class="quick-link" href="#/members"><span><b>看成员与授权</b><small>家人、设计师、工人分别能看什么</small></span><span class="ql-arrow">→</span></a>',
          '<a class="quick-link" href="#/report"><span><b>预览完工报告</b><small>花费、参与人默认不公开</small></span><span class="ql-arrow">→</span></a>',
        '</div>',
        '<div class="intro-foot"><span class="dot"></span><span>网页原型 · 数据只保存在本机</span><button class="link-btn" type="button" data-action="resetPrototype">重置演示</button></div>',
      '</aside>'
    ].join('');
  }

  function tabsHtml(active) {
    var items = [
      { id: 'journey', label: '旅程', ico: 'home', href: '#/journey' },
      { id: 'archive', label: '档案', ico: 'file', href: '#/archive' },
      { id: 'collab', label: '协同', ico: 'users', href: '#/collab' },
      { id: 'me', label: '我的', ico: 'user', href: '#/me' }
    ];
    var pending = pendingTasks().length;
    return '<nav class="tabbar" aria-label="底部导航">' + items.map(function (t) {
      var badge = (t.id === 'collab' && pending) ? '<span class="tab-badge">' + pending + '</span>' : '';
      return '<a class="tab ' + (active === t.id ? 'active' : '') + '" href="' + t.href + '">' + icon(t.ico) + '<span>' + t.label + '</span>' + badge + '</a>';
    }).join('') + '</nav>';
  }

  function tabForRoute(route) {
    var p = route.parts[0];
    if (p === 'archive' || p === 'record') return 'archive';
    if (p === 'collab' || p === 'members' || p === 'invite') return 'collab';
    if (p === 'me') return 'me';
    return 'journey';
  }

  function buildShell(route) {
    var p = route.path;
    var onboarding = (p === '/welcome' || p === '/start' || p === '/create' || p === '/first');
    var preview = route.parts[0] === 'invite' && route.parts[1] === 'preview';
    var noTabs = onboarding || preview || p === '/report' || p === '/drawings' || p === '/files';
    var showFab = false;
    var pageHtml = renderPage(route);
    return '<div class="stage">' + desktopAsideHtml() +
      '<div class="device ' + (noTabs ? '' : 'with-tabs') + (state.careMode ? ' care-mode' : '') + (ui.viewer ? ' viewer-open' : '') + '">' + statusBarHtml() +
      '<div class="screen" id="screen">' + pageHtml + '</div>' +
      (showFab ? '<button class="fab" type="button" data-action="openQuick" aria-label="记一笔">' + icon('plus') + '<span>记一笔</span></button>' : '') +
      (noTabs ? '' : tabsHtml(tabForRoute(route))) +
      '<div class="toast-root" id="toast-root" aria-live="polite"></div>' +
      (ui.celebrate ? celebrateHtml() : '') +
      (ui.viewer ? renderViewerLayer() : '') +
      (ui.fileId ? renderFileModal() : '') +
      (ui.sheet ? renderSheet() : '') +
      '</div></div>';
  }

  function renderPage(route) {
    var p = route.parts[0] || 'welcome';
    if (p === 'welcome') return renderWelcome();
    if (p === 'start') return renderStart();
    if (p === 'create') return renderCreate();
    if (p === 'first') return renderFirst();
    if (p === 'journey') return renderJourney();
    if (p === 'stage') return renderStage(route.parts[1] || 'handover');
    if (p === 'node') return renderNode(route.parts[1] || 'mep');
    if (p === 'requirements') return renderRequirements();
    if (p === 'quotes') return renderQuotes();
    if (p === 'archive') return renderArchive();
    if (p === 'record') return renderRecord(route.parts[1]);
    if (p === 'collab') return renderCollab();
    if (p === 'members') return renderMembers();
    if (p === 'invite' && route.parts[1] === 'preview') return renderInvitePreview(route.parts[2] || ui.inviteRole);
    if (p === 'invite') return renderInvitePage();
    if (p === 'report') return renderReport();
    if (p === 'warranty') return renderWarranty();
    if (p === 'me') return renderMe();
    if (p === 'drawings') return renderDrawings();
    if (p === 'files') return renderFiles();
    return renderJourney();
  }

  function stepHeader(back, step, total) {
    var dots = '';
    for (var i = 1; i <= total; i++) dots += '<span class="' + (i <= step ? 'on' : '') + '"></span>';
    return '<div class="onboard-head"><div class="left"><a class="icon-btn plain" href="' + back + '" aria-label="返回">' + icon('arrowLeft') + '</a><span class="step-count">0' + step + ' / 0' + total + '</span></div><div class="step-dots">' + dots + '</div></div>';
  }
  function getGreeting() { var h = new Date().getHours(); return h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'; }

  function renderWelcome() {
    var done = state.onboardingDone;
    var cta = done ?
      '<a class="btn primary" href="#/journey">继续我的项目' + icon('arrowRight') + '</a>' +
      '<button class="btn secondary" type="button" data-action="startNew">重新开始一段旅程</button>' :
      '<button class="btn primary" type="button" data-action="startNew">开启我的装修旅程' + icon('arrowRight') + '</button>' +
      '<button class="btn secondary" type="button" data-action="viewDemo">先看看示例项目</button>';
    return [
      '<section class="onboard welcome">',
        '<div class="topline"><div class="tiny-brand"><span class="mark">家</span>家的底稿</div><span class="pill outline welcome-file-pill">演示版 · 虚构数据</span></div>',
        '<div class="welcome-copy">',
          '<div class="eyebrow">给新家留一份底稿</div>',
          '<h1 class="display">把每一步，<br><em>都记成家的底稿。</em></h1>',
          '<p>从收房第一页，到可分享的完工报告。一个属于业主的装修账本。</p>',
        '</div>',
        '<div class="welcome-visual">',
          '<span class="hero-pin">概念方案示意</span>',
          photoTag('window', '收房第一天的客厅窗边', 'hero-photo'),
          '<div class="hero-float"><span class="icon-round">' + icon('sparkle') + '</span><span><b>你的新家档案</b>9 个阶段 · 一条证据链</span></div>',
        '</div>',
        '<div class="welcome-cta">' + cta + '<div class="fineprint">无需登录 · 数据只保存在这台设备<br>当前为可点击网页原型，后续可迁移为微信小程序</div></div>',
      '</section>'
    ].join('');
  }

  function renderStart() {
    var options = [
      { id: 'handover', title: '刚收房', desc: '还没开始装修。先给房子留一份底稿。', ico: 'home', tone: '', tag: '推荐第一步' },
      { id: 'planning', title: '准备装修', desc: '正在理需求、找设计师或看报价。', ico: 'list', tone: 'gold', tag: '' },
      { id: 'renovating', title: '正在装修', desc: '已经开工，想从当前阶段开始记。', ico: 'tool', tone: 'blue', tag: '' },
      { id: 'done', title: '已完工，想补档', desc: '把散落的照片和资料收成一份档案。', ico: 'sparkle', tone: '', tag: '' }
    ];
    var list = options.map(function (o) {
      return '<button class="option-card ' + (ui.startMode === o.id ? 'selected' : '') + '" type="button" data-action="setStart" data-mode="' + o.id + '"><span class="option-icon ' + o.tone + '">' + icon(o.ico) + '</span><span class="option-text"><strong>' + o.title + (o.tag ? ' · ' + o.tag : '') + '</strong><small>' + o.desc + '</small></span><span class="option-radio"></span></button>';
    }).join('');
    return [
      '<section class="onboard">',
        stepHeader('#/welcome', 1, 3),
        '<div class="eyebrow">先找到你的起点</div>',
        '<h1>你现在，<br>到哪一步了？</h1>',
        '<p class="lede">没有标准路线。选一个最接近的起点，后面随时可以回到其他阶段。</p>',
        '<div class="option-list">' + list + '</div>',
        '<div class="step-note">九个阶段不是九个上锁的文件夹。你可以从半路开始，也可以随时回头补记。</div>',
        '<div class="form-footer"><a class="btn primary full" href="#/create">下一步：新建项目' + icon('arrowRight') + '</a></div>',
      '</section>'
    ].join('');
  }

  function renderCreate() {
    var p = state.project;
    return [
      '<section class="onboard">',
        stepHeader('#/start', 2, 3),
        '<div class="eyebrow">先给这个家一个名字</div>',
        '<h1>新建你的<br>新家档案</h1>',
        '<p class="lede">后面都能改。这一步只是先把我们带进你的装修旅程。</p>',
        '<form data-form="createProject" novalidate>',
          '<label class="field"><span>项目昵称</span><input class="input" name="name" maxlength="30" value="' + esc(p.name) + '" placeholder="比如：梧桐里小家"></label>',
          '<div class="field-row">',
            '<label class="field"><span>城市</span><input class="input" name="city" maxlength="20" value="' + esc(p.city) + '"></label>',
            '<label class="field"><span>面积（㎡）</span><input class="input" name="area" type="number" inputmode="decimal" min="0" max="2000" step="0.1" value="' + esc(p.area) + '"></label>',
          '</div>',
          '<div class="step-note">' + icon('lock') + ' 现在是网页原型，不需要微信账号。你填写的内容只保存在当前浏览器。</div>',
          '<div class="form-footer"><button class="btn primary full" type="submit">进入我的新家档案' + icon('arrowRight') + '</button></div>',
        '</form>',
      '</section>'
    ].join('');
  }

  function renderFirst() {
    var hasPhoto = !!ui.firstPhoto;
    var photoSrc = hasPhoto ? window.SAMPLE_PHOTOS[ui.firstPhoto] : '';
    return [
      '<section class="onboard">',
        stepHeader('#/create', 3, 3),
        '<div class="eyebrow">第一次记录</div>',
        '<h1>收房第一页</h1>',
        '<p class="lede">不用一次填完。先留一张照片，或者只写一句今天的心情。</p>',
        '<form data-form="first" novalidate>',
          '<div class="first-photo-area">',
            '<div class="first-photo-empty ' + (hasPhoto ? 'hidden' : '') + '" id="firstPhotoEmpty">' + icon('camera') + '<span>放一张今天的照片</span></div>',
            '<img id="firstPhotoImg" class="first-photo-img ' + (hasPhoto ? '' : 'hidden') + '" alt="收房第一页示例照片" src="' + photoSrc + '">',
            '<div class="first-photo-caption"><span>' + icon('sparkle') + ' 用一张示例照片，走一遍流程</span><button class="first-example" type="button" data-action="addFirstPhoto">' + (hasPhoto ? '换一张' : '用这张示例') + '</button></div>',
          '</div>',
          '<label class="field"><span>此刻最想记下的一句话</span><textarea class="textarea" id="firstNote" name="note" maxlength="500" placeholder="比如：今天收房了。站在客厅里，光比想象中好。"></textarea></label>',
          '<div style="text-align:right;margin-top:-7px;margin-bottom:8px"><button class="first-example" type="button" data-action="fillFirstExample">用示例填一句 →</button></div>',
          '<button class="doc-chip ' + (ui.firstDoc ? 'on' : '') + '" id="firstDoc" type="button" data-action="addFirstDoc">' + icon('file') + '<span>' + (ui.firstDoc ? '已放入示例：收房资料.pdf' : '有收房文件？也放一份进来') + '</span></button>',
          '<div class="form-footer">',
            '<button class="btn primary full" type="submit">存入第一页</button>',
            '<button class="btn ghost full" type="button" data-action="skipFirst">先跳过，直接进入项目</button>',
            '<p class="fineprint">这些内容默认只对你和被你邀请的人可见。你随时可以调整。</p>',
          '</div>',
        '</form>',
      '</section>'
    ].join('');
  }

  function focusCard(task) {
    if (!task) {
      return '<a class="focus-card" href="#/archive"><div class="focus-media">' + icon('sparkle') + '</div><div class="focus-body"><div class="focus-label">今天，给新家记一笔</div><div class="focus-title">没有待办，也可以留一张照片</div><div class="focus-desc">记录不必等到发生大事。</div></div><div class="focus-arrow">' + icon('chevron') + '</div></a>';
    }
    var media = task.photo ? photoTag(task.photo, task.title, '') : icon(task.icon || 'sparkle');
    return '<a class="focus-card" href="' + task.href + '"><div class="focus-media">' + media + '</div><div class="focus-body"><div class="focus-label">' + esc(task.label) + '</div><div class="focus-title">' + esc(task.title) + '</div><div class="focus-desc">' + esc(task.desc) + '</div></div><div class="focus-arrow">' + icon('chevron') + '</div></a>';
  }

  function fileShelfHtml() {
    if (!window.REAL_FILES || !window.REAL_FILES.length) return '';
    var rp = window.REAL_PROJECT || {};
    return '<a class="file-shelf" href="#/files">' +
      '<span class="file-shelf-art"><span class="fs-sheet s1"></span><span class="fs-sheet s2"></span><span class="fs-sheet s3">' + icon('folder') + '</span></span>' +
      '<span class="file-shelf-main"><span class="eyebrow">REAL PROJECT · 真实项目文件</span><b>34 个文件，都能点开看</b><small>4 份图纸 34 页 · 视频 · CAD · 合同 · 报价</small></span>' +
      '<span class="file-shelf-go">' + icon('chevron') + '</span></a>';
  }

  function renderJourney() {
    var tasks = pendingTasks();
    var done = completedStageCount();
    var pct = Math.round(done / 9 * 100);
    var acceptedNodes = state.nodes.filter(function (n) { return n.status === 'accepted'; }).length;
    var stageRows = state.stages.map(function (s) {
      var st = stageStatus(s.id);
      return '<a class="stage-card ' + st + '" href="' + stageHref(s.id) + '">' +
        '<span class="stage-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
        '<span class="stage-glyph">' + icon(s.icon) + '</span>' +
        '<span class="stage-main"><span class="stage-title-row"><span class="stage-title">' + esc(s.title) + '</span></span><span class="stage-sub">' + esc(stageSummary(s.id)) + '</span></span>' +
        '<span class="stage-state">' + stageStateLabel(s.id) + '</span>' +
        '<span class="stage-chev">' + (st === 'done' ? icon('check') : icon('chevron')) + '</span>' +
      '</a>';
    }).join('');
    return [
      '<div class="page">',
        brandTopline(),
        '<div class="greeting">' + getGreeting() + '，林溪</div>',
        '<h1 class="journey-title">' + esc(state.project.name) + '</h1>',
        '<div class="journey-meta"><span>' + esc(state.project.city) + '</span><span class="dot-sep"></span><span>' + esc(state.project.area) + '㎡</span><span class="dot-sep"></span><span>资料更新 ' + (state.project.updatedAt || '2026.12.27') + '</span><span class="dot-sep"></span><span>报价总额 ' + money(state.project.targetBudget) + '</span></div>',
        '<div class="progress-card">',
          '<div class="progress-head"><div><div class="progress-label">你的整段旅程</div><div class="progress-number">' + done + '<small>/ 9 阶段</small></div></div><div class="progress-side"><b>' + (tasks.length ? '还有 ' + tasks.length + ' 件待处理' : '今天的待办已处理完') + '</b>每一步都算数</div></div>',
          '<div class="progress-bar"><span style="width:' + pct + '%"></span></div>',
          '<div class="progress-foot"><span>已存档 ' + state.records.length + ' 条记录</span><span>已通过 ' + acceptedNodes + ' 个节点</span></div>',
        '</div>',
        focusCard(tasks[0]),
        fileShelfHtml(),
        '<div class="stage-section">',
          '<div class="section-head"><h2>装修旅程</h2><a class="side" href="#/collab">全部待办 ' + (tasks.length ? '· ' + tasks.length : '') + '</a></div>',
          '<div class="stage-list">' + stageRows + '</div>',
        '</div>',
        '<div class="footer-note">' + icon('lock') + '<span>所有记录，只在被授权的范围内可见</span></div>',
      '</div>'
    ].join('');
  }

  function brandTopline() {
    return '<div class="topline"><a class="brand-inline" href="#/journey"><span class="mark">家</span>家的底稿</a><div class="top-actions"><button class="mini-quick" type="button" data-action="openQuick">' + icon('plus') + '<span>记一笔</span></button><a class="avatar" href="#/me" aria-label="打开我的页面">林</a></div></div>';
  }

  function renderSheet() {
    if (ui.sheet !== 'quick') return '';
    var photoChoices = ['mep', 'window', 'waterproof'].map(function (k) {
      return '<button class="photo-pick ' + (ui.quickPhoto === k ? 'selected' : '') + '" type="button" data-action="pickQuickPhoto" data-photo="' + k + '" aria-label="选择示例照片">' + photoTag(k, '示例照片') + '</button>';
    }).join('');
    var options = '<option value="">暂不关联节点</option>' + state.nodes.map(function (n) { return '<option value="' + n.id + '">' + esc(n.title) + '</option>'; }).join('');
    return [
      '<div class="sheet-layer">',
        '<div class="sheet-backdrop" data-action="closeSheet"></div>',
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="记一笔">',
          '<div class="sheet-handle"></div>',
          '<div class="sheet-head"><div><h2>记一笔</h2><p>照片、文字都可以。存入后只在被授权的范围内可见。</p></div><button class="sheet-close" type="button" data-action="closeSheet" aria-label="关闭">' + icon('x') + '</button></div>',
          '<form data-form="quickRecord" novalidate>',
            '<div class="photo-picker">' + photoChoices + '</div>',
            '<label class="field"><span>标题</span><input class="input" name="title" maxlength="60" placeholder="给这条记录起个名字"></label>',
            '<label class="field"><span>补充说明</span><textarea class="textarea" name="note" maxlength="500" placeholder="比如：客厅水电点位核对完成，打压试验正常。"></textarea></label>',
            '<label class="field"><span>关联节点（可选）</span><select class="select" name="node">' + options + '</select></label>',
            '<button class="btn primary full" type="submit">存入档案</button>',
          '</form>',
        '</div>',
      '</div>'
    ].join('');
  }

  function subTopRow(back, kicker, right) {
    return '<div class="sub-top"><div class="left"><a class="icon-btn plain" href="' + back + '" aria-label="返回">' + icon('arrowLeft') + '</a><span class="sub-kicker">' + esc(kicker) + '</span></div><div class="topbar-right">' + (right || '') + '</div></div>';
  }
  function pageHeading(eyebrow, titleHtml, lede, small) {
    return '<div class="page-head">' + (eyebrow ? '<div class="eyebrow">' + esc(eyebrow) + '</div>' : '') + '<h1 class="page-title' + (small ? ' sm' : '') + '">' + titleHtml + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>';
  }

  function renderArchive() {
    var filters = [{ id: 'all', label: '全部' }, { id: 'photo', label: '照片' }, { id: 'file', label: '文件' }, { id: 'note', label: '文字' }];
    var items = state.records.filter(function (r) { return ui.archiveFilter === 'all' || r.type === ui.archiveFilter; });
    var chips = filters.map(function (f) { return '<button class="filter-chip ' + (ui.archiveFilter === f.id ? 'active' : '') + '" type="button" data-action="setArchiveFilter" data-filter="' + f.id + '">' + f.label + '</button>'; }).join('');
    var list = items.length ? items.map(recordCard).join('') : '<div class="empty-state"><span class="empty-icon">' + icon('file') + '</span><strong>这一栏还是空的</strong><p>换一个分类看看，或点右下角的“记一笔”。</p></div>';
    return [
      '<div class="page">',
        brandTopline(),
        pageHeading('你和新家的底稿', '档案', '照片、文件和那些当下的感受，都在这里。'),
        fileShelfHtml(),
        '<div class="filter-row">' + chips + '</div>',
        '<div class="record-list">' + list + '</div>',
        '<div class="footer-note">' + icon('lock') + '<span>档案会按阶段和授权范围显示给你</span></div>',
      '</div>'
    ].join('');
  }

  function renderRecord(id) {
    var r = state.records.filter(function (x) { return x.id === id; })[0];
    if (!r) return '<div class="subpage">' + subTopRow('#/archive', '档案') + '<div class="empty-state"><span class="empty-icon">' + icon('file') + '</span><strong>这条记录不存在</strong><p>它可能已经被删除或重置。</p></div></div>';
    var top = subTopRow('#/archive', '档案 · ' + (r.stageTitle || '记录'), '<span class="pill outline">v1</span>');
    var media = '';
    if (r.type === 'photo' && r.photo) media = '<div class="hero-card">' + photoTag(r.photo, r.title) + '<div class="hero-note"><strong>' + esc(r.title) + '</strong><span>' + esc(r.by || '') + ' · ' + esc(r.date || '') + '</span></div></div>';
    else if (r.type === 'file') media = '<div class="card"><div class="row-item"><span class="row-icon gold">' + icon('file') + '</span><div class="row-main"><div class="row-title">' + esc(r.title) + '</div><div class="row-sub">' + esc(r.body) + '</div></div></div></div>';
    else media = '<div class="card"><div class="eyebrow">' + esc(r.stageTitle || '文字记录') + '</div><div class="card-title" style="margin-top:6px">' + esc(r.title) + '</div><p class="card-sub">' + esc(r.body) + '</p></div>';
    var nodeLink = r.node && state.nodes.filter(function (n) { return n.id === r.node; })[0] ? '<a class="row-item" href="#/node/' + r.node + '"><span class="row-icon">' + icon('shield') + '</span><div class="row-main"><div class="row-title">查看关联节点：' + esc((state.nodes.filter(function (n) { return n.id === r.node; })[0] || {}).title || '') + '</div><div class="row-sub">进入该节点的证据与验收清单</div></div><span class="row-end">' + icon('chevron') + '</span></a>' : '';
    return [
      '<div class="subpage">', top, media,
      '<div class="detail-meta"><span>' + icon('user') + ' ' + esc(r.by || '林溪') + ' · ' + esc(r.byRole || '主账号') + '</span><span class="dot-sep"></span><span>' + esc(r.date || '') + '</span><span class="dot-sep"></span><span>' + esc(r.stageTitle || '档案') + '</span></div>',
      (r.type === 'photo' ? '<div class="detail-body">' + esc(r.body) + '</div>' : ''),
      (r.node ? '<div class="section-label"><span>关联</span></div>' + nodeLink : ''),
      '<div class="detail-info">' + icon('lock') + ' 可见范围：项目内按授权可见。记录版本 v1 · 保存在当前浏览器。</div>',
      '<div class="inline-actions"><a class="btn secondary" href="#/archive">返回档案</a>' + (r.node ? '<a class="btn primary" href="#/node/' + r.node + '">去关联节点</a>' : '') + '</div>',
      '</div>'
    ].join('');
  }

  function renderStage(id) {
    if (id === 'handover') return renderHandoverStage();
    if (id === 'design') return renderDesignStage();
    if (id === 'contract') return renderContractStage();
    if (id === 'materials') return renderMaterialsStage();
    if (id === 'construction') return renderConstructionStage();
    if (id === 'completion') return renderCompletionStage();
    if (id === 'warranty') return renderWarranty();
    if (id === 'requirements') return renderRequirements();
    if (id === 'quote') return renderQuotes();
    if (id === 'report') return renderReport();
    return renderJourney();
  }

  function renderHandoverStage() {
    var recs = state.records.filter(function (r) { return r.stage === 'handover'; }).slice(0, 3);
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 1 阶段 · 已完成', '<span class="pill green">完成</span>'),
        pageHeading('', '验房收房', '从第一张照片开始，保留这个家最初的样子。'),
        '<div class="hero-card">' + photoTag('window', '收房第一天的客厅窗边') + '<div class="hero-note"><strong>收房第一页</strong><span>今天收房了。站在客厅里，光比想象中好。</span></div></div>',
        '<div class="section-label"><span>这一阶段的记录</span><a class="link" href="#/archive">全部档案</a></div>',
        '<div class="record-list">' + recs.map(recordCard).join('') + '</div>',
        '<div class="callout teal">' + icon('info') + '<div><strong>这些原始影像有什么用？</strong><br>到竣工验收时，它们能帮你分清“房子原本的样子”和“装修造成的痕迹”。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/archive">看全部档案</a></div>',
      '</div>'
    ].join('');
  }

  function renderDesignStage() {
    var rows = [
      { ico: 'pen', title: '平面布置方案 v2', sub: '已确认 · 设计师 · 11月28日', state: '已确认', cls: 'green' },
      { ico: 'sparkle', title: '客厅效果图 v1', sub: '已确认 · 设计师 · 12月4日', state: '已确认', cls: 'green' },
      { ico: 'file', title: '施工图 3 张', sub: '已提交 · 当前版本已锁定', state: '已锁定', cls: 'outline' }
    ].map(function (r) { return '<div class="row-item"><span class="row-icon">' + icon(r.ico) + '</span><div class="row-main"><div class="row-title">' + r.title + '</div><div class="row-sub">' + r.sub + '</div></div><span class="pill ' + r.cls + '">' + r.state + '</span></div>'; }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 3 阶段 · 已完成', '<span class="pill green">完成</span>'),
        pageHeading('', '设计', '方案、效果图、施工图，分开确认，也分开留版本。'),
        '<div class="hero-card">' + photoTag('plan', '平面布置方案 v2') + '<div class="hero-note"><strong>平面布置方案 v2</strong><span>已确认 · 设计师 · 依据需求基线 v1</span></div></div>',
        '<div class="section-label"><span>设计成果</span><a class="link" href="#/requirements">看需求基线</a></div>',
        '<div class="row-list">' + rows + '</div>',
        '<div class="callout teal">' + icon('lock') + '<div><strong>其他设计师看不到这里。</strong><br>只有你确认并采用的版本，才会被按节点分享给施工方。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/requirements">查看需求基线</a></div>',
      '</div>'
    ].join('');
  }

  function renderContractStage() {
    var contractFile = null;
    var payments = [
      { name: '签约首期', pct: '30%', amount: 50400, note: '合同签订后 3 日内' },
      { name: '水电验收后', pct: '30%', amount: 50400, note: '验收通过并确认后' },
      { name: '竣工验收后', pct: '30%', amount: 50400, note: '竣工验收合格后' },
      { name: '质保金', pct: '10%', amount: 16800, note: '入住满 6 个月后' }
    ].map(function (p) { return '<div class="row-item"><span class="row-icon gold">' + icon('receipt') + '</span><div class="row-main"><div class="row-title">' + p.name + ' · ' + p.pct + '</div><div class="row-sub">' + p.note + '</div></div><span class="row-end">' + money(p.amount) + '</span></div>'; }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 5 阶段 · 已完成', '<span class="pill green">已归档</span>'),
        pageHeading('', '签合同', '合同正文、附件、付款节点和保修条款，放在同一个地方。'),
        '<div class="card"><div class="eyebrow">施工合同 · 已归档</div><div class="card-title" style="margin-top:5px">梧桐里小家室内装饰项目施工合同</div><p class="card-sub">合同编号 DEMO-JZ-20261208 · 甲方 林溪 · 乙方 安筑装饰有限公司（示例）<br>签约日期：2026 年 12 月 8 日 · 当前有效版本 v1</p><div class="detail-meta"><span>暂定合同价款（不含税）</span><strong style="font-family:var(--serif);font-size:calc(24px * var(--font-scale));color:var(--ink)">¥168,000</strong></div></div>',
        '<div class="section-label"><span>付款节点</span><span class="side">均以验收 / 合同约定为前提</span></div>',
        '<div class="row-list">' + payments + '</div>',
        '<div class="callout gold">' + icon('lock') + '<div><strong>合同原文只对你和授权的共决家人可见。</strong><br>进度款是否支付，应该和对应节点的验收结果一起看。</div></div>',
        '<div class="inline-actions">' + (contractFile ? '<button class="btn secondary" type="button" data-action="openFile" data-id="' + contractFile.id + '">查看合同原件 PDF</button>' : '') + '<a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/node/mep">看水电验收</a></div>',
      '</div>'
    ].join('');
  }

  function renderMaterialsStage() {
    var mats = [
      { name: '客厅地砖 · 750×1500', sub: '马可波罗 · 批次 A26-03 · 到场 12月18日', state: '已验收', cls: 'green', ico: 'grid' },
      { name: '厨房墙砖 · 300×600', sub: '马可波罗 · 批次 A26-06 · 到场 12月19日', state: '已验收', cls: 'green', ico: 'grid' },
      { name: '主卫防水涂料', sub: '东方雨虹 · 批次 F11-22 · 到场 12月15日', state: '已验收', cls: 'green', ico: 'droplet' },
      { name: '主卧木门 · 胡桃木色', sub: '供应商：木里门业 · 预计 1 月 6 日到场', state: '待进场', cls: 'gold', ico: 'box' },
      { name: '厨房台面石', sub: '供应商：石光石材 · 下单待确认', state: '待下单', cls: 'muted', ico: 'box' }
    ].map(function (m) { return '<div class="row-item"><span class="row-icon">' + icon(m.ico) + '</span><div class="row-main"><div class="row-title">' + m.name + '</div><div class="row-sub">' + m.sub + '</div></div><span class="pill ' + m.cls + '">' + m.state + '</span></div>'; }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 6 阶段 · 进行中', '<span class="pill gold">进行中</span>'),
        pageHeading('', '材料进场', '型号、批次、数量、照片，材料到场就留档。'),
        '<div class="stat-grid"><div class="stat"><b>4</b><span>已验收</span></div><div class="stat"><b>2</b><span>待进场</span></div><div class="stat"><b>1</b><span>待下单</span></div></div>',
        '<div class="section-label"><span>材料记录</span><span class="side">每条只对被授权的人可见</span></div>',
        '<div class="row-list">' + mats + '</div>',
        '<div class="callout teal">' + icon('lock') + '<div><strong>材料商只看得到自己的记录。</strong><br>业主确认验收后，才能作为正式材料记录引用到报告里。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/stage/construction">去看施工</a></div>',
      '</div>'
    ].join('');
  }

  function renderCompletionStage() {
    var checks = ['竣工预验收', '问题整改复验', '竣工验收', '资料与保修移交'];
    var rows = checks.map(function (t, i) { return '<div class="row-item"><span class="row-icon">' + icon(i === 0 ? 'shield' : i === 3 ? 'heart' : 'check') + '</span><div class="row-main"><div class="row-title">' + t + '</div><div class="row-sub">完成前面的施工节点后开启</div></div><span class="pill muted">待开始</span></div>'; }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 8 阶段 · 未开始', '<span class="pill muted">未开始</span>'),
        pageHeading('', '竣工验收', '验收不是最后一步才开始，但这里要把最后的事项一件件收好。'),
        '<div class="card gold"><div class="eyebrow" style="color:#8C6935">还差一点</div><div class="card-title" style="margin-top:5px">完成关键施工节点后，竣工验收会在这里开启</div><p class="card-sub">届时可以逐项确认、登记问题、完成整改复验，并把保修责任单签好。</p></div>',
        '<div class="section-label"><span>到最后一步要做的事</span><span class="side">4 项</span></div>',
        '<div class="row-list">' + rows + '</div>',
        '<div class="callout teal">' + icon('info') + '<div><strong>正式保修期从竣工验收合格日起算。</strong><br>中间节点通过后会先登记责任，但不提前开始计算法定保修期。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/stage/construction">回到施工</a></div>',
      '</div>'
    ].join('');
  }

  function renderConstructionStage() {
    var accepted = state.nodes.filter(function (n) { return n.status === 'accepted'; }).length;
    var rows = state.nodes.map(function (n) {
      var sub = n.by && n.status === 'submitted' ? n.by + ' · ' + n.submittedAt + ' 提交' : (n.desc || (n.status === 'accepted' ? '已通过验收 · 验收快照已生成' : '等待开始'));
      return '<a class="row-item" href="#/node/' + n.id + '"><span class="row-icon ' + (n.status === 'submitted' ? 'gold' : n.status === 'accepted' ? 'coral' : '') + '">' + icon(n.icon || 'tool') + '</span><div class="row-main"><div class="row-title">' + esc(n.title) + '</div><div class="row-sub">' + esc(sub) + '</div></div><span class="row-end">' + nodeStatusPill(n.status) + icon('chevron') + '</span></a>';
    }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/journey', '第 7 阶段 · 进行中', '<span class="pill gold">进行中</span>'),
        pageHeading('', '施工', '每一道工序，都留下一份可以回看的交付。'),
        '<div class="stat-grid"><div class="stat"><b>' + accepted + '</b><span>已通过节点</span></div><div class="stat"><b>1</b><span>待你确认</span></div><div class="stat"><b>' + state.nodes.filter(function (n) { return n.status === 'todo'; }).length + '</b><span>待开始</span></div></div>',
        '<div class="section-label"><span>施工节点</span><span class="side">按节点授权，而不是按“当前阶段”</span></div>',
        '<div class="row-list">' + rows + '</div>',
        '<div class="callout teal">' + icon('lock') + '<div><strong>水电工只负责「水电改造」这个节点、只提交这个节点的证据。</strong><br>但他可以随时查看业主已确认的全套设计图纸，高清、可放大；预算、合同和其他工人的验收记录仍对他隐藏。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/node/mep">去验收水电</a></div>',
      '</div>'
    ].join('');
  }

  function nodeById(id) { return state.nodes.filter(function (n) { return n.id === id; })[0]; }

  function nodeActionsHtml(n) {
    if (n.status === 'submitted') {
      var html = '<div class="inline-actions"><button class="btn primary" type="button" data-action="approveNode" data-id="' + n.id + '">' + icon('check') + ' 通过并确认</button><button class="btn secondary" type="button" data-action="showReject" data-id="' + n.id + '">退回整改</button></div>';
      if (ui.rejectOpen && ui.rejectTarget === n.id) {
        html += '<form class="card flat" data-form="rejectNode" data-id="' + n.id + '" style="margin-top:10px" novalidate><label class="field" style="margin-top:0"><span>退回原因</span><textarea class="textarea" name="reason" maxlength="500" placeholder="写清楚要补什么，例如：卫生间等电位端子盒未拍照。"></textarea></label><div class="inline-actions"><button class="btn primary" type="submit">确认退回</button><button class="btn secondary" type="button" data-action="cancelReject">取消</button></div></form>';
      }
      return html;
    }
    if (n.status === 'accepted') {
      return '<div class="callout green">' + icon('check') + '<div><strong>验收已通过，验收快照已生成</strong><br>确认人：林溪（主账号） · ' + esc(n.acceptedAt || '刚刚') + '。通过的是提交时的证据版本，之后新增记录不会改变这个快照。</div></div><div class="inline-actions"><a class="btn secondary" href="#/stage/construction">返回施工</a><button class="btn ghost" type="button" data-action="reopenNode" data-id="' + n.id + '">重新打开（演示）</button></div>';
    }
    if (n.status === 'rectify') {
      return '<div class="callout coral">' + icon('alert') + '<div><strong>已退回整改</strong><br>' + esc(n.rectifyReason || '请补充现场证据后再提交。') + '</div></div><div class="inline-actions"><button class="btn primary" type="button" data-action="resubmitNode" data-id="' + n.id + '">模拟重新提交</button><a class="btn secondary" href="#/stage/construction">返回施工</a></div>';
    }
    if (n.status === 'doing') {
      return '<div class="callout gold">' + icon('clock') + '<div><strong>这一步还在进行中</strong><br>' + esc(n.desc || '等现场完成后提交证据。') + '</div></div><div class="inline-actions"><button class="btn secondary full" type="button" data-action="demoSubmitNode" data-id="' + n.id + '">模拟提交验收（原型演示）</button></div>';
    }
    return '<div class="callout">' + icon('info') + '<div><strong>这个节点还没开始。</strong><br>按施工顺序完成前面的工序后，再在这里留下过程证据。</div></div><div class="inline-actions"><a class="btn secondary full" href="#/stage/construction">返回施工</a></div>';
  }

  function renderNode(id) {
    var n = nodeById(id);
    if (!n) return '<div class="subpage">' + subTopRow('#/stage/construction', '第 7 阶段 · 施工') + '<div class="empty-state"><span class="empty-icon">' + icon('tool') + '</span><strong>找不到这个节点</strong><p>回到施工页面，看看还能做哪些事。</p></div></div>';
    var top = subTopRow('#/stage/construction', '第 7 阶段 · 施工', nodeStatusPill(n.status));
    var lede = n.status === 'submitted' ? '工长已提交，等你确认。通过后会形成一份不可改写的验收快照。' : n.status === 'accepted' ? '这一节点已经留好证据，也有了自己的责任记录。' : (n.desc || '等现场完成后在这里提交证据。');
    var html = ['<div class="subpage">', top, pageHeading('', esc(n.title), lede)];
    if (n.id === 'mep') {
      html.push('<div class="section-label"><span>现场证据 · 2 张</span><span class="side">工长 · 提交人</span></div>');
      html.push('<div class="evidence-grid">' + photoTag('mep', '水电改造现场示意') + photoTag('mepDetail', '打压试验记录示意') + '</div>');
      html.push('<div class="section-label"><span>验收清单</span><span class="side">4 项 · 自查完成</span></div>');
      html.push('<div class="card flat"><div class="checklist">' + n.checklist.map(function (c) { return '<div class="check-row"><span class="check-mark">' + icon('check') + '</span><div class="check-body"><div class="check-title">' + esc(c.title) + '</div><div class="check-note">' + esc(c.note) + '</div></div></div>'; }).join('') + '</div></div>');
      html.push(nodeActionsHtml(n));
    } else {
      if (n.photo) html.push('<div class="hero-card">' + photoTag(n.photo, n.title + '现场示意') + '<div class="hero-note"><strong>' + esc(n.title) + '</strong><span>' + esc(n.desc || '现场进度示意') + '</span></div></div>');
      if (n.status === 'submitted') html.push('<div class="callout gold">' + icon('clock') + '<div><strong>已提交，等待主号确认。</strong><br>' + esc(n.by || '工长') + ' · ' + esc(n.submittedAt || '刚刚') + '。确认后会生成验收快照。</div></div>');
      if (!n.photo && n.status === 'todo') html.push('<div class="empty-state"><span class="empty-icon">' + icon(n.icon || 'tool') + '</span><strong>等前面的节点完成</strong><p>' + esc(n.desc || '这一步还没开始。') + '</p></div>');
      html.push(nodeActionsHtml(n));
    }
    html.push('<a class="row-item" href="#/drawings" style="margin-top:12px"><span class="row-icon blue">' + icon('file') + '</span><div class="row-main"><div class="row-title">已确认设计图纸 · 4 张</div><div class="row-sub">施工人员可查看全部已确认版本 · 高清可放大</div></div><span class="row-end">' + icon('chevron') + '</span></a>');
    html.push('<div class="detail-info">' + icon('lock') + ' 水电工负责这一个节点，同时可查看全部已确认设计图纸（只读、高清）。报价、合同和家人聊天仍对他隐藏。</div>');
    html.push('</div>');
    return html.join('');
  }

  function requirementCard(r) {
    var pill = r.status === 'accepted' ? '<span class="pill green">已确认</span>' : r.status === 'deferred' ? '<span class="pill muted">已搁置</span>' : '<span class="pill gold">待确认</span>';
    var actions = r.status === 'pending' ? '<div class="req-actions"><button class="btn primary" type="button" data-action="acceptReq" data-id="' + r.id + '">' + icon('check') + ' 纳入基线</button><button class="btn secondary" type="button" data-action="deferReq" data-id="' + r.id + '">暂缓</button></div>' : '';
    return '<div class="req-card ' + r.status + '"><div class="req-head"><div class="req-title">' + esc(r.title) + '</div>' + pill + '</div><div class="req-desc">' + esc(r.desc) + '</div><div class="req-meta"><span class="req-by"><span class="avatar sm ' + esc(r.avatar || '') + '">' + esc(String(r.by || '林').charAt(0)) + '</span>' + esc(r.by || '') + ' · ' + esc(r.date || '') + '</span><span class="pill muted">' + esc(r.tag) + '</span><span class="pill ' + (r.priority === '必须有' ? 'gold' : 'outline') + '">' + esc(r.priority) + '</span><span>' + esc(r.room) + '</span></div>' + actions + '</div>';
  }

  function renderRequirements() {
    var pending = pendingRequirements();
    var accepted = acceptedRequirements();
    var deferred = state.requirements.filter(function (r) { return r.status === 'deferred'; });
    var html = [];
    html.push('<div class="subpage">');
    html.push(subTopRow('#/journey', '第 2 阶段 · 梳理需求', '<button class="small-link" type="button" data-action="openAddReq">' + icon('plus') + ' 添一条</button>'));
    html.push(pageHeading('', '需求墙', '把家人的想法收进来，再由主号确认为一份可执行的基线。'));
    html.push('<div class="baseline-card"><div class="baseline-top"><div><div class="baseline-label">当前已确认</div><div class="baseline-version">需求基线 v' + state.project.baselineVersion + '</div><div class="baseline-meta">' + accepted.length + ' 条已确认 · ' + (state.project.baselineVersion > 1 ? '刚刚生成' : '11月21日生成') + '</div></div><span class="pill" style="background:rgba(255,255,255,.13);color:#EAD6B1">设计师只看这一版</span></div>');
    if (state.project.baselineDirty) {
      html.push('<div class="baseline-update"><span>有新的已确认需求，还没进入当前基线</span><button class="btn" type="button" data-action="generateBaseline">生成 v' + (state.project.baselineVersion + 1) + '</button></div>');
    } else {
      html.push('<div class="baseline-meta" style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.16)">它已经是设计师能看到的最新版本。提议池和聊天，设计师看不到。</div>');
    }
    html.push('</div>');
    html.push('<button class="ai-callout" type="button" data-action="toggleAi"><span class="ai-icon">' + icon('sparkle') + '</span><span class="ai-text"><strong>AI 需求整理草稿</strong><small>发现 1 个可能冲突 · 1 个可能重复 · 2 个待补信息</small></span>' + icon('chevron') + '</button>');
    if (ui.aiOpen) {
      html.push('<div class="ai-draft"><div class="ai-draft-head"><strong>AI 整理草稿</strong><span class="pill muted">请核对原文</span></div><p><b>可能冲突：</b>「想改成开放式厨房」与「做饭油烟大，排烟要强」同时待确认。建议先确认烹饪习惯和烟道条件。</p><p><b>可能重复：</b>「厨房预留洗碗机位」与设备清单里的“洗碗机”指向同一件事，可合并。</p><p><b>还缺：</b>冰箱尺寸、燃气/烟道条件、主卧衣柜的净深。</p><div class="source-chips"><span class="source-chip">来源 #req1</span><span class="source-chip">来源 #req2</span><span class="source-chip">来源 #req6</span><span class="source-chip">来源 #req7</span></div></div>');
    }
    if (pending.length) {
      html.push('<div class="req-group-title"><span>待你确认</span><span class="count">' + pending.length + '</span></div><div class="req-list">' + pending.map(requirementCard).join('') + '</div>');
    }
    if (accepted.length) {
      html.push('<div class="req-group-title"><span>已确认 · 已进入需求基线</span><span class="count">' + accepted.length + '</span></div><div class="req-list">' + accepted.map(requirementCard).join('') + '</div>');
    }
    if (deferred.length) {
      html.push('<div class="req-group-title"><span>先放一放</span><span class="count">' + deferred.length + '</span></div><div class="req-list">' + deferred.map(requirementCard).join('') + '</div>');
    }
    if (!pending.length) html.push('<div class="callout teal">' + icon('check') + '<div><strong>待确认池清空了。</strong><br>如果有新的已确认需求，记得生成新的基线版本。</div></div>');
    if (ui.addReqOpen) {
      html.push('<form class="add-req-form" data-form="addReq" novalidate><div class="eyebrow">添一条家里的想法</div><label class="field"><span>想要什么</span><input class="input" id="reqTitle" name="title" maxlength="60" placeholder="比如：阳台留一个拖把池"></label><label class="field"><span>补充说明</span><textarea class="textarea" name="note" maxlength="500" placeholder="为什么想要？有没有尺寸或型号？"></textarea></label><div class="field-row"><label class="field"><span>类别</span><select class="select" name="category"><option>功能</option><option>风格</option><option>设备</option><option>家具</option><option>其他</option></select></label><label class="field"><span>优先级</span><select class="select" name="priority"><option>最好有</option><option>必须有</option><option>可放弃</option></select></label></div><div class="inline-actions"><button class="btn primary" type="submit">提交，等主号确认</button><button class="btn secondary" type="button" data-action="cancelAddReq">取消</button></div></form>');
    } else {
      html.push('<button class="btn secondary full add-req-open" type="button" data-action="openAddReq">' + icon('plus') + ' 添一条家里的想法</button>');
    }
    html.push('<div class="footer-note">' + icon('lock') + '<span>提议池只对家人开放 · 设计师只能看到你共享的基线</span></div>');
    html.push('</div>');
    return html.join('');
  }

  function renderQuotes() {
    var qs = state.quotes.list;
    var realQuoteFile = null;
    var unresolved = unresolvedDiffs();
    var totalGap = Math.abs(qs[0].total - qs[1].total);
    var quoteCards = qs.map(function (q) {
      var isRef = state.quotes.reference === q.id;
      return '<div class="quote-card ' + q.cls + (isRef ? ' ref' : '') + '">' + (isRef ? '<span class="ref-ribbon">参考报价</span>' : '') + '<div class="quote-brand"><span class="quote-mark">' + esc(q.mark) + '</span><span>' + esc(q.name) + '</span></div><div class="quote-total">' + money(q.total) + '</div><div class="quote-meta">' + esc(q.date) + ' · 含税</div><div class="quote-note">' + esc(q.note) + '</div><button class="quote-ref-btn" type="button" data-action="markReference" data-id="' + q.id + '">' + (isRef ? '已设为参考' : '设为参考报价') + '</button></div>';
    }).join('');
    var tableRows = [
      { name: '水电改造', a: '¥14,000 <span class="warn">暂估</span>', b: '¥16,500 <span>包干</span>' },
      { name: '防水工程', a: '¥4,200 <span class="warn">1.8m</span>', b: '¥5,600 <span>到顶</span>' },
      { name: '垃圾清运', a: '<span class="missing">未列</span>', b: '¥1,800' },
      { name: '管理费', a: '¥4,800', b: '¥5,100' }
    ].map(function (r) { return '<tr><td>' + r.name + '</td><td class="num">' + r.a + '</td><td class="num">' + r.b + '</td></tr>'; }).join('');
    var issues = unresolved.map(function (d) {
      var tone = d.level === 'high' ? 'coral' : d.level === 'medium' ? 'gold' : 'muted';
      return '<div class="issue-card ' + d.level + '"><div class="issue-top"><span class="pill ' + tone + '">' + esc(d.tag) + '</span><span class="issue-title">' + esc(d.title) + '</span></div><div class="issue-desc">' + esc(d.desc) + '</div><div class="issue-foot">' + d.refs.map(function (x) { return '<span class="issue-ref">' + esc(x) + '</span>'; }).join('') + '</div><button class="small-link" style="margin-top:8px" type="button" data-action="toggleIssue" data-id="' + d.id + '">' + icon('check') + ' 已向商家核实</button></div>';
    }).join('');
    var resolvedCount = state.quotes.differences.length - unresolved.length;
    var rightPill = state.quotes.reference ? '<span class="pill green">已选参考</span>' : '<span class="pill gold">进行中</span>';
    var html = [];
    html.push('<div class="subpage">');
    html.push(subTopRow('#/journey', '第 4 阶段 · 报价', rightPill));
    html.push(pageHeading('', '报价对比', '先看口径，再谈总价。同一张表，才谈得上比较。'));
    if (realQuoteFile) html.push('<div class="callout green">' + icon('file') + '<div><strong>真实报价已入档：安筑装饰 · ¥160,000.00</strong><br>下面「施工方 A / 施工方 B」只演示对比方法，不是本项目真实报价。 <button class="small-link" style="margin-top:5px" type="button" data-action="openFile" data-id="' + realQuoteFile.id + '">查看真实报价单原件</button></div></div>');
    html.push('<div class="quote-pair">' + quoteCards + '</div>');
    html.push('<div class="insight-card"><span class="eyebrow">先别急着比总价</span><p><strong>施工方 A 的原始总价低 ' + money(totalGap) + '</strong>，但“水电按实结算”和“垃圾清运未列”让两个数字还没在同一口径上。下面还有 ' + unresolved.length + ' 处要核实。</p></div>');
    html.push('<div class="section-label"><span>同口径差异</span><span class="side">AI 辅助提取 · 请核对原文</span></div>');
    html.push('<div class="compare-wrap"><table class="compare-table"><thead><tr><th>项目</th><th>施工方 A</th><th>施工方 B</th></tr></thead><tbody>' + tableRows + '</tbody></table></div>');
    html.push('<div class="section-label"><span>待核实的问题</span><span class="side">' + unresolved.length + ' 处</span></div>');
    if (unresolved.length) html.push('<div class="issue-list">' + issues + '</div>');
    else html.push('<div class="callout green">' + icon('check') + '<div><strong>差异都核实完了。</strong><br>回到上面，选一份作为你目前的“参考报价”——它不是平台推荐，也不等于中标。</div></div>');
    if (resolvedCount) html.push('<div class="card-sub" style="text-align:center;margin-top:9px">已标记 ' + resolvedCount + ' 处已核实 · <button class="small-link" type="button" data-action="restoreIssues">恢复演示</button></div>');
    html.push('<div class="callout teal">' + icon('sparkle') + '<div><strong>AI 只帮你对齐口径，不替你选公司。</strong><br>没有本地真实价格数据时，它不会编造“市场均价”。</div></div>');
    html.push('<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn secondary" href="#/archive">看我的档案</a></div>');
    html.push('</div>');
    return html.join('');
  }

  function collabMessages() {
    var messages = [];
    if (state.nodes.some(function (n) { return n.status === 'submitted'; })) messages.push({ dot: 'teal', text: '<b>工长</b> 提交了「水电改造」的验收资料。', time: '今天 10:26' });
    if (state.nodes.some(function (n) { return n.status === 'accepted'; })) messages.push({ dot: 'gray', text: '<b>你</b> 通过了「水电改造」验收，并生成了责任记录。', time: '刚刚' });
    if (pendingRequirements().length) messages.push({ dot: 'gold', text: '<b>家人</b> 加入了项目，并提出了一条新需求。', time: '今天 09:15' });
    if (state.project.baselineDirty) messages.push({ dot: 'teal', text: '有新的需求已确认，<b>生成需求基线 v' + (state.project.baselineVersion + 1) + '</b> 后设计师才能看到。', time: '刚刚' });
    if (state.quotes.reference) messages.push({ dot: 'gold', text: '你把 <b>' + esc((state.quotes.list.filter(function (q) { return q.id === state.quotes.reference; })[0] || {}).name || '') + '</b> 标记为参考报价。', time: '刚刚' });
    messages.push({ dot: 'gray', text: '<b>家人</b> 加入项目，成为共决家人。', time: '11月16日' });
    messages.push({ dot: 'gray', text: '<b>设计师</b> 提交了平面布置方案 v2。', time: '11月28日' });
    return messages;
  }

  function renderCollab() {
    var tasks = pendingTasks();
    var tab = ui.collabTab === 'messages' ? 'messages' : 'todo';
    var html = [];
    html.push('<div class="page">');
    html.push(brandTopline());
    html.push(pageHeading('一起把这件事做成', '协同', '只有与你有关的事，才会出现在这里。'));
    html.push('<div class="segmented"><button class="' + (tab === 'todo' ? 'active' : '') + '" type="button" data-action="setCollabTab" data-tab="todo">待我处理 · ' + tasks.length + '</button><button class="' + (tab === 'messages' ? 'active' : '') + '" type="button" data-action="setCollabTab" data-tab="messages">消息</button></div>');
    if (tab === 'todo') {
      if (tasks.length) {
        html.push('<div class="task-list">' + tasks.map(function (t) { return '<a class="task-card" href="' + t.href + '"><span class="task-icon ' + (t.kind === 'node' ? 'teal' : t.kind === 'req' ? 'coral' : '') + '">' + icon(t.icon) + '</span><div class="task-main"><div class="task-title">' + esc(t.title) + '</div><div class="task-desc">' + esc(t.desc) + '</div></div>' + icon('chevron', 'task-arrow') + '</a>'; }).join('') + '</div>');
      } else {
        html.push('<div class="empty-state"><span class="empty-icon">' + icon('check') + '</span><strong>今天的待办都处理完了</strong><p>可以记一笔新的进展，或者去看看已经归档的证据。</p></div>');
      }
    } else {
      html.push('<div class="msg-list">' + collabMessages().map(function (m) { return '<div class="msg-item"><span class="msg-dot ' + m.dot + '"></span><div class="msg-text">' + m.text + '</div><span class="msg-time">' + m.time + '</span></div>'; }).join('') + '</div>');
    }
    html.push('<div class="section-label"><span>参与这场装修的人</span><a class="link" href="#/members">管理授权</a></div>');
    html.push('<a class="row-item" href="#/members"><span class="row-icon">' + icon('users') + '</span><div class="row-main"><div class="row-title">成员与授权</div><div class="row-sub">林溪、家人、设计师、工长、水电工 · 5 位</div></div><span class="row-end">' + icon('chevron') + '</span></a>');
    html.push('<div class="callout teal">' + icon('eyeOff') + '<div><strong>看不到，不等于不存在。</strong><br>设计师看不到其他方案和后续施工；工人负责自己节点，但能看清全部已确认图纸。每次邀请前都可以预览“对方视角”。</div></div>');
    html.push('</div>');
    return html.join('');
  }

  function renderMembers() {
    var members = [
      { name: '林溪', role: '主账号 / 业主', avatar: '', ico: 'crown', scope: '全部项目记录 · 成员管理 · 发布 · 导出', expiry: '项目生命周期', owner: true },
      { name: '家人', role: '共决家人', avatar: 'terracotta', scope: '需求墙 · 验收节点 · 预算摘要', expiry: '到项目结束 · 可随时移除' },
      { name: '设计师', role: '设计师 · 独立', avatar: 'plum', scope: '需求基线 v1 · 自己的设计任务与成果', expiry: '设计确认后 7 天 · 可续期' },
      { name: '工长', role: '工长', avatar: 'blue', scope: '全部已确认图纸 · 施工节点 · 验收进度', expiry: '节点通过后 7 天 · 可续期' },
      { name: '水电工', role: '工人 · 水电工', avatar: 'olive', scope: '负责「水电改造」节点 · 可看全部已确认图纸', expiry: '验收通过后 7 天' }
    ];
    var cards = members.map(function (m) {
      return '<div class="member-card"><span class="avatar ' + (m.avatar || '') + '">' + esc(m.name.charAt(0)) + '</span><div class="member-main"><div class="member-name-line"><span class="member-name">' + m.name + '</span>' + (m.owner ? '<span class="owner-crown">' + icon('crown') + '</span>' : '') + '<span class="member-role">' + m.role + '</span></div><div class="member-scope">' + m.scope + '</div><div class="member-expiry">' + m.expiry + '</div></div></div>';
    }).join('');
    return [
      '<div class="subpage">',
        subTopRow('#/collab', '成员与授权', '<a class="small-link" href="#/invite">' + icon('plus') + ' 邀请</a>'),
        pageHeading('', '每个人，<br>只看到该看的那一部分', '不是把人拉进同一个群，而是把不同范围的事交给不同的人。'),
        cards,
        '<div class="callout teal">' + icon('lock') + '<div><strong>设计师默认只看到“现在”。</strong><br>设计确认后，权限会自动转为只读。需要施工配合时，你再单独开放对应节点。</div></div>',
        '<div class="callout gold">' + icon('eye') + '<div><strong>邀请前，先看一遍“对方视角”。</strong><br>你会看到对方能看到什么、哪些字段会被打码，再确认生成邀请卡。</div></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/collab">返回协同</a><a class="btn primary" href="#/invite">邀请一位协作者' + icon('arrowRight') + '</a></div>',
      '</div>'
    ].join('');
  }

  function renderInvitePage() {
    var role = inviteRoles[ui.inviteRole] ? ui.inviteRole : 'worker';
    var r = inviteRoles[role];
    var choices = Object.keys(inviteRoles).map(function (k) { var it = inviteRoles[k]; return '<button class="role-choice ' + (k === role ? 'active' : '') + '" type="button" data-action="setInviteRole" data-role="' + k + '"><span class="role-glyph">' + icon(it.glyph) + '</span><span><strong>' + it.label + '</strong><small>' + it.short + '</small></span></button>'; }).join('');
    var sees = r.sees.map(function (x) { return '<div class="scope-line">' + x + '</div>'; }).join('');
    var hides = r.hides.map(function (x) { return '<div class="scope-line">' + x + '</div>'; }).join('');
    var html = [];
    html.push('<div class="subpage" style="padding-bottom:0">');
    html.push(subTopRow('#/members', '邀请成员', '<span class="pill outline">只看范围预览</span>'));
    html.push(pageHeading('', '邀请一位协作者', '先看对方会看到什么，再决定把哪个节点交给谁。'));
    html.push('<div class="role-grid">' + choices + '</div>');
    var scopeTitle = role === 'worker' ? '“我把这一件做好，也看得清全部图纸。”' : role === 'contractor' ? '“把施工范围看全，把该留的记录留好。”' : role === 'designer' ? '“我只做设计，也只看到设计这一部分。”' : role === 'co_owner' ? '“一起做决定，但只看你允许的那一部分。”' : '“只交付自己的材料，也只看自己的记录。”';
    html.push('<div class="scope-preview"><div class="eyebrow">对方视角预览 · ' + r.label + '</div><div class="scope-title">' + scopeTitle + '</div><div class="scope-sub">' + r.desc + '</div><div class="scope-block sees"><div class="scope-block-title">' + icon('eye') + ' 能看到</div>' + sees + '</div><div class="scope-block hides"><div class="scope-block-title">' + icon('lock') + ' 不能看到</div>' + hides + '</div><div class="invite-rule"><span class="pill outline">有效期 · ' + r.valid + '</span><span class="pill ' + (r.approve ? 'gold' : 'green') + '">' + r.rule + '</span></div></div>');
    if (ui.inviteGenerated) html.push('<div class="invite-ticket"><div class="ticket-title">邀请卡已生成（原型演示，不会真的发送）</div><div class="ticket-code">J8K2 · 9WQ4</div><div class="ticket-note">正式版会生成微信转发卡片 / 小程序码，并把这位成员显示在“待确认加入”里。</div><div class="inline-actions"><button class="btn secondary small" type="button" data-action="copyInvite">' + icon('copy') + ' 复制邀请文案</button></div></div>');
    html.push('<div class="invite-footer"><a class="btn secondary" href="#/invite/preview/' + role + '">' + icon('eye') + ' 看对方视角</a><button class="btn primary" type="button" data-action="generateInvite">' + (ui.inviteGenerated ? '重新生成' : '生成邀请卡') + '</button></div>');
    html.push('</div>');
    return html.join('');
  }

  function renderInvitePreview(roleKey) {
    var roleKey2 = inviteRoles[roleKey] ? roleKey : 'worker';
    var r = inviteRoles[roleKey2];
    var taskMap = {
      co_owner: { tag: '共决家人 · 需求与验收', title: '需求墙里，有你参与的决定', desc: '2 条待确认需求 · 你可以确认需求，但不能管理成员。', pill: '可参与' },
      designer: { tag: '设计任务 · 只看到自己的', title: '平面布置方案 v2', desc: '需求基线 v1 · 量房资料 · 交接说明', pill: '待提交' },
      contractor: { tag: '施工任务 · 已确认图纸全开放', title: '水电改造 + 防水工程', desc: '全部已确认设计图纸 4 张 · 当前分配 2 个节点', pill: '2 个节点' },
      worker: { tag: '水电改造 · 单节点', title: '水电改造', desc: '全部已确认设计图纸 4 张 · 验收要点 4 项 · 现场照片 2 张', pill: '待提交' },
      supplier: { tag: '材料交付 · 只看自己的', title: '客厅地砖 · 主卫防水涂料', desc: '2 条材料记录 · 只包含你的交付内容', pill: '2 项' }
    };
    var t = taskMap[roleKey2];
    var hides = r.hides.map(function (x) { return '<div class="scope-line">' + x + '</div>'; }).join('');
    var drawingLink = (roleKey2 === 'worker' || roleKey2 === 'contractor') ? '<a class="btn secondary full" style="margin-top:12px" href="#/drawings">' + icon('file') + ' 查看全部已确认图纸（高清可放大）</a>' : '';
    return [
      '<div class="subpage">',
        subTopRow('#/invite', '对方视角预览 · ' + r.label, '<span class="pill outline">只读</span>'),
        '<div class="preview-banner">' + icon('info') + ' 这是主号设置完授权后，对方会看到的第一屏。你看不到的范围，对方也看不到。</div>',
        '<div class="preview-tile"><div class="eyebrow">你被邀请参与</div><div class="big">' + esc(state.project.name) + '</div><div class="sub">林溪 邀请你，以「' + r.label + '」的身份加入。</div></div>',
        '<div class="preview-task"><div class="mini-tag">' + t.tag + '</div><h3>' + t.title + '</h3><p>' + t.desc + '</p><span class="pill ' + (t.pill === '待提交' ? 'gold' : 'green') + '">' + t.pill + '</span></div>',
        drawingLink,
        '<div class="preview-hidden lock-list"><b>' + icon('lock') + ' 这些内容对你隐藏</b>' + hides + '</div>',
        '<div class="invite-rule"><span class="pill outline">有效期 · ' + r.valid + '</span><span class="pill gold">' + r.rule + '</span></div>',
        '<div class="inline-actions"><a class="btn secondary" href="#/invite">返回调整范围</a></div>',
      '</div>'
    ].join('');
  }

  function renderReport() {
    var r = state.report;
    var mep = nodeById('mep');
    var statusText = mep.status === 'accepted' ? '水电改造通过验收，生成了责任记录。' : mep.status === 'rectify' ? '水电改造退回整改，等待补充证据。' : '工长提交了水电改造验收。';
    var mepDate = mep.status === 'accepted' ? '12月27日 · 今天' : '12月27日 · 今天';
    var people = [
      { name: '林溪', role: '业主 / 主账号', avatar: '', cls: '' },
      { name: '家人', role: '共决家人', avatar: 'terracotta', cls: 'terracotta' },
      { name: '设计师', role: '设计师', avatar: 'plum', cls: 'plum' },
      { name: '工长', role: '工长', avatar: 'blue', cls: 'blue' },
      { name: '水电工', role: '水电工', avatar: 'olive', cls: 'olive' }
    ];
    var peopleHtml = people.map(function (p) { return '<span class="report-person"><span class="avatar sm ' + p.cls + '">' + p.name.charAt(0) + '</span>' + p.name + '<small>' + p.role + '</small></span>'; }).join('');
    var html = [];
    html.push('<div class="subpage">');
    html.push('<div class="report-head"><div class="left"><a class="icon-btn plain" href="#/journey" aria-label="返回旅程">' + icon('arrowLeft') + '</a><div><div class="sub-kicker">第 9 阶段 · 完工汇报</div><div style="font-size:calc(11px * var(--font-scale));color:var(--muted);margin-top:2px">由你决定，公开哪一部分</div></div></div><span class="pill ' + (r.published ? 'green' : 'outline') + '">' + (r.published ? '已发布' : '草稿') + '</span></div>');
    html.push('<div class="section-label"><span>公开设置</span><span class="side">默认不公开花费与参与人</span></div>');
    html.push('<div class="toggle-panel"><button class="toggle-row" type="button" data-action="toggleReport" data-key="showCost" style="width:100%;text-align:left"><span class="toggle-label"><b>花费记录</b><small>' + (r.showCost ? '正在显示已记录支出的汇总。' : '默认隐藏。开启后只显示汇总数字，不含发票与合同。') + '</small></span><span class="switch ' + (r.showCost ? 'on' : '') + '" aria-hidden="true"></span></button><button class="toggle-row" type="button" data-action="toggleReport" data-key="showPeople" style="width:100%;text-align:left"><span class="toggle-label"><b>参与人</b><small>' + (r.showPeople ? '正在显示参与这个家的家人和协作者。' : '默认隐藏。开启后显示名字与角色，不显示电话与头像照片。') + '</small></span><span class="switch ' + (r.showPeople ? 'on' : '') + '" aria-hidden="true"></span></button></div>');
    html.push('<div class="report-cover">' + photoTag('cover', '完工后的客厅示意', 'report-hero') + '<div class="report-cover-body"><div class="report-cover-kicker">HOME JOURNAL · WUTONGLI</div><h2>' + esc(state.project.name) + '</h2><div class="report-cover-meta"><span>' + esc(state.project.city) + '</span><span class="dot-sep"></span><span>' + esc(state.project.area) + '㎡</span><span class="dot-sep"></span><span>资料更新 ' + (state.project.updatedAt || '2026.12.27') + '</span></div><div class="report-cover-note">从收房第一页，到把日子慢慢搬进来。这是我们的新家，也是我们一起做成的一件事。</div></div></div>');
    html.push('<div class="report-section"><h3>01 · 我的新家</h3><p class="report-caption">从客厅的第一束光，到每一个被认真收好的角落。</p><div class="report-gallery">' + photoTag('cover', '客厅') + photoTag('window', '窗边') + photoTag('plan', '平面方案') + '</div></div>');
    html.push('<div class="report-section"><h3>02 · 装修时间线</h3><ul class="report-timeline"><li><b>11月10日</b>收房第一页：给新家留下一张照片。</li><li><b>11月21日</b>需求基线 v' + state.project.baselineVersion + ' 确认。</li><li><b>11月28日</b>平面布置方案 v2 确认。</li><li><b>' + mepDate + '</b>' + statusText + '</li></ul></div>');
    if (r.showCost) html.push('<div class="report-section"><h3>03 · 花费记录</h3><p class="report-caption">只显示业主选择公开的汇总数字。</p><div class="report-amount">¥62,800<small>已记录支出</small></div><p class="report-caption">截至 2026 年 12 月。数据来自业主的档案记录，不代表最终结算。</p></div>');
    else html.push('<p class="report-hidden-note">花费记录已隐藏 · 这份报告不会包含任何费用信息。</p>');
    if (r.showPeople) html.push('<div class="report-section"><h3>03 · 参与这个家的人</h3><p class="report-caption">他们各自做了自己擅长的那一部分。</p><div class="report-people">' + peopleHtml + '</div></div>');
    else html.push('<p class="report-hidden-note">参与人已隐藏 · 这份报告不会显示名字或角色。</p>');
    html.push('<div class="publish-panel"><div class="publish-title">' + (r.published ? '这份报告已发布' : '准备好分享了吗？') + '</div><p>访客只能看到上面已经开启的内容。默认不包含精确地址、手机号、合同原文与原始账单。</p>');
    if (r.published) html.push('<div class="share-box"><div class="label">只读链接（原型示例）</div><div class="share-link">' + esc(r.link) + '</div><div class="inline-actions"><button class="btn secondary" type="button" data-action="copyReportLink">' + icon('copy') + ' 复制链接</button><button class="btn ghost" type="button" data-action="unpublishReport">撤回发布</button></div></div>');
    else html.push('<div class="inline-actions"><button class="btn primary full" type="button" data-action="publishReport">' + icon('link') + ' 发布只读链接</button></div>');
    html.push('<div class="footer-note" style="margin-top:11px">' + icon('shield') + '<span>发布前隐私检查：未发现精确地址与手机号</span></div></div>');
    html.push('</div>');
    return html.join('');
  }

  function renderWarranty() {
    var html = [];
    html.push('<div class="subpage">');
    html.push(subTopRow('#/journey', '第 10 阶段 · 入住维保', '<span class="pill outline">长期</span>'));
    html.push(pageHeading('', '入住维保', '装修会结束，责任不应该跟着结束。'));
    if (state.warranties.length) {
      html.push('<div class="callout gold">' + icon('clock') + '<div><strong>正式保修期从竣工验收合格日起算。</strong><br>先在这里登记责任主体和范围，等竣工验收后再开始倒计时。</div></div>');
      html.push('<div class="section-label"><span>保修 / 责任记录</span><span class="side">' + state.warranties.length + ' 条</span></div>');
      html.push('<div class="row-list">' + state.warranties.map(function (w) { return '<div class="row-item"><span class="row-icon gold">' + icon('shield') + '</span><div class="row-main"><div class="row-title">' + esc(w.title) + '</div><div class="row-sub">责任方：' + esc(w.party) + ' · ' + esc(w.basis) + '</div><div class="row-sub">' + esc(w.start) + '</div></div><span class="pill gold">待起算</span></div>'; }).join('') + '</div>');
      html.push('<div class="callout teal">' + icon('info') + '<div><strong>独立设计师、独立工人和材料商的责任，按合同与厂家承诺登记。</strong><br>不把装修企业的法定保修期限直接套到每个人身上。</div></div>');
    } else {
      html.push('<div class="empty-state"><span class="empty-icon">' + icon('heart') + '</span><strong>还没有保修 / 责任记录</strong><p>验收通过第一个施工节点后，这里会开始积累责任记录。真正的保修倒计时，会从竣工验收合格日开始。</p></div>');
      html.push('<div class="inline-actions"><a class="btn secondary" href="#/journey">回到旅程</a><a class="btn primary" href="#/node/mep">去验收水电</a></div>');
    }
    html.push('</div>');
    return html.join('');
  }

  function renderMe() {
    var acceptedNodes = state.nodes.filter(function (n) { return n.status === 'accepted'; }).length;
    var membersCount = 5;
    return [
      '<div class="page">',
        brandTopline(),
        pageHeading('个人项目空间', '我的', '这是属于你的新家档案。'),
        '<div class="profile-card"><span class="avatar lg">林</span><div class="profile-main"><div class="profile-name">林溪</div><div class="profile-role">' + esc(state.project.name) + ' · 主账号（项目拥有者）</div><div style="margin-top:5px"><span class="pill outline">个人体验中 · 未连接微信</span></div></div></div>',
        '<div class="stat-grid"><div class="stat"><b>' + state.records.length + '</b><span>条记录</span></div><div class="stat"><b>' + membersCount + '</b><span>位成员</span></div><div class="stat"><b>' + acceptedNodes + '</b><span>个节点通过</span></div></div>',
        '<div class="section-label"><span>项目与管理</span></div>',
        '<div class="menu-card">',
          '<a class="menu-row" href="#/members"><span class="menu-icon">' + icon('users') + '</span><span class="menu-text"><b>成员与授权</b><small>5 位成员 · 每个人只看到该看的那一部分</small></span>' + icon('chevron', 'chev') + '</a>',
          '<a class="menu-row" href="#/archive"><span class="menu-icon">' + icon('file') + '</span><span class="menu-text"><b>我的档案</b><small>照片、文件、文字和它们关联的节点</small></span>' + icon('chevron', 'chev') + '</a>',
          '<a class="menu-row" href="#/report"><span class="menu-icon">' + icon('sparkle') + '</span><span class="menu-text"><b>完工汇报</b><small>预览一下：公开哪些内容由你决定</small></span>' + icon('chevron', 'chev') + '</a>',
          '<a class="menu-row" href="#/welcome"><span class="menu-icon">' + icon('home') + '</span><span class="menu-text"><b>欢迎页</b><small>回到开始的地方</small></span>' + icon('chevron', 'chev') + '</a>',
          '<button class="menu-row" type="button" data-action="toggleCare" aria-pressed="' + (state.careMode ? 'true' : 'false') + '"><span class="menu-icon">' + icon('eye') + '</span><span class="menu-text"><b>关怀模式<em class="care-state">' + (state.careMode ? '已开启' : '未开启') + '</em></b><small>全站文字放大一档，更适合年长家人 / 工人</small></span><span class="care-switch' + (state.careMode ? ' on' : '') + '"></span></button>',
          '<button class="menu-row danger" type="button" data-action="resetPrototype"><span class="menu-icon">' + icon('refresh') + '</span><span class="menu-text"><b>重置演示数据</b><small>回到初始状态，重新体验一遍</small></span>' + icon('chevron', 'chev') + '</button>',
        '</div>',
        '<div class="about-card"><h3>关于这个网页原型</h3><p>它不需要微信账号，所有内容都只保存在当前浏览器里，不会上传服务器。正式版将按产品说明书接入微信登录、手机号验证、服务端鉴权、可靠电子签名与文件存储。</p><p style="margin-top:7px"><strong>数据状态：</strong>这是脱敏公开试用版。项目、人物、金额、合同和图纸均为虚构示例，不会上传到服务器；所有内容只保存在你的浏览器。图纸确认记录也是演示样例，不是电子签名。</p><p style="margin-top:4px">原型版本 v0.7 · 2026.12.27</p></div>',
        '<div class="footer-note" style="margin-top:18px">' + icon('heart') + '<span>愿你把新家，一步步记成自己想要的样子。</span></div>',
      '</div>'
    ].join('');
  }

  function getDrawings() {
    if (window.REAL_DRAWINGS && window.REAL_DRAWINGS.length) return window.REAL_DRAWINGS;
    return [
      { id: 'plan', title: '平面布置图', version: 'v2', date: '11月28日', photo: 'plan', note: '依据需求基线 v1 · 设计师：设计师' },
      { id: 'elec', title: '水电点位图', version: 'v1', date: '12月4日', photo: 'mep', note: '全屋 14 个点位、线径与回路' },
      { id: 'water', title: '防水范围图', version: 'v1', date: '12月4日', photo: 'waterproof', note: '厨房、卫生间、阳台防水范围与高度' },
      { id: 'render', title: '客厅效果图', version: 'v1', date: '12月4日', photo: 'cover', note: '最终采用效果 · 施工以施工图为准' }
    ];
  }
  function drawingCover(d) { return (d.pages && d.pages[0]) ? d.pages[0] : window.SAMPLE_PHOTOS[d.photo]; }

  function renderDrawings() {
    var items = getDrawings();
    var totalPages = 0; items.forEach(function (d) { totalPages += d.pageCount || (d.pages ? d.pages.length : 1); });
    var grid = items.map(function (d) {
      return '<button class="drawing-card" type="button" data-action="openViewer" data-id="' + d.id + '"><img class="drawing-thumb" src="' + drawingCover(d) + '" alt="' + esc(d.title) + '"><div class="drawing-info"><h2 class="drawing-title">' + esc(d.title) + '</h2><div class="drawing-meta">' + esc(d.version || '') + ' · 已确认 · ' + esc(d.date || '') + '<br>' + (d.pageCount || 1) + ' 页 · 高清原页</div><div class="drawing-open">' + icon('eye') + ' 点击放大查看 ' + icon('chevron') + '</div></div></button>';
    }).join('');
    var ackSample = state.drawingAcks && state.drawingAcks[items[0].id];
    var ackSummary = ackSample ? '<div class="drawing-ackline">' + icon('shield') + '<span><b>确认记录</b> · ' + esc(ackSample.by) + ' · ' + esc(ackSample.at) + ' · ' + items.length + ' 份 / ' + totalPages + ' 页</span><span class="ack-chip">原型记录</span></div>' : '';
    return [
      '<div class="subpage drawing-page ' + (ui.workerLarge ? 'big-font' : '') + '">',
        '<div class="sub-top"><div class="left"><button class="icon-btn plain" type="button" data-action="back" aria-label="返回">' + icon('arrowLeft') + '</button><span class="sub-kicker">工人视角 · 已确认图纸</span></div><button class="big-font-btn ' + (ui.workerLarge ? 'on' : '') + '" type="button" data-action="toggleBigFont">' + icon('eye') + '<span>' + (ui.workerLarge ? '大字已开启' : '大字模式') + '</span></button></div>',
        '<div class="drawing-hero"><div class="eyebrow">施工图纸 · 全部已确认版本 · 只读</div><h1>全套图纸，<br>都看得清。</h1><p>水电工，' + esc(state.project.name) + ' 的 ' + items.length + ' 份已确认设计图纸，共 ' + totalPages + ' 页，都在这里。高清原页可放大到 300%；未确认草稿、报价和合同不会出现。</p><div class="hero-badge-row"><span class="hero-badge">' + items.length + ' 份 · ' + totalPages + ' 页</span><span class="hero-badge">高清原页</span><span class="hero-badge">最大放大 300%</span></div></div>',
        ackSummary,
        '<div class="section-label"><span>已确认施工图纸</span><span class="side">点击任意一份，逐页放大查看</span></div>',
        '<div class="drawing-grid">' + grid + '</div>',
        '<div class="drawing-note">' + icon('info') + '<div><strong>看不清，就放大。</strong><br>点击任意一份进入高清查看器，逐页翻阅；可用 − / + 放大到 300%，拖动查看细节。眼睛吃力时，打开右上角“大字模式”，按钮和文字会一起变大。</div></div>',
        '<div class="footer-note">' + icon('lock') + '<span>只显示业主确认并采用的图纸版本 · 高清原页 · 只读</span></div>',
      '</div>'
    ].join('');
  }

  function renderViewerLayer() {
    var d = getDrawings().filter(function (x) { return x.id === ui.viewer; })[0];
    if (!d) return '';
    var pages = d.pages && d.pages.length ? d.pages : [window.SAMPLE_PHOTOS[d.photo]];
    var pi = Math.max(0, Math.min(pages.length - 1, ui.viewerPage || 0));
    var z = ui.viewerZoom || 1;
    var pct = Math.round(z * 100);
    var pager = pages.length > 1 ? '<button type="button" data-action="viewerPrev" aria-label="上一页"' + (pi === 0 ? ' disabled' : '') + '>' + icon('arrowLeft') + '</button><button type="button" data-action="viewerNext" aria-label="下一页"' + (pi === pages.length - 1 ? ' disabled' : '') + '>' + icon('chevron') + '</button>' : '';
    var sourceLink = d.source ? '<a class="viewer-source" href="' + encodeURI(d.source) + '" target="_blank" rel="noopener">打开原 PDF ' + icon('external') + '</a>' : '';
    var ack = state.drawingAcks && state.drawingAcks[d.id];
    var ackBar = ack ? '<div class="viewer-ack">' + icon('shield') + '<span><b>已确认施工依据</b> · ' + esc(ack.by) + ' · ' + esc(ack.at) + ' · <span class="ack-code">' + esc(ack.id) + '</span></span><span class="ack-chip">原型记录</span></div>' : '';
    return '<div class="viewer-layer" role="dialog" aria-modal="true" aria-label="高清图纸查看器">' +
      '<div class="viewer-head"><div><div class="sub-kicker">已确认图纸 · 高清原页</div><h2>' + esc(d.title) + '</h2><p>' + esc(d.version + ' · ' + d.note) + '</p></div><button class="viewer-close" type="button" data-action="closeViewer" aria-label="关闭">' + icon('x') + '</button></div>' +
      '<div class="viewer-pagebar"><span class="viewer-count">第 ' + (pi + 1) + ' / ' + pages.length + ' 页</span><div class="viewer-page-actions">' + pager + sourceLink + '</div></div>' +
      ackBar +
      '<div class="viewer-stage" id="viewerStage"><img src="' + pages[pi] + '" alt="' + esc(d.title) + ' 第 ' + (pi + 1) + ' 页" draggable="false" style="width:' + pct + '%;max-width:none"></div>' +
      '<div class="viewer-controls"><div class="viewer-zoom"><button type="button" data-action="zoomOut" aria-label="缩小">−</button><span class="zoom-level">' + pct + '%</span><button type="button" data-action="zoomIn" aria-label="放大">+</button></div><div class="viewer-hint"><b>原 PDF 逐页渲染 · 放大不糊</b>放大后可按住拖拽查看细节</div></div>' +
    '</div>';
  }

  function celebrateHtml() {
    var c = ui.celebrate || {};
    return '<div class="celebrate-layer" role="dialog" aria-modal="true" aria-label="验收通过">' +
      '<div class="celebrate-card"><span class="celebrate-spark s1"></span><span class="celebrate-spark s2"></span><span class="celebrate-spark s3"></span><span class="celebrate-spark s4"></span>' +
      '<div class="celebrate-orb">' + icon('check') + '</div><div class="eyebrow">又完成了一步</div><h2>' + esc(c.title || '验收已通过') + '</h2><p>' + esc(c.text || '这一节点已经有了一份可回看的验收快照。') + '</p>' +
      '<button class="btn primary full" type="button" data-action="dismissCelebrate">继续</button><a class="btn ghost full" href="#/warranty">去看责任记录</a></div>' +
    '</div>';
  }

  function fileById(id) { return (window.REAL_FILES || []).filter(function (f) { return f.id === id; })[0]; }
  function fileGroupOf(f) { return (f.kind === 'doc' || f.kind === 'slides') ? 'doc' : f.kind; }
  function fileKindIcon(kind) { return ({ pdf: 'file', image: 'image', video: 'play', cad: 'cad', model: 'box', sheet: 'table', doc: 'file', slides: 'grid' })[kind] || 'file'; }
  function fileSizeLabel(n) { n = Number(n) || 0; if (n >= 1073741824) return (n / 1073741824).toFixed(2) + ' GB'; if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB'; if (n >= 1024) return Math.round(n / 1024) + ' KB'; return n + ' B'; }
  function fileCanPreview(f) { return ['pdf', 'image', 'video'].indexOf(f.kind) >= 0; }
  function drawingByFileId(id) { return (window.REAL_DRAWINGS || []).filter(function (d) { return d.fileId === id; })[0]; }
  function fileApp(f) { return (window.REAL_FILE_KINDS && window.REAL_FILE_KINDS.apps && window.REAL_FILE_KINDS.apps[f.kind]) || '系统默认应用'; }

  function fileRowHtml(f) {
    var thumb = f.preview ? '<img src="' + f.preview + '" alt="">' : '<span class="file-type-icon">' + icon(fileKindIcon(f.kind)) + '</span>';
    return '<button class="file-row" type="button" data-action="openFile" data-id="' + f.id + '"><span class="file-row-thumb t-' + f.kind + '">' + thumb + '</span><span class="file-row-main"><span class="file-row-name">' + esc(f.short) + '</span><span class="file-row-meta">' + esc(f.note || f.sub) + ' · ' + fileSizeLabel(f.size) + (f.isOld ? ' · 旧版' : '') + '</span></span><span class="file-type-pill t-' + f.kind + '">' + esc(f.label) + '</span><span class="file-row-chev">' + icon('chevron') + '</span></button>';
  }

  function renderFiles() {
    var files = window.REAL_FILES || [];
    var rp = window.REAL_PROJECT || {};
    if (!files.length) return '<div class="subpage">' + subTopRow('#/archive', '演示文件库') + '<div class="empty-state"><span class="empty-icon">' + icon('folder') + '</span><strong>公开演示版没有真实文件</strong><p>回到旅程，用示例项目体验完整流程。</p></div></div>';
    var drawings = getDrawings();
    var totalPages = drawings.reduce(function (n, d) { return n + (d.pageCount || (d.pages ? d.pages.length : 1)); }, 0);
    var previewCount = files.filter(fileCanPreview).length;
    var filters = [{ id: 'all', label: '全部' }, { id: 'pdf', label: 'PDF' }, { id: 'cad', label: 'CAD' }, { id: 'video', label: '视频' }, { id: 'sheet', label: '表格' }, { id: 'model', label: '模型' }, { id: 'image', label: '图片' }, { id: 'doc', label: '文档' }];
    var active = ui.fileFilter || 'all';
    var countOf = function (id) { return id === 'all' ? files.length : files.filter(function (f) { return fileGroupOf(f) === id; }).length; };
    var chips = filters.map(function (f) { return '<button class="filter-chip file-chip ' + (active === f.id ? 'active' : '') + '" type="button" data-action="setFileFilter" data-filter="' + f.id + '">' + f.label + '<span>' + countOf(f.id) + '</span></button>'; }).join('');
    var visible = files.filter(function (f) { return active === 'all' || fileGroupOf(f) === active; });
    var groupsOrder = ['方案图纸', '施工文件', '项目报价', '合同票据', '项目资料'];
    var groups = groupsOrder.map(function (g) {
      var arr = visible.filter(function (f) { return f.cat === g; });
      if (!arr.length) return '';
      return '<div class="file-group"><div class="file-group-head"><h3>' + g + '</h3><span>' + arr.length + ' 个</span></div>' + arr.map(fileRowHtml).join('') + '</div>';
    }).join('');
    if (!groups) groups = '<div class="file-empty">' + icon('folder') + '<span>这个分类里没有文件。</span></div>';
    var dwgs = drawings.map(function (d) { return '<button class="file-dwg" type="button" data-action="openViewer" data-id="' + d.id + '"><img src="' + drawingCover(d) + '" alt="' + esc(d.title) + '"><span class="file-dwg-cap"><b>' + esc(d.title) + '</b><small>' + d.pageCount + ' 页 · ' + esc(d.date) + '</small></span><span class="file-dwg-badge">已确认</span></button>'; }).join('');
    return [
      '<div class="subpage file-page">',
        subTopRow('#/archive', '真实项目 · 文件库', '<span class="pill outline">v0.7 · REAL FILES</span>'),
        '<div class="file-hero">',
          '<div class="file-hero-copy"><div class="eyebrow">DEMO FILES</div><h1>示例项目<br>文件库</h1><p>演示数据 · ' + files.length + ' 个文件</p></div>',
          '<div class="file-orb"><b>' + files.length + '</b><span>个文件</span><small>' + drawings.length + ' 份图纸</small></div>',
          '<div class="file-hero-chips"><span>' + totalPages + ' 页已确认图纸</span><span>' + previewCount + ' 个可在线预览</span><span>' + (files.length - previewCount) + ' 个交接给专业应用</span></div>',
        '</div>',
        '<div class="section-head"><h2>已确认设计图纸</h2><span class="side">' + drawings.length + ' 份 · ' + totalPages + ' 页</span></div>',
        '<div class="file-dwg-strip">' + dwgs + '</div>',
        '<div class="file-inline-link"><a href="#/drawings">' + icon('eye') + ' 进入工人大字看图模式 ' + icon('chevron') + '</a></div>',
        '<div class="section-head"><h2>全部文件</h2><span class="side">' + visible.length + ' / ' + files.length + ' 个</span></div>',
        '<div class="file-filters">' + chips + '</div>',
        groups,
        '<div class="file-source-note">' + icon('lock') + '<span>演示版不含任何真实项目文件或个人信息。</span></div>',
        '<div class="footer-note">' + icon('info') + '<span>PDF / 图片 / 视频可在原型内看；CAD、SketchUp、表格、文档走「其他应用打开」的交接接口。</span></div>',
      '</div>'
    ].join('');
  }

  function renderFileModal() {
    var f = fileById(ui.fileId);
    if (!f) return '';
    var app = fileApp(f);
    var drawing = drawingByFileId(f.id);
    var preview = '';
    if (f.kind === 'pdf' && f.preview) preview = '<img class="file-modal-img" src="' + f.preview + '" alt="' + esc(f.short) + ' 首页预览">';
    else if (f.kind === 'image' && f.preview) preview = '<img class="file-modal-img contain" src="' + f.preview + '" alt="' + esc(f.short) + '">';
    else if (f.kind === 'video' && f.proxy) preview = '<video class="file-modal-video" controls playsinline preload="metadata" poster="' + f.preview + '" src="' + f.proxy + '"></video><div class="file-proxy-note">' + icon('info') + ' 原型内播放 540p 代理，原片 486.9 MB · 2:15</div>';
    else preview = '<div class="file-modal-art t-' + f.kind + '">' + icon(fileKindIcon(f.kind)) + '<b>' + esc(f.label) + '</b><span>' + esc(String(f.ext || '').replace('.', '').toUpperCase()) + '</span></div>';
    var hintMap = {
      cad: 'CAD 图纸需要专业看图软件打开。这里已经把「交给外部应用」的入口留好——正式版点击后把原文件交给 CAD 看图王（或你设置的默认 CAD 应用）。',
      model: 'SketchUp 模型需要 SketchUp 或 SketchUp Viewer 打开，本原型不内置 3D 引擎。点击后正式版将调用系统文件交接接口。',
      sheet: '表格建议交给 WPS / Excel 打开，保留公式和原始格式。',
      doc: '合同等文档建议交给 WPS / Word 打开，保留原排版与签章信息。',
      slides: '演示文稿建议交给 WPS 演示 / PowerPoint 打开。',
      video: '这是原视频的 540p 代理预览；也支持交给系统播放器或 VLC。'
    };
    var hint = hintMap[f.kind] || ('这个格式由「' + app + '」处理。');
    var actions = [];
    if (drawing) actions.push('<button class="btn primary full" type="button" data-action="openViewer" data-id="' + drawing.id + '">' + icon('eye') + ' 进入高清逐页查看器 · ' + drawing.pageCount + ' 页</button>');
    if (f.bundle) actions.push('<a class="btn ' + (drawing ? 'secondary' : 'primary') + ' full" href="' + encodeURI(f.bundle) + '" target="_blank" rel="noopener">' + icon('external') + ' 打开原文件</a>');
    else if (f.proxy) actions.push('<a class="btn secondary full" href="' + f.proxy + '" target="_blank" rel="noopener">' + icon('play') + ' 在新窗口播放代理</a>');
    actions.push('<button class="btn secondary full" type="button" data-action="externalOpen" data-id="' + f.id + '">' + icon('external') + ' 用 ' + esc(app) + ' 打开</button>');
    var bundleNote = f.bundled ? '' : '<div class="file-unbundled">' + icon('info') + '<span>原文件 ' + fileSizeLabel(f.size) + ' 未随原型包复制（太大）。下面保留了真实路径，正式版可直接交给外部应用。</span></div>';
    return '<div class="file-layer" role="dialog" aria-modal="true" aria-label="文件详情">' +
      '<div class="file-layer-backdrop" data-action="closeFile"></div>' +
      '<div class="file-sheet">' +
        '<div class="file-sheet-head"><div><div class="sub-kicker">文件 · ' + esc(f.label) + '</div><h2>' + esc(f.short) + '</h2></div><button class="file-sheet-close" type="button" data-action="closeFile" aria-label="关闭">' + icon('x') + '</button></div>' +
        '<div class="file-sheet-body">' +
          preview +
          '<div class="file-detail-line"><span>' + esc(f.note || f.short) + '</span><span>' + fileSizeLabel(f.size) + '</span></div>' +
          '<div class="file-detail-meta">' + esc(String(f.date || '').replace(/-/g, '.')) + (f.pageCount ? ' · ' + f.pageCount + ' 页' : '') + ' · ' + esc(f.sub) + '</div>' +
          '<div class="file-hint">' + icon('info') + '<span>' + esc(hint) + '</span></div>' +
          bundleNote +
          (f.kind === 'cad' || f.kind === 'model' || f.kind === 'sheet' || f.kind === 'doc' || f.kind === 'slides' ? '<div class="file-handoff-note">' + icon('link') + '<span>已预留外部打开接口：正式版接到 <b>系统分享 / URL Scheme / 云 CAD 查看器</b>。这里是入口和交接界面，网页原型不会真的唤起外部 App。</span></div>' : '') +
          '<div class="file-source-path">' + icon('folder') + '<span>' + esc(f.rel) + '</span></div>' +
          '<div class="file-actions">' + actions.join('') + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function handoffExternal(f) {
    var app = fileApp(f);
    if (typeof window.REAL_EXTERNAL_OPEN === 'function') {
      try { window.REAL_EXTERNAL_OPEN(f); return; } catch (e) {}
    }
    showToast('已模拟交给「' + app + '」打开 · 原型不真的唤起外部 App');
  }

  function updateFirstPhotoUi() {
    var img = document.getElementById('firstPhotoImg');
    var empty = document.getElementById('firstPhotoEmpty');
    if (!img || !empty) return;
    if (ui.firstPhoto) { img.src = window.SAMPLE_PHOTOS[ui.firstPhoto]; img.classList.remove('hidden'); empty.classList.add('hidden'); }
    else { img.classList.add('hidden'); empty.classList.remove('hidden'); }
  }
  function updateFirstDocUi() {
    var chip = document.getElementById('firstDoc');
    if (!chip) return;
    chip.classList.toggle('on', !!ui.firstDoc);
    chip.innerHTML = icon('file') + '<span>' + (ui.firstDoc ? '已放入示例：收房资料.pdf' : '有收房文件？也放一份进来') + '</span>';
  }
  function showToast(msg) {
    var host = document.getElementById('toast-root');
    if (!host) return;
    host.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { var h = document.getElementById('toast-root'); if (h) h.innerHTML = ''; }, 2800);
  }
  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(okMsg); }, function () { showToast('复制失败，请手动选中文本复制'); });
    } else { showToast('当前浏览器不支持自动复制，请手动选中文本'); }
  }
  function flashRender(msg) { ui.flash = msg; saveState(); render({ preserveScroll: true }); }

  function handleClick(e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    var n;
    switch (action) {
      case 'startNew': state = seedState(); state.onboardingDone = false; saveState(); ui = baseUi(); go('/start'); break;
      case 'viewDemo': state = seedState(); state.onboardingDone = true; saveState(); ui = baseUi(); go('/journey', '示例项目已打开，点开每一步看看'); break;
      case 'setStart': ui.startMode = el.getAttribute('data-mode') || 'handover'; render({ preserveScroll: true }); break;
      case 'addFirstPhoto': ui.firstPhoto = 'window'; updateFirstPhotoUi(); break;
      case 'fillFirstExample': var ta = document.getElementById('firstNote'); if (ta) ta.value = '今天收房了。站在客厅里，光比想象中好。'; ui.firstPhoto = 'window'; ui.firstDoc = true; updateFirstPhotoUi(); updateFirstDocUi(); break;
      case 'addFirstDoc': ui.firstDoc = !ui.firstDoc; updateFirstDocUi(); break;
      case 'skipFirst': state.onboardingDone = true; saveState(); go('/journey', '已进入新家档案，第一页随时可以补'); break;
      case 'openQuick': ui.sheet = 'quick'; ui.quickPhoto = null; render({ preserveScroll: true }); break;
      case 'closeSheet': ui.sheet = null; render({ preserveScroll: true }); break;
      case 'pickQuickPhoto': ui.quickPhoto = el.getAttribute('data-photo'); Array.prototype.forEach.call(document.querySelectorAll('.photo-pick'), function (b) { b.classList.toggle('selected', b.getAttribute('data-photo') === ui.quickPhoto); }); break;
      case 'approveNode': n = nodeById(id); if (n && n.status === 'submitted') { n.status = 'accepted'; n.acceptedAt = '刚刚'; var wtitle = n.id === 'waterproof' ? '防水工程 · 防渗漏责任' : n.id === 'mep' ? '水电改造 · 隐蔽工程' : n.title + ' · 质量责任'; if (!state.warranties.some(function (w) { return w.nodeId === id; })) { state.warranties.push({ id: 'warranty_' + id, nodeId: id, title: wtitle, party: '工长', basis: n.id === 'waterproof' ? '法定提示：5 年' : '法定提示：2 年', start: '待竣工验收日起算', note: '节点通过后先登记责任，待竣工验收合格日确定后起算。' }); } saveState(); ui.rejectOpen = false; ui.rejectTarget = null; ui.flash = null; ui.celebrate = { title: n.title + ' · 验收通过', text: '这一节点已经有了一份可回看的验收快照。责任记录也已放入入住维保。' }; render({ preserveScroll: true }); } break;
      case 'showReject': ui.rejectOpen = true; ui.rejectTarget = id; render({ preserveScroll: true }); break;
      case 'cancelReject': ui.rejectOpen = false; ui.rejectTarget = null; render({ preserveScroll: true }); break;
      case 'resubmitNode': n = nodeById(id); if (n) { n.status = 'submitted'; n.rectifyReason = ''; n.submittedAt = '刚刚'; flashRender('工长已补充证据并重新提交'); } break;
      case 'reopenNode': n = nodeById(id); if (n) { n.status = 'submitted'; delete n.acceptedAt; state.warranties = state.warranties.filter(function (w) { return w.nodeId !== id; }); flashRender('已重新打开该节点（演示）'); } break;
      case 'demoSubmitNode': n = nodeById(id); if (n && n.status === 'doing') { n.status = 'submitted'; n.submittedAt = '刚刚'; n.by = n.by || '工长'; n.evidence = n.evidence || (n.id === 'waterproof' ? ['waterproof'] : []); flashRender('已提交验收（演示），等待主号确认'); } break;
      case 'acceptReq': (function () { var r = state.requirements.filter(function (x) { return x.id === id; })[0]; if (r && r.status === 'pending') { r.status = 'accepted'; state.project.baselineDirty = true; flashRender('已纳入需求 · 生成新基线后设计师才能看到'); } })(); break;
      case 'deferReq': (function () { var r = state.requirements.filter(function (x) { return x.id === id; })[0]; if (r && r.status === 'pending') { r.status = 'deferred'; flashRender('已先放一放，不会进入需求基线'); } })(); break;
      case 'generateBaseline': if (state.project.baselineDirty) { state.project.baselineVersion += 1; state.project.baselineDirty = false; flashRender('需求基线 v' + state.project.baselineVersion + ' 已生成，设计师将看到这一版'); } break;
      case 'toggleAi': ui.aiOpen = !ui.aiOpen; render({ preserveScroll: true }); break;
      case 'openAddReq': ui.addReqOpen = true; render({ preserveScroll: true, focus: '#reqTitle' }); break;
      case 'cancelAddReq': ui.addReqOpen = false; render({ preserveScroll: true }); break;
      case 'setArchiveFilter': ui.archiveFilter = el.getAttribute('data-filter') || 'all'; render({ preserveScroll: true }); break;
      case 'setCollabTab': ui.collabTab = el.getAttribute('data-tab') || 'todo'; render({ preserveScroll: true }); break;
      case 'markReference': state.quotes.reference = id; flashRender('已标记为参考报价 · 不代表平台推荐或中标签约'); break;
      case 'toggleIssue': (function () { var d = state.quotes.differences.filter(function (x) { return x.id === id; })[0]; if (d) { d.resolved = !d.resolved; flashRender(d.resolved ? '已标记为已核实' : '已恢复为待核实'); } })(); break;
      case 'restoreIssues': state.quotes.differences.forEach(function (d) { d.resolved = false; }); flashRender('已恢复演示中的待核实项'); break;
      case 'toggleReport': (function () { var key = el.getAttribute('data-key'); if (key === 'showCost' || key === 'showPeople') { state.report[key] = !state.report[key]; saveState(); render({ preserveScroll: true }); } })(); break;
      case 'publishReport': state.report.published = true; flashRender('只读链接已生成（原型示例）'); break;
      case 'unpublishReport': state.report.published = false; flashRender('已撤回，原链接立即失效（演示）'); break;
      case 'copyReportLink': copyText(state.report.link, '链接已复制（原型示例）'); break;
      case 'setInviteRole': ui.inviteRole = el.getAttribute('data-role') || 'worker'; ui.inviteGenerated = false; render({ preserveScroll: true }); break;
      case 'generateInvite': ui.inviteGenerated = true; render({ preserveScroll: true }); break;
      case 'copyInvite': (function () { var rr = inviteRoles[ui.inviteRole] || inviteRoles.worker; copyText('「家的底稿」邀请你以「' + rr.label + '」身份参与「' + state.project.name + '」。http://127.0.0.1:8787/#/invite/preview/' + ui.inviteRole, '邀请文案已复制（原型示例）'); })(); break;
      case 'openViewer': ui.viewer = id; ui.viewerZoom = 1; ui.viewerPage = 0; render({ preserveScroll: true }); break;
      case 'closeViewer': ui.viewer = null; ui.viewerZoom = 1; ui.viewerPage = 0; render({ preserveScroll: true }); break;
      case 'zoomIn': ui.viewerZoom = Math.min(3, Math.round((ui.viewerZoom + 0.5) * 10) / 10); render({ preserveScroll: true }); break;
      case 'zoomOut': ui.viewerZoom = Math.max(1, Math.round((ui.viewerZoom - 0.5) * 10) / 10); render({ preserveScroll: true }); break;
      case 'viewerNext': (function () { if (!ui.viewer) return; var dv = getDrawings().filter(function (x) { return x.id === ui.viewer; })[0]; var pgs = dv && dv.pages ? dv.pages.length : 1; if ((ui.viewerPage || 0) < pgs - 1) { ui.viewerPage = (ui.viewerPage || 0) + 1; ui.viewerZoom = 1; render({ preserveScroll: true }); } })(); break;
      case 'viewerPrev': (function () { if (!ui.viewer) return; if ((ui.viewerPage || 0) > 0) { ui.viewerPage = (ui.viewerPage || 0) - 1; ui.viewerZoom = 1; render({ preserveScroll: true }); } })(); break;
      case 'openFile': ui.fileId = id; render({ preserveScroll: true }); break;
      case 'closeFile': ui.fileId = null; render({ preserveScroll: true }); break;
      case 'setFileFilter': ui.fileFilter = el.getAttribute('data-filter') || 'all'; ui.fileId = null; render({ preserveScroll: true }); break;
      case 'externalOpen': (function () { var f = fileById(id); if (f) handoffExternal(f); })(); break;
      case 'toggleBigFont': ui.workerLarge = !ui.workerLarge; render({ preserveScroll: true }); break;
      case 'toggleCare': state.careMode = !state.careMode; saveState(); ui.flash = state.careMode ? '关怀模式已开启 · 全站文字放大一档' : '关怀模式已关闭'; render({ preserveScroll: true }); break;
      case 'dismissCelebrate': ui.celebrate = null; render({ preserveScroll: true }); break;
      case 'back': if (history.length > 1) history.back(); else go('/journey'); break;
      case 'resetPrototype': if (confirm('重置后，当前所有演示数据会恢复到初始状态。继续吗？')) { try { localStorage.removeItem(LS_KEY); } catch (err) {} state = seedState(); ui = baseUi(); saveState(); go('/welcome', '已重置演示数据'); } break;
      default: break;
    }
  }

  function handleSubmit(e) {
    var form = e.target.closest ? e.target.closest('form[data-form]') : null;
    if (!form) return;
    e.preventDefault();
    var kind = form.getAttribute('data-form');
    var fd = new FormData(form);
    var name, city, area, note, title, nodeId, n;
    if (kind === 'createProject') {
      name = String(fd.get('name') || '').trim(); city = String(fd.get('city') || '').trim(); area = parseFloat(String(fd.get('area') || ''));
      if (name.length < 2) { showToast('先给项目起一个 2 个字以上的名字'); return; }
      if (!isFinite(area) || area < 0 || area > 2000) { showToast('面积请填 0—2000 之间的数字'); return; }
      state.project.name = name; state.project.city = city || '未填写'; state.project.area = area; state.project.startMode = ui.startMode; state.onboardingDone = true; saveState();
      var modeName = { plan: '准备装修', planning: '准备装修', renovating: '正在装修', done: '已完工补档' }[ui.startMode] || '';
      if (ui.startMode === 'handover') go('/first'); else go('/journey', modeName ? '已从「' + modeName + '」开始记录' : '已进入新家档案');
      return;
    }
    if (kind === 'first') {
      note = String(fd.get('note') || '').trim();
      if (!note && !ui.firstPhoto && !ui.firstDoc) { showToast('先写一句，或放一张今天的照片'); return; }
      state.records.unshift({ id: 'r' + Date.now(), type: ui.firstPhoto ? 'photo' : 'note', title: '收房第一页', body: note || '今天收房，先从这里开始记录。', photo: ui.firstPhoto || null, by: '林溪', byRole: '主账号', byAvatar: 'gold', date: '刚刚', stage: 'handover', stageTitle: '收房', node: null });
      state.onboardingDone = true; saveState(); ui.firstPhoto = null; ui.firstDoc = false; go('/journey', '第一页已存入 · 接下来可以慢慢补'); return;
    }
    if (kind === 'quickRecord') {
      title = String(fd.get('title') || '').trim(); note = String(fd.get('note') || '').trim(); nodeId = String(fd.get('node') || '');
      if (!title && !note && !ui.quickPhoto) { showToast('写点什么，或选一张示例照片'); return; }
      title = title || (note ? note.slice(0, 16) : '刚刚记下的一张照片');
      var nd = nodeById(nodeId);
      state.records.unshift({ id: 'r' + Date.now(), type: ui.quickPhoto ? 'photo' : 'note', title: title, body: note || '没有补充文字，先把这一刻留下来。', photo: ui.quickPhoto || null, by: '林溪', byRole: '主账号', byAvatar: 'gold', date: '刚刚', stage: nd ? 'construction' : 'other', stageTitle: nd ? '施工' : '随手记', node: nd ? nd.id : null });
      ui.sheet = null; ui.quickPhoto = null; saveState(); var wasQuick = '已存入档案 · 只在被授权的范围内可见'; ui.flash = wasQuick; render({ preserveScroll: true }); return;
    }
    if (kind === 'addReq') {
      title = String(fd.get('title') || '').trim(); note = String(fd.get('note') || '').trim();
      if (title.length < 2) { showToast('先写一下想要什么'); return; }
      var cat = String(fd.get('category') || '其他'); var pri = String(fd.get('priority') || '最好有');
      state.requirements.unshift({ id: 'req' + Date.now(), title: title, desc: note || '来自家人的新想法，等待主号确认。', by: '林溪', avatar: '', status: 'pending', tag: cat, priority: pri, room: '全屋', date: '刚刚' });
      ui.addReqOpen = false; saveState(); ui.flash = '已提交一条新想法，等待主号确认'; render({ preserveScroll: true }); return;
    }
    if (kind === 'rejectNode') {
      note = String(fd.get('reason') || '').trim(); n = nodeById(form.getAttribute('data-id'));
      if (!note) { showToast('请写明要退回整改的原因'); return; }
      if (n) { n.status = 'rectify'; n.rectifyReason = note; ui.rejectOpen = false; ui.rejectTarget = null; saveState(); ui.flash = '已退回整改 · 对方会收到提醒'; render({ preserveScroll: true }); } return;
    }
  }

  function bindViewerPan() {
    var stage = document.getElementById('viewerStage');
    if (!stage) return;
    var dragging = false, pointerId = null, startX = 0, startY = 0, startLeft = 0, startTop = 0;
    function overflows() { return stage.scrollWidth > stage.clientWidth + 1 || stage.scrollHeight > stage.clientHeight + 1; }
    function refreshCursor() { stage.classList.toggle('pan-enabled', overflows()); }
    function down(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (!overflows()) return;
      dragging = true; pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; startLeft = stage.scrollLeft; startTop = stage.scrollTop;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(pointerId); } catch (err) {}
      e.preventDefault();
    }
    function move(e) {
      if (!dragging || e.pointerId !== pointerId) return;
      stage.scrollLeft = startLeft - (e.clientX - startX);
      stage.scrollTop = startTop - (e.clientY - startY);
      e.preventDefault();
    }
    function up(e) {
      if (!dragging) return;
      dragging = false; pointerId = null; stage.classList.remove('is-dragging');
      try { stage.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('lostpointercapture', up);
    var img = stage.querySelector('img');
    if (img) { if (img.complete) refreshCursor(); else img.addEventListener('load', refreshCursor, { once: true }); }
    refreshCursor();
  }

  function render(options) {
    options = options || {};
    var oldScreen = document.getElementById('screen');
    var prevY = oldScreen ? oldScreen.scrollTop : 0;
    var route = getRoute();
    var root = route.parts[0] || 'welcome';
    if (!state.onboardingDone && ['welcome', 'start', 'create', 'first'].indexOf(root) === -1) { state.onboardingDone = true; saveState(); }
    var same = route.path === lastPath;
    app.innerHTML = buildShell(route);
    var screen = document.getElementById('screen');
    if (screen) screen.scrollTop = (options.preserveScroll && same) ? prevY : 0;
    lastPath = route.path;
    if (ui.viewer) bindViewerPan();
    if (options.focus) { var input = document.querySelector(options.focus); if (input) setTimeout(function () { input.focus(); }, 60); }
    if (ui.flash) { var msg = ui.flash; ui.flash = null; setTimeout(function () { showToast(msg); }, 30); }
  }

  window.addEventListener('hashchange', function () {
    ui.sheet = null; ui.rejectOpen = false; ui.rejectTarget = null; ui.aiOpen = false; ui.addReqOpen = false; ui.inviteGenerated = false; ui.firstPhoto = null; ui.firstDoc = false; ui.quickPhoto = null; ui.collabTab = 'todo'; ui.archiveFilter = 'all'; ui.viewer = null; ui.viewerZoom = 1; ui.viewerPage = 0; ui.workerLarge = false; ui.celebrate = null; ui.fileFilter = 'all'; ui.fileId = null;
    render();
  });
  document.addEventListener('click', handleClick);
  document.addEventListener('submit', handleSubmit);

  if (!location.hash) history.replaceState(null, '', '#/' + (state.onboardingDone ? 'journey' : 'welcome'));
  render();
})();