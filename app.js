// ============ Base Data ============
const platforms = [
  { key:'xiaohongshu', name:'小红书', icon:'📕', color:'#fe2c55' },
  { key:'tieba', name:'贴吧', icon:'📋', color:'#4f6ef7' },
  { key:'douyin', name:'抖音', icon:'🎵', color:'#161823' },
  { key:'zhanguo', name:'掌火', icon:'🔥', color:'#f5a623' },
  { key:'weibo', name:'微博', icon:'🐦', color:'#ff4d4f' },
];
const sentimentTypes = { positive:'正面', neutral:'中性', negative:'负面' };

// Dashboard feed data
const mockComments = [
  { id:1, platform:'tieba', user:'枪神小明', content:'新版本的武器平衡做得不错，AK手感回来了！', sentiment:'positive', heat:85, time:'2026-04-08 15:32' },
  { id:2, platform:'weibo', user:'游戏达人Leo', content:'排位赛外挂越来越多了，举报了一堆都没用', sentiment:'negative', heat:95, time:'2026-04-08 15:28' },
  { id:3, platform:'douyin', user:'炫酷小哥', content:'昨天直播抽到新英雄级了！特效太帅了吧', sentiment:'positive', heat:72, time:'2026-04-08 15:20' },
  { id:4, platform:'xiaohongshu', user:'萌新一号', content:'刚入坑CF手游，感觉挑战模式挺有意思的', sentiment:'neutral', heat:30, time:'2026-04-08 15:15' },
  { id:5, platform:'zhanguo', user:'怒火玩家', content:'更新之后闪退了三次！红米K80根本没法玩！', sentiment:'negative', heat:92, time:'2026-04-08 15:10' },
  { id:6, platform:'weibo', user:'CF老兵2008', content:'新版本的怀旧地图做得真不错，怀念网吧岁月', sentiment:'positive', heat:65, time:'2026-04-08 15:05' },
  { id:7, platform:'zhanguo', user:'技术宅阿杰', content:'建议增加训练场中的弹道显示功能', sentiment:'neutral', heat:48, time:'2026-04-08 14:58' },
  { id:8, platform:'douyin', user:'电竞女孩', content:'端游更新后延迟特别高，卡成PPT了', sentiment:'negative', heat:88, time:'2026-04-08 14:50' },
];

// ============ Tag Data (文档: 内容标签管理) ============
const riskLevels = { high:'高风险', medium:'中风险', low:'低风险' };
const riskColors = { high:'#f56c6c', medium:'#e6a23c', low:'#67c23a' };
const riskBg = { high:'#fef0f0', medium:'#fdf6ec', low:'#f0f9eb' };

const mockTags = [
  { id:1,  name:'负面-严重舆情事件', risk:'high', action:'推送企微 + 人工处理', pushRule:'立即推送至企微群 @全体运营', handler:'张运营', hits:56, status:'active', time:'2026-03-01' },
  { id:2,  name:'负面-吐槽游戏BUG',  risk:'high', action:'推送企微 + AI回复安抚', pushRule:'推送至技术组企微群', handler:'李技术', hits:87, status:'active', time:'2026-03-01' },
  { id:3,  name:'负面-吐槽游戏商业化', risk:'high', action:'推送企微 + 内容沉底', pushRule:'推送至商业化组企微群', handler:'王策划', hits:42, status:'active', time:'2026-03-05' },
  { id:4,  name:'负面-吐槽游戏玩法', risk:'medium', action:'AI回复安抚', pushRule:'每日汇总推送', handler:'赵运营', hits:134, status:'active', time:'2026-03-01' },
  { id:5,  name:'负面-拉踩竞品',     risk:'medium', action:'内容沉底 + 标记', pushRule:'每日汇总推送', handler:'赵运营', hits:67, status:'active', time:'2026-03-10' },
  { id:6,  name:'负面-外挂投诉',     risk:'high', action:'推送企微 + 封禁关联账号', pushRule:'实时推送至安全组', handler:'孙安全', hits:98, status:'active', time:'2026-03-01' },
  { id:7,  name:'负面-充值纠纷',     risk:'high', action:'推送企微 + 人工介入', pushRule:'实时推送至客服组', handler:'钱客服', hits:34, status:'active', time:'2026-03-12' },
  { id:8,  name:'负面-设备兼容问题',  risk:'medium', action:'AI回复 + 收集设备信息', pushRule:'每日汇总推送至技术组', handler:'李技术', hits:76, status:'active', time:'2026-03-15' },
  { id:9,  name:'正面-版本好评',     risk:'low', action:'标记 + 素材收集', pushRule:'每周汇总', handler:'周PR', hits:210, status:'active', time:'2026-03-01' },
  { id:10, name:'中性-功能建议',     risk:'low', action:'标记 + 需求池录入', pushRule:'每周汇总', handler:'王策划', hits:156, status:'active', time:'2026-03-01' },
  { id:11, name:'负面-社区氛围恶化',  risk:'high', action:'批量沉底 + 禁言', pushRule:'实时推送至社区组', handler:'张运营', hits:23, status:'disabled', time:'2026-03-20' },
  { id:12, name:'负面-技术问题未解决', risk:'medium', action:'AI回复安抚 + 工单跟进', pushRule:'每日汇总推送', handler:'李技术', hits:45, status:'disabled', time:'2026-04-01' },
];

// ============ Trigger Data (文档: 分级处罚记录) ============
const actionTypes = { delete:'删除', sink:'沉底', mute:'禁言', ban:'封禁', withdraw:'撤回' };
const actionColors = { delete:'#f56c6c', sink:'#e6a23c', mute:'#909399', ban:'#7c3aed', withdraw:'#4f6ef7' };
const processTypes = { auto:'自动处理', manual:'人工处理', pending:'待处理' };

const mockTriggers = [
  { id:1,  content:'这游戏就是垃圾，策划全家***，我要投诉到底！', platform:'zhanguo', tag:'负面-严重舆情事件', action:'delete', process:'auto', handler:'系统', time:'2026-04-08 15:30' },
  { id:2,  content:'iQOO手机玩CF闪退，投稿被吞，卡顿严重，什么垃圾优化', platform:'tieba', tag:'负面-设备兼容问题', action:'sink', process:'auto', handler:'系统', time:'2026-04-08 15:25' },
  { id:3,  content:'蔷薇之约被回收+S2延期，运营你们是不是不想干了？', platform:'zhanguo', tag:'负面-严重舆情事件', action:'sink', process:'manual', handler:'张运营', time:'2026-04-08 15:20' },
  { id:4,  content:'典韦超标争议，手搓vs陀螺仪对立，买号查成分', platform:'tieba', tag:'负面-社区氛围恶化', action:'sink', process:'auto', handler:'系统', time:'2026-04-08 15:15' },
  { id:5,  content:'外挂太多了，透视自瞄满天飞，排位没法打', platform:'douyin', tag:'负面-外挂投诉', action:'withdraw', process:'manual', handler:'孙安全', time:'2026-04-08 15:10' },
  { id:6,  content:'充了648钻石没到账，客服排不上，差评！', platform:'zhanguo', tag:'负面-充值纠纷', action:'sink', process:'pending', handler:'—', time:'2026-04-08 15:05' },
  { id:7,  content:'高仿武器充斥竞技场，武器多样性问题严重', platform:'tieba', tag:'负面-吐槽游戏玩法', action:'sink', process:'auto', handler:'系统', time:'2026-04-08 14:55' },
  { id:8,  content:'xxx链接 色情广告内容...', platform:'zhanguo', tag:'负面-严重舆情事件', action:'delete', process:'auto', handler:'系统', time:'2026-04-08 14:50' },
  { id:9,  content:'开除大飞已成日常，策划信誉危机常态化', platform:'douyin', tag:'负面-吐槽游戏商业化', action:'sink', process:'manual', handler:'王策划', time:'2026-04-08 14:45' },
  { id:10, content:'新皮肤398但特效缩水，跟宣传视频不一样', platform:'xiaohongshu', tag:'负面-吐槽游戏商业化', action:'sink', process:'pending', handler:'—', time:'2026-04-08 14:40' },
  { id:11, content:'键盘乱码刷屏内容 asdfjkl;qwerty...', platform:'zhanguo', tag:'负面-社区氛围恶化', action:'delete', process:'auto', handler:'系统', time:'2026-04-08 14:35' },
  { id:12, content:'匹配机制太差了，黄金遇枪王，差评卸载', platform:'tieba', tag:'负面-吐槽游戏玩法', action:'sink', process:'auto', handler:'系统', time:'2026-04-08 14:30' },
  { id:13, content:'这个赛季排位环境好差，组队全是演员', platform:'zhanguo', tag:'负面-吐槽游戏玩法', action:'mute', process:'pending', handler:'—', time:'2026-04-08 14:25' },
  { id:14, content:'代练广告 + 引流微信号 联系方式...', platform:'zhanguo', tag:'负面-严重舆情事件', action:'ban', process:'auto', handler:'系统', time:'2026-04-08 14:20' },
  { id:15, content:'维护4小时只补10钻石，别的游戏都是几十连抽', platform:'weibo', tag:'负面-吐槽游戏商业化', action:'sink', process:'manual', handler:'赵运营', time:'2026-04-08 14:15' },
];

// ============ Bot Data (文档: 评论机器人管理) ============
const mockBots = [
  { id:1, name:'暖心客服-小穗', persona:'温柔耐心的客服姐姐，善于倾听和安抚情绪，用亲切的语气回应玩家不满', targetTags:['负面-吐槽游戏BUG','负面-设备兼容问题','负面-技术问题未解决'], platforms:['tieba','douyin','xiaohongshu'], style:'亲切温暖', replyExample:'亲爱的玩家您好~ 非常理解您遇到的问题带来的不便，我们技术团队已经在紧急排查中，预计很快就能修复哦！有任何问题随时找我 ❤️', todayReplies:42, successRate:82, status:'running' },
  { id:2, name:'硬核玩家-老K', persona:'资深CF老玩家，了解游戏机制和历史，用玩家视角交流，不打官腔', targetTags:['负面-吐槽游戏玩法','负面-拉踩竞品'], platforms:['tieba','zhanguo'], style:'老玩家视角', replyExample:'兄弟我也是08年开始玩的老枪民了，你说的匹配问题确实存在，不过这赛季调了算法，高段位体验好了不少，可以再试试看', todayReplies:38, successRate:76, status:'running' },
  { id:3, name:'官方发言人-小C', persona:'官方口吻但不生硬，传递正式信息和解决方案，适用于严肃问题回复', targetTags:['负面-充值纠纷','负面-严重舆情事件'], platforms:['weibo','xiaohongshu'], style:'官方正式', replyExample:'感谢您的反馈。关于充值未到账的问题，请提供您的游戏UID和交易截图，我们将在24小时内为您优先处理。客服热线：400-xxx-xxxx', todayReplies:28, successRate:71, status:'running' },
  { id:4, name:'话题引导-小火', persona:'活泼开朗的社区达人，擅长转移话题和引导正面讨论，化解争议氛围', targetTags:['负面-社区氛围恶化','负面-拉踩竞品'], platforms:['zhanguo','douyin'], style:'活泼引导', replyExample:'哈哈大家别吵啦~ 说到武器平衡，你们觉得这次新出的M4改版怎么样？我试了下感觉压枪手感变丝滑了！有没有人一起开黑测试下 🎮', todayReplies:35, successRate:80, status:'running' },
  { id:5, name:'数据分析-小D', persona:'理性客观的数据分析风格，用数据和事实回应质疑', targetTags:['负面-吐槽游戏商业化'], platforms:['tieba'], style:'数据理性', replyExample:'关于定价问题，我查了下数据：本赛季通行证性价比是历史最高的，98元包含3把永久武器+2套时装。跟上赛季对比确实加量了', todayReplies:13, successRate:68, status:'paused' },
  { id:6, name:'舆论平扫-小S', persona:'大范围舆论平扫模式，快速回复大量负面评论，降低负面声量占比', targetTags:['负面-吐槽游戏玩法','负面-吐槽游戏BUG','负面-设备兼容问题'], platforms:['douyin','xiaohongshu','weibo'], style:'快速安抚', replyExample:'收到反馈！这个问题已经同步给开发团队了，下个版本会优先修复，感谢理解 🙏', todayReplies:0, successRate:0, status:'paused' },
];

const botReplyLog = [
  { bot:'暖心客服-小穗', platform:'tieba', user:'怒火玩家', original:'闪退三次了！优化能不能上点心！', reply:'亲爱的玩家您好~ 闪退问题我们已经收到很多反馈了，技术团队在加急修复中！可以先试试清理缓存重启看看，如果还是不行帮您提交工单哦 ❤️', time:'15:12', sentiment:'negative', tag:'负面-设备兼容问题' },
  { bot:'硬核玩家-老K', platform:'zhanguo', user:'退游用户001', original:'匹配太差了，黄金遇枪王', reply:'兄弟我懂你的感受，之前我也被虐过。不过现在有个窍门：尽量避开晚8-10点高峰期打排位，那个时间段高手扎堆。另外双排比单排匹配合理多了，找个稳定队友试试', time:'15:08', sentiment:'negative', tag:'负面-吐槽游戏玩法' },
  { bot:'官方发言人-小C', platform:'weibo', user:'维权玩家联盟', original:'充了648没收到钻石，客服排不上！', reply:'您好，非常抱歉给您带来不便。请私信我您的游戏UID、充值订单号和支付截图，我们将为您开通优先处理通道，确保48小时内解决。', time:'14:55', sentiment:'negative', tag:'负面-充值纠纷' },
  { bot:'话题引导-小火', platform:'zhanguo', user:'争议用户B', original:'手搓vs陀螺仪又吵起来了', reply:'哈哈这个话题永远吵不完的啦！其实各有各的好，我认识的大神两种操作都有。不如聊聊你们觉得哪把枪最需要调整？我投AK一票 🔫', time:'14:50', sentiment:'neutral', tag:'负面-社区氛围恶化' },
  { bot:'暖心客服-小穗', platform:'douyin', user:'电竞女孩', original:'延迟200ms+，卡成PPT', reply:'姐妹我也遇到过这种情况！建议试试：①关闭后台应用 ②切换到5G/WiFi ③游戏内设置里把画质降一档。如果还是卡的话私信我帮你看看是不是服务器的问题哦~', time:'14:42', sentiment:'negative', tag:'负面-设备兼容问题' },
  { bot:'硬核玩家-老K', platform:'tieba', user:'吐槽玩家C', original:'武器平衡一塌糊涂，高仿满地跑', reply:'确实有些武器数据需要调，不过上次更新AK和M4的改动方向是对的。建议去训练场测测新数据，有些枪改完手感变化挺大的，可能有惊喜', time:'14:35', sentiment:'negative', tag:'负面-吐槽游戏玩法' },
];

// ============ Navigation ============
function switchPage(page) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelector('.nav-item[data-page="' + page + '"]').classList.add('active');
  const titles = { dashboard:'数据概览', tags:'标签管理', triggers:'处罚管理', bots:'评论机器人' };
  document.getElementById('breadcrumb-text').textContent = titles[page] || page;
}

// ============ Toast & Modal ============
function showToast(type, msg) {
  const c = document.getElementById('toastContainer');
  const icons = { success:'✅', error:'❌', info:'ℹ️' };
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = (icons[type]||'') + ' ' + msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
}

function openModal(title, bodyHtml, footerHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalFooter').innerHTML = footerHtml || '';
  document.getElementById('modalOverlay').classList.add('show');
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('show'); }

// ============ Dashboard Charts ============
function renderTrendChart() {
  const svg = document.getElementById('trendChart');
  const data = { labels:['4/2','4/3','4/4','4/5','4/6','4/7','4/8'], positive:[380,420,350,480,390,450,420], neutral:[320,300,340,280,310,350,340], negative:[180,220,250,200,280,240,260] };
  const W=700,H=200,pX=50,pY=20,cW=W-pX*2,cH=H-pY*2,maxV=500;
  const toX=i=>pX+(i/(data.labels.length-1))*cW, toY=v=>pY+cH-(v/maxV)*cH;
  let html = '';
  for(let i=0;i<=5;i++){const y=pY+(i/5)*cH;html+=`<line x1="${pX}" y1="${y}" x2="${W-pX}" y2="${y}" stroke="#f0f0f0"/><text x="${pX-8}" y="${y+4}" text-anchor="end" font-size="11" fill="#999">${Math.round(maxV-(i/5)*maxV)}</text>`;}
  data.labels.forEach((l,i)=>{html+=`<text x="${toX(i)}" y="${H-2}" text-anchor="middle" font-size="11" fill="#999">${l}</text>`;});
  [{vals:data.positive,color:'#67c23a',name:'正面'},{vals:data.neutral,color:'#909399',name:'中性'},{vals:data.negative,color:'#f56c6c',name:'负面'}].forEach((s,si)=>{
    const pts=s.vals.map((v,i)=>`${toX(i)},${toY(v)}`).join(' ');
    html+=`<polygon points="${toX(0)},${toY(0)} ${pts} ${toX(s.vals.length-1)},${toY(0)}" fill="${s.color}" opacity="0.08"/>`;
    html+=`<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    s.vals.forEach((v,i)=>{html+=`<circle cx="${toX(i)}" cy="${toY(v)}" r="4" fill="#fff" stroke="${s.color}" stroke-width="2.5"/>`;});
    html+=`<rect x="${pX+si*80}" y="2" width="14" height="3" rx="1.5" fill="${s.color}"/><text x="${pX+si*80+18}" y="7" font-size="11" fill="#666">${s.name}</text>`;
  });
  svg.innerHTML = html;
}

function renderDonutChart() {
  const el = document.getElementById('donutChart');
  el.style.background = 'conic-gradient(#67c23a 0deg 151.2deg,#909399 151.2deg 277.2deg,#f56c6c 277.2deg 342deg,#e6a23c 342deg 360deg)';
  el.innerHTML = '<div class="donut-center"><div class="donut-center-value">3,847</div><div class="donut-center-label">总评论数</div></div>';
}

function renderPlatformChart() {
  const c = document.getElementById('platformChart');
  const d = [{name:'掌火',value:1420,color:'#f5a623'},{name:'贴吧',value:980,color:'#4f6ef7'},{name:'抖音',value:720,color:'#161823'},{name:'小红书',value:427,color:'#fe2c55'},{name:'微博',value:300,color:'#ff4d4f'}];
  const mx = Math.max(...d.map(x=>x.value));
  c.innerHTML = d.map(x=>`<div class="chart-bar-group"><div style="font-size:12px;font-weight:600;">${x.value}</div><div class="chart-bar" style="height:${Math.max(20,(x.value/mx)*200)}px;background:${x.color};"></div><div class="chart-bar-label">${x.name}</div></div>`).join('');
}

function renderFeed() {
  const el = document.getElementById('feedList');
  const colors = { positive:'#67c23a', neutral:'#909399', negative:'#f56c6c' };
  el.innerHTML = mockComments.map(c=>{const p=platforms.find(x=>x.key===c.platform);return `<div class="feed-item"><div class="feed-dot" style="background:${colors[c.sentiment]}"></div><div class="feed-content"><div class="feed-text">${c.content}</div><div class="feed-meta"><span>${p?p.icon:''} ${p?p.name:''}</span><span>@${c.user}</span><span>${c.time.split(' ')[1]}</span></div></div></div>`;}).join('');
}
function refreshFeed() { showToast('success','实时动态已刷新'); renderFeed(); }

// ============ Tags (标签管理 - 卡片配置) ============
let filteredTags = [...mockTags];

function renderTagCards() {
  const container = document.getElementById('tagCardList');
  // 按风险等级分组：高 → 中 → 低
  const groups = [
    { key:'high', label:'🔴 高风险标签', desc:'触发后实时推送至企微群，并@相关处理人' },
    { key:'medium', label:'🟡 中风险标签', desc:'每日汇总推送，AI自动安抚或标记跟进' },
    { key:'low', label:'🟢 低风险标签', desc:'每周汇总归档，标记后录入素材库或需求池' },
  ];

  container.innerHTML = groups.map(g => {
    const tags = filteredTags.filter(t => t.risk === g.key);
    if (tags.length === 0) return '';
    return `
      <div style="margin-bottom:24px;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
          <span style="font-size:15px;font-weight:700;">${g.label}</span>
          <span style="font-size:12px;color:var(--text-muted);">${g.desc}</span>
          <span style="margin-left:auto;font-size:12px;color:var(--text-muted);">共 ${tags.length} 个</span>
        </div>
        ${tags.map(t => renderSingleTagCard(t)).join('')}
      </div>
    `;
  }).join('');
}

function renderSingleTagCard(t) {
  const rc = riskColors[t.risk], rb = riskBg[t.risk];
  const isDisabled = t.status === 'disabled';
  const statusDot = t.status === 'active'
    ? '<span style="width:8px;height:8px;border-radius:50%;background:var(--success);display:inline-block;"></span> <span style="font-size:12px;color:var(--success);font-weight:600;">启用中</span>'
    : '<span style="width:8px;height:8px;border-radius:50%;background:var(--text-muted);display:inline-block;"></span> <span style="font-size:12px;color:var(--text-muted);font-weight:600;">已停用</span>';

  return `<div class="tag-config-card ${isDisabled?'disabled':''}">
    <div class="tag-card-header">
      <div class="tag-risk-bar ${t.risk}"></div>
      <div style="flex:1;">
        <div class="tag-card-name">${t.name}</div>
      </div>
      <span class="tag" style="background:${rb};color:${rc};font-weight:700;padding:3px 12px;font-size:12px;">${riskLevels[t.risk]}</span>
      <div style="display:flex;align-items:center;gap:4px;margin-left:8px;">${statusDot}</div>
    </div>
    <div class="tag-card-body">
      <div class="tag-config-item">
        <div class="tag-config-label">处理机制</div>
        <div class="tag-config-value">${t.action}</div>
      </div>
      <div class="tag-config-item">
        <div class="tag-config-label">推送规则</div>
        <div class="tag-config-value">${t.pushRule}</div>
      </div>
      <div class="tag-config-item">
        <div class="tag-config-label">处理人</div>
        <div class="tag-config-value">👤 ${t.handler}</div>
      </div>
      <div class="tag-config-item">
        <div class="tag-config-label">今日命中</div>
        <div class="tag-config-value" style="color:${t.hits>80?'var(--danger)':t.hits>40?'var(--warning)':'var(--text)'};">${t.hits} 次</div>
      </div>
    </div>
    <div class="tag-card-footer">
      <div class="tag-hit-count">创建于 ${t.time}</div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-sm btn-text" onclick="viewTag(${t.id})">✏️ 编辑</button>
        <button class="btn btn-sm btn-text" style="color:${t.status==='active'?'var(--danger)':'var(--success)'};" onclick="showToast('success','状态已更新')">${t.status==='active'?'⏸ 停用':'▶ 启用'}</button>
      </div>
    </div>
  </div>`;
}

function filterTags() {
  const rl = document.getElementById('filterRiskLevel').value;
  const st = document.getElementById('filterTagStatus').value;
  filteredTags = mockTags.filter(t => {
    if(rl && t.risk !== rl) return false;
    if(st && t.status !== st) return false;
    return true;
  });
  renderTagCards();
}

function viewTag(id) {
  const t = mockTags.find(x=>x.id===id); if(!t) return;
  const rc=riskColors[t.risk], rb=riskBg[t.risk];
  openModal('编辑标签 - ' + t.name,
    `<div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">标签名称</label><input class="form-input" style="width:100%;" value="${t.name}"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">风险等级</label><select class="form-select" style="width:100%;"><option ${t.risk==='high'?'selected':''} value="high">🔴 高风险 — 实时推送至企微，@相关处理人</option><option ${t.risk==='medium'?'selected':''} value="medium">🟡 中风险 — 每日汇总推送</option><option ${t.risk==='low'?'selected':''} value="low">🟢 低风险 — 每周汇总归档</option></select></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">处理机制</label><input class="form-input" style="width:100%;" value="${t.action}"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">推送规则</label><input class="form-input" style="width:100%;" value="${t.pushRule}"></div>
     <div class="form-group" style="flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">处理人</label><input class="form-input" style="width:100%;" value="${t.handler}"></div>`,
    '<button class="btn btn-outline" onclick="closeModal()">取消</button><button class="btn btn-primary" onclick="closeModal();showToast(\'success\',\'标签配置已保存\')">保存</button>'
  );
}

function openAddTagModal() {
  openModal('新增内容标签',
    `<div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">标签名称</label><input class="form-input" style="width:100%;" placeholder="例如：负面-吐槽游戏BUG"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">风险等级</label><select class="form-select" style="width:100%;"><option value="high">🔴 高风险 — AI标注后实时推送至企微群，@处理人</option><option value="medium">🟡 中风险 — AI自动安抚 + 每日汇总推送</option><option value="low">🟢 低风险 — 标记归档，每周汇总</option></select></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">处理机制</label><input class="form-input" style="width:100%;" placeholder="例如：推送企微 + AI回复安抚"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">推送规则</label><input class="form-input" style="width:100%;" placeholder="例如：实时推送至XX组企微群"></div>
     <div class="form-group" style="flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">处理人</label><input class="form-input" style="width:100%;" placeholder="@具体运营人员名称"></div>`,
    '<button class="btn btn-outline" onclick="closeModal()">取消</button><button class="btn btn-primary" onclick="closeModal();showToast(\'success\',\'标签已创建\')">确认创建</button>'
  );
}

// ============ Triggers (触发管理) ============
let triggerPage = 1; const triggerPageSize = 10; let filteredTriggers = [...mockTriggers]; let currentTriggerFilter = 'all';

function renderTriggerTable() {
  const body = document.getElementById('triggerBody');
  const start = (triggerPage-1)*triggerPageSize, pageData = filteredTriggers.slice(start, start+triggerPageSize);
  body.innerHTML = pageData.map(t => {
    const p = platforms.find(x=>x.key===t.platform);
    const ac = actionColors[t.action]||'#909399';
    const pc = t.process==='auto'?'var(--success)':t.process==='manual'?'var(--primary)':'var(--warning)';
    const pb = t.process==='auto'?'var(--success-bg)':t.process==='manual'?'var(--primary-bg)':'var(--warning-bg)';
    return `<tr>
      <td><input type="checkbox" class="trigger-check"></td>
      <td style="max-width:260px;"><div style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.6;font-size:12.5px;">${t.content}</div></td>
      <td>${p?p.icon:''} ${p?p.name:''}</td>
      <td><span style="font-size:12px;color:var(--danger);font-weight:500;">${t.tag}</span></td>
      <td><span class="tag" style="background:${ac}15;color:${ac};font-weight:600;">${actionTypes[t.action]}</span></td>
      <td><span class="tag" style="background:${pb};color:${pc};">${processTypes[t.process]}</span></td>
      <td style="font-size:12.5px;">${t.handler}</td>
      <td style="font-size:12px;color:var(--text-muted);white-space:nowrap;">${t.time.split(' ')[1]}</td>
      <td><button class="btn btn-text btn-sm" onclick="viewTrigger(${t.id})">详情</button>${t.process==='pending'?'<button class="btn btn-text btn-sm" style="color:var(--success);" onclick="showToast(\'success\',\'已处理\')">处理</button>':''}</td>
    </tr>`;
  }).join('');
  const tp = Math.ceil(filteredTriggers.length/triggerPageSize)||1;
  document.getElementById('triggerPageInfo').textContent = `共 ${filteredTriggers.length} 条，第 ${triggerPage}/${tp} 页`;
  let btns = `<button class="page-btn" onclick="goTriggerPage(${triggerPage-1})" ${triggerPage===1?'disabled':''}>‹</button>`;
  for(let i=1;i<=tp;i++) btns+=`<button class="page-btn ${i===triggerPage?'active':''}" onclick="goTriggerPage(${i})">${i}</button>`;
  btns+=`<button class="page-btn" onclick="goTriggerPage(${triggerPage+1})" ${triggerPage>=tp?'disabled':''}>›</button>`;
  document.getElementById('triggerPageBtns').innerHTML = btns;
}
function goTriggerPage(p) { const tp=Math.ceil(filteredTriggers.length/triggerPageSize)||1; if(p<1||p>tp)return; triggerPage=p; renderTriggerTable(); }

function filterTriggers(status) {
  if(status) currentTriggerFilter = status;
  document.querySelectorAll('.trigger-filter').forEach(b=>b.classList.remove('active'));
  const btn = document.querySelector('.trigger-filter[data-tstatus="'+currentTriggerFilter+'"]');
  if(btn) btn.classList.add('active');
  const act = document.getElementById('filterAction')?document.getElementById('filterAction').value:'';
  const plat = document.getElementById('filterTriggerPlatform')?document.getElementById('filterTriggerPlatform').value:'';
  const kw = document.getElementById('searchTrigger')?document.getElementById('searchTrigger').value.toLowerCase():'';
  filteredTriggers = mockTriggers.filter(t => {
    if(currentTriggerFilter!=='all' && t.process!==currentTriggerFilter) return false;
    if(act && t.action!==act) return false;
    if(plat && t.platform!==plat) return false;
    if(kw && !t.content.toLowerCase().includes(kw) && !t.tag.toLowerCase().includes(kw)) return false;
    return true;
  });
  triggerPage=1; renderTriggerTable();
}
function toggleTriggerCheckAll() { const ch=document.getElementById('triggerCheckAll').checked; document.querySelectorAll('.trigger-check').forEach(cb=>cb.checked=ch); }

function viewTrigger(id) {
  const t = mockTriggers.find(x=>x.id===id); if(!t) return;
  const p = platforms.find(x=>x.key===t.platform);
  const ac = actionColors[t.action];
  openModal('触发详情',
    `<div class="detail-row"><div class="detail-label">来源平台</div><div class="detail-value">${p?p.icon:''} ${p?p.name:''}</div></div>
     <div class="detail-row"><div class="detail-label">触发标签</div><div class="detail-value" style="color:var(--danger);font-weight:500;">${t.tag}</div></div>
     <div class="detail-row"><div class="detail-label">操作类型</div><div class="detail-value"><span class="tag" style="background:${ac}15;color:${ac};font-weight:600;">${actionTypes[t.action]}</span></div></div>
     <div class="detail-row"><div class="detail-label">处理方式</div><div class="detail-value">${processTypes[t.process]}</div></div>
     <div class="detail-row"><div class="detail-label">处理人</div><div class="detail-value">${t.handler}</div></div>
     <div class="detail-row"><div class="detail-label">时间</div><div class="detail-value">${t.time}</div></div>
     <div style="margin-top:12px;"><div class="detail-label" style="margin-bottom:6px;">原始内容</div><div class="detail-comment">${t.content}</div></div>`,
    `<button class="btn btn-outline" onclick="closeModal()">关闭</button>
     <button class="btn btn-outline" style="color:var(--danger);border-color:var(--danger);" onclick="closeModal();showToast('success','内容已删除')">删除内容</button>
     <button class="btn btn-outline" style="color:var(--warning);border-color:var(--warning);" onclick="closeModal();showToast('success','内容已沉底')">沉底</button>
     <button class="btn btn-primary" onclick="closeModal();showToast('success','已标记处理完成')">标记完成</button>`
  );
}

// ============ Bots (评论机器人管理) ============
function renderBotGrid() {
  const el = document.getElementById('botGrid');
  el.innerHTML = mockBots.map(b => {
    const statusColor = b.status==='running'?'var(--success)':'var(--text-muted)';
    const statusBg = b.status==='running'?'var(--success-bg)':'#f4f4f5';
    const statusText = b.status==='running'?'运行中':'已暂停';
    const platformIcons = b.platforms.map(pk=>{const p=platforms.find(x=>x.key===pk);return p?p.icon:'';}).join(' ');
    return `<div class="blacklist-item" style="flex-direction:column;align-items:stretch;padding:20px;cursor:pointer;" onclick="viewBot(${b.id})">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
        <div class="bl-avatar" style="background:linear-gradient(135deg,${b.status==='running'?'#67c23a,#52c41a':'#909399,#c0c4cc'});font-size:18px;">🤖</div>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:14px;margin-bottom:3px;">${b.name}</div>
          <div style="font-size:11px;color:var(--text-muted);">风格：${b.style} | ${platformIcons}</div>
        </div>
        <span class="tag" style="background:${statusBg};color:${statusColor};padding:3px 10px;font-weight:600;">${b.status==='running'?'● ':''} ${statusText}</span>
      </div>
      <div style="font-size:12.5px;color:var(--text-sec);line-height:1.6;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${b.persona}</div>
      <div style="display:flex;gap:16px;font-size:12px;color:var(--text-muted);border-top:1px solid var(--border);padding-top:10px;">
        <span>今日回复 <strong style="color:var(--text);font-size:14px;">${b.todayReplies}</strong></span>
        <span>安抚成功率 <strong style="color:${b.successRate>=75?'var(--success)':'var(--warning)'};font-size:14px;">${b.successRate}%</strong></span>
        <span style="margin-left:auto;">标签 <strong style="color:var(--text);">${b.targetTags.length}</strong></span>
      </div>
    </div>`;
  }).join('');
}

function viewBot(id) {
  const b = mockBots.find(x=>x.id===id); if(!b) return;
  const platformNames = b.platforms.map(pk=>{const p=platforms.find(x=>x.key===pk);return p?(p.icon+' '+p.name):'';}).join('、');
  const tagList = b.targetTags.map(t=>`<span class="tag tag-negative" style="margin:2px;">${t}</span>`).join('');
  const toggleBtn = b.status==='running'
    ? `<button class="btn btn-outline" style="color:var(--warning);border-color:var(--warning);" onclick="closeModal();showToast('info','机器人已暂停')">暂停运行</button>`
    : `<button class="btn btn-primary" onclick="closeModal();showToast('success','机器人已启动')">启动运行</button>`;

  openModal('机器人详情 - ' + b.name,
    `<div class="detail-row"><div class="detail-label">名称</div><div class="detail-value"><strong>${b.name}</strong></div></div>
     <div class="detail-row"><div class="detail-label">回复风格</div><div class="detail-value">${b.style}</div></div>
     <div class="detail-row"><div class="detail-label">覆盖平台</div><div class="detail-value">${platformNames}</div></div>
     <div class="detail-row"><div class="detail-label">今日回复</div><div class="detail-value"><strong>${b.todayReplies}</strong> 条</div></div>
     <div class="detail-row"><div class="detail-label">安抚成功率</div><div class="detail-value"><strong style="color:${b.successRate>=75?'var(--success)':'var(--warning)'};">${b.successRate}%</strong></div></div>
     <div style="margin:12px 0;"><div class="detail-label" style="margin-bottom:6px;">人设定义</div><div class="detail-comment">${b.persona}</div></div>
     <div style="margin-bottom:12px;"><div class="detail-label" style="margin-bottom:6px;">响应标签</div><div style="margin-top:4px;">${tagList}</div></div>
     <div><div class="detail-label" style="margin-bottom:6px;">回复话术示例</div><div class="detail-comment" style="border-left:3px solid var(--primary);background:var(--primary-bg);">${b.replyExample}</div></div>`,
    `<button class="btn btn-outline" onclick="closeModal()">关闭</button>
     <button class="btn btn-outline" onclick="closeModal();openEditBotModal(${b.id})">编辑</button>
     ${toggleBtn}`
  );
}

function openEditBotModal(id) {
  const b = mockBots.find(x=>x.id===id); if(!b) return;
  openModal('编辑机器人 - ' + b.name,
    `<div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">机器人名称</label><input class="form-input" style="width:100%;" value="${b.name}"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">人设定义</label><textarea class="form-input" style="width:100%;height:80px;padding:10px;resize:vertical;">${b.persona}</textarea></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">回复风格</label><input class="form-input" style="width:100%;" value="${b.style}"></div>
     <div class="form-group" style="flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">回复话术示例</label><textarea class="form-input" style="width:100%;height:80px;padding:10px;resize:vertical;">${b.replyExample}</textarea></div>`,
    '<button class="btn btn-outline" onclick="closeModal()">取消</button><button class="btn btn-primary" onclick="closeModal();showToast(\'success\',\'机器人配置已保存\')">保存</button>'
  );
}

function openAddBotModal() {
  openModal('创建评论机器人',
    `<div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">机器人名称</label><input class="form-input" style="width:100%;" placeholder="例如：暖心客服-小穗"></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">人设定义</label><textarea class="form-input" style="width:100%;height:80px;padding:10px;resize:vertical;" placeholder="描述机器人的性格、说话风格、角色定位..."></textarea></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">回复风格</label><select class="form-select" style="width:100%;"><option>亲切温暖</option><option>老玩家视角</option><option>官方正式</option><option>活泼引导</option><option>数据理性</option><option>快速安抚</option></select></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">响应标签（选择触发回复的标签）</label><select class="form-select" style="width:100%;" multiple size="4">${mockTags.filter(t=>t.status==='active').map(t=>`<option>${t.name}</option>`).join('')}</select></div>
     <div class="form-group" style="margin-bottom:14px;flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">投放平台</label><div style="display:flex;gap:12px;flex-wrap:wrap;">${platforms.map(p=>`<label style="display:flex;align-items:center;gap:4px;font-size:13px;cursor:pointer;"><input type="checkbox" checked> ${p.icon} ${p.name}</label>`).join('')}</div></div>
     <div class="form-group" style="flex-direction:column;align-items:stretch;"><label class="form-label" style="margin-bottom:6px;">回复话术示例</label><textarea class="form-input" style="width:100%;height:80px;padding:10px;resize:vertical;" placeholder="输入一条典型的回复示例..."></textarea></div>`,
    '<button class="btn btn-outline" onclick="closeModal()">取消</button><button class="btn btn-primary" onclick="closeModal();showToast(\'success\',\'机器人已创建\')">创建</button>'
  );
}

function renderBotReplyLog() {
  const el = document.getElementById('botReplyList');
  el.innerHTML = botReplyLog.map(r => {
    const p = platforms.find(x=>x.key===r.platform);
    return `<div class="feed-item" style="flex-direction:column;gap:8px;padding:14px 0;">
      <div style="display:flex;align-items:center;gap:8px;font-size:12px;">
        <span style="background:var(--primary-bg);color:var(--primary);padding:2px 8px;border-radius:10px;font-weight:600;">🤖 ${r.bot}</span>
        <span style="color:var(--text-muted);">${p?p.icon:''} ${p?p.name:''}</span>
        <span style="color:var(--text-muted);">回复 @${r.user}</span>
        <span style="margin-left:auto;color:var(--text-muted);">${r.time}</span>
      </div>
      <div style="background:#fef0f0;border-radius:6px;padding:8px 12px;font-size:12.5px;color:var(--danger);line-height:1.5;">
        <span style="font-weight:600;">原文：</span>${r.original}
      </div>
      <div style="background:var(--primary-bg);border-radius:6px;padding:8px 12px;font-size:12.5px;color:var(--primary);line-height:1.5;">
        <span style="font-weight:600;">回复：</span>${r.reply}
      </div>
    </div>`;
  }).join('');
}

// ============ Init ============
document.addEventListener('DOMContentLoaded', function() {
  renderTrendChart();
  renderDonutChart();
  renderPlatformChart();
  renderFeed();
  renderTagCards();
  renderTriggerTable();
  renderBotGrid();
  renderBotReplyLog();
});
