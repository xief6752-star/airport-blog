// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
});

// ── Mobile menu ──
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  menuToggle.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});

// ── Scroll reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
setTimeout(() => {
  document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('visible'));
}, 500);

// ── Filter ──
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.airport-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const tags = card.dataset.tags || '';
      const show = filter === 'all' || tags.includes(filter);
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = 'fadeInUp 0.4s ease';
      }
    });
  });
});

// ── AFF links (替换为你注册的真实推广链接) ──
const affLinks = {
  nexitally: 'https://ddd.jichang.best/#/register?code=za8UKIYz',   // 奶昔机场默认重定向至推荐机场
  dageyun:   'https://aff02.dgy02.com/#/register?code=PQdpFA0R',
  huanyuyun: 'https://hyy.52kok.cn/#/register?code=CPBmzXgk',
  '69yun':   'https://jiajijiwjiqj21.337979.xyz/uuid/auth/register?code=gqTxn7',
  shunyun:   'https://ddd.jichang.best/#/register?code=za8UKIYz',
  jisuyun:   'https://ygbk.jsjc456789.com/#/register?code=EocII8EW',
  shanhai:   'https://ddd.jichang.best/#/register?code=za8UKIYz',   // 山海机场重定向至瞬云以防空白弹窗
  jilianyun: 'https://haozevpn.jlyvipaff.com/#/?code=KUKfOY13',
  baoyun:    'https://141.11.77.85:8888/#/register?code=089ta958',
  jindouyun: 'https://jdy.52kok.cn/#/register?code=wUKiwosG',
  yuntu:     'https://super.yuntujc.cc/#/register?code=iV8ahCNE',
  jiuyun:    'https://yong.jiuyyq.com',
  speedworld: 'http://yongjichang.speedworldaff.com/#/?code=GPjugEyt',
  miaomiaoyun: 'https://m2.mouhiojl.com:8888/#/register?code=6u2dHtD4',
  shanshuiyun: 'https://sldm1.ssyylf.com/#/register?code=4WTXbMwy',
  jinyun:    'https://jybdw1.wanhlj.com:8888/#/register?code=0xeLRRWB',
  liyun:     'https://ly888.liydl.com:8888/#/register?code=ihbhLNee',
  cailuyun:  'https://cl888.cailudl.com:9999/#/register?code=d4UTPba8',
  kunpeng:   'https://kunpengjiasu.com/#/register?code=GQzYysG0',
  andycloud: 'https://yg.andygg.com/#/register?code=mPfoyHTr',
  xinghuayun: 'https://yg.xinghuatg.com',
  jielianyun: 'https://ydto01.jlyvipaff.com#/?code=3Fwf3Y91',
  guangnianti: 'https://rumors.gntaff.com/#/?code=Mclks3w5',
  lumo: 'https://lumo.52kok.cn/sign-up/?code=sbEOqdwH',
  yunjing: 'https://invite.yunjingvip.com/#/register?code=1aZQCuJF',
  xiaomingcloud: 'https://yg.xiaomingtg.com'
};
function goAff(name) {
  const url = affLinks[name] || '#';
  if (url === '#') { alert('AFF 链接待填入，请在 app.js 中更新 affLinks 对象。'); return; }
  window.open(url, '_blank', 'noopener');
}

// ── Detail modal ──
function showDetail(name) {
  const details = {
    nexitally: { name: '奶昔机场 (Nexitally)', desc: '奶昔机场是国内知名的高端机场，采用唯云等顶级专线线路，晚高峰实测可达 1000Mbps+，延迟极低。全面支持 Netflix 4K、Disney+、ChatGPT、Claude 等服务解锁。价格较高，适合对速度和稳定性要求极高的用户。\n\n✅ 优点：线路顶级、带宽充裕、解锁全面、运营时间长\n⚠️ 缺点：月费较贵（¥88 起），知名度高也是DDoS攻击目标' },
    dageyun: { name: '大哥云', desc: '大哥云是老牌高性价比机场，运营多年，口碑稳定。采用专线中转线路，晚高峰实测 500Mbps+，支持 Netflix、ChatGPT 解锁，提供免费试用，适合新手入门。\n\n✅ 优点：价格实惠（¥19 起）、免费试用、新手友好、运营稳定\n⚠️ 缺点：高峰期偶有波动，不是最顶级的专线' },
    huanyuyun: { name: '寰宇云', desc: '寰宇云是新晋优质机场，采用 IPLC 专线，不限时套餐设计灵活，三网优化效果好。晚高峰实测 700Mbps+，适合需要按需购买流量的用户。\n\n✅ 优点：IPLC 专线稳定、不限时套餐灵活、性价比高\n⚠️ 缺点：成立时间相对较短，建议月付观察' },
    '69yun': { name: '69云', desc: '69云以"每日签到送流量"闻名，性价比极高，同时附带 Emby 影视库服务。中转优化线路晚高峰实测 400Mbps+，适合作为主力或备用机场。\n\n✅ 优点：签到送流量、有 Emby 影视库、价格亲民（¥15 起）\n⚠️ 缺点：非专线，高峰期速度不及专线机场' },
    shunyun: { name: '瞬云', desc: '瞬云节点覆盖丰富，套餐灵活，年付价格实惠，适合使用频率固定的用户。中转+专线混合线路，晚高峰实测 700Mbps+。新用户可使用优惠码 20off 享专属折扣。\n\n✅ 优点：节点多、套餐灵活、年付价格低、有新客优惠码\n⚠️ 缺点：非纯专线，高峰期偶有波动' },
    shanhai: { name: '山海机场', desc: '山海机场支持按量付费和不限时套餐，多协议支持（SS/V2Ray/Trojan），适合使用频率不规律的用户。入门价格最低，是备用机场的好选择。\n\n✅ 优点：按量付费灵活、入门价格低（¥10 起）、多协议支持\n⚠️ 缺点：速度表现一般，适合作为备用而非主力' },
    jilianyun: { name: '极连云', desc: '极连云采用高性能 IEPL 专线与优质 BGP 中转，覆盖香港、日本、台湾、美国、新加坡等热门地区。全面支持 ChatGPT、Netflix、Disney+、HBO Max 等流媒体解锁，晚高峰稳定性出色，不限设备数。\n\n✅ 优点：IEPL 专线稳定性好、全流媒体解锁、ChatGPT 原生 IP、晚高峰速度420Mbps+、不限设备数\n⚠️ 注意：价格相对海外中转略高，建议先从月付套餐开始验证本地运营商兼容性' },
    jielianyun: { name: '极连云', desc: '极连云采用高性能 IEPL 专线与优质 BGP 中转，覆盖香港、日本、台湾、美国、新加坡等热门地区。全面支持 ChatGPT、Netflix、Disney+、HBO Max 等流媒体解锁，晚高峰稳定性出色，不限设备数。\n\n✅ 优点：IEPL 专线稳定性好、全流媒体解锁、ChatGPT 原生 IP、晚高峰速度420Mbps+、不限设备数\n⚠️ 注意：价格相对海外中转略高，建议先从月付套餐开始验证本地运营商兼容性' },
    guangnianti: { name: '光年梯', desc: '光年梯采用全程 IPLC 专线，支持智能分流，覆盖香港、日本、台湾、美国、新加坡等热门节点。全面支持 ChatGPT、Netflix、Disney+、TikTok 等解锁，最高速率可达 2.5Gbps，适合追求高速稳定的日常学习、影音娱乐与远程办公用户。\n\n✅ 优点：全程 IPLC 专线、智能分流技术、最高速率 2.5Gbps、全流媒体解锁、多地节点覆盖\n⚠️ 注意：价格相对中转略高，建议先月付体验后再选长期套餐' },
    baoyun: { name: '宝云', desc: '宝云主打海外中转线路，采用 VLESS 协议，节点覆盖香港、日本、台湾、新加坡、美国。支持常规流媒体解锁以及 ChatGPT、Gemini 等 AI 服务，套餐从 ¥4/月起。\n\n✅ 优点：入门价格低、节点覆盖亚洲与美国、VLESS 协议、AI 与 YouTube 4K 使用场景明确\n⚠️ 注意：速度与可用率为参考值，建议先月付验证本地晚高峰体验' },
    jindouyun: { name: '筋斗云', desc: '筋斗云是一家专注 IEPL/IPLC 专线的老牌优质机场，采用三网优化线路，晚高峰实测稳定 600Mbps+。全节点原生 IP 解锁 Netflix、ChatGPT、TikTok、Disney+，套餐灵活，年付性价比出色。\n\n✅ 优点：IEPL/IPLC 专线、三网优化、原生 IP 解锁全、套餐档位丰富、7×24 客服在线\n⚠️ 缺点：欧美节点数量略少，年付需先月付试用后再锁定' },
    yuntu: { name: '云图机场 (CloudMap)', desc: '云图机场全面采用金融级专线传输，依托高规格跨境专线与优质节点拓扑，保障高峰期低延迟、零丢包。全节点 1 倍率，无扣费陷阱，ChatGPT/Netflix/TikTok 等主流服务完美解锁，工单 24 小时内响应。\n\n套餐：¥20/月（150G）· ¥49/月（300G）· ¥99/月（600G），均支持 5 设备同时在线。\n开业优惠码：yt88（3 个月内有效，截至 2026-11-04）\n\n✅ 优点：金融级专线稳定、全节点 1 倍率无陷阱、原生 IP 解锁全面、24H 工单保障\n⚠️ 注意：新上线机场，建议先月付体验后再选长期套餐' },
    jiuyun: { name: '九云机场', desc: '九云机场是一家主打超低价格的海外中转线路机场，采用 VLESS 协议，抗封锁能力较强。节点覆盖香港、日本、台湾、新加坡、美国，支持 Netflix、ChatGPT、Gemini 等主流流媒体及 AI 服务解锁。晚高峰 YouTube 4K 流畅播放，入门价格仅 ¥6/月。\n\n✅ 优点：价格极低（¥6 起）、VLESS 协议、AI 服务解锁全面、流媒体解锁良好\n⚠️ 缺点：新晋机场运营时间短、海外中转晚高峰速度不及专线、建议坚持月付' },
    speedworld: { name: '速界机场', desc: '速界是一家专注企业级 IEPL 专线的高端机场，采用端到端独享 IEPL 国际专线链路，全程物理隔离无拥塞。实测速度 700Mbps-1.5Gbps，晚高峰依然稳定跑满带宽。支持 4K/8K 流媒体秒开、Netflix、ChatGPT、Zoom 视频会议不卡顿，适合远程办公、流媒体深度用户和游戏玩家。\n\n✅ 优点：真 IEPL 专线物理隔离、速度 700Mbps-1.5Gbps、延迟极低（0-30ms）、晚高峰稳定跑满、开业 8 折优惠年付低至 ¥6/月\n⚠️ 缺点：套餐价格相比普通中转机场略高（专线成本特性）、建议先用首月试用套餐体验' },
    miaomiaoyun: { name: '秒秒云机场', desc: '秒秒云是一家主打性价比的海外中转线路机场，采用 VLESS 协议。套餐灵活多样，从 128GB 到不限时 100GB 都有覆盖。节点覆盖香港、日本、新加坡、美国，支持 Netflix、ChatGPT、Disney+ 等主流服务解锁。晚高峰 YouTube 4K 流畅播放。\n\n✅ 优点：套餐丰富（128GB 起）、VLESS 协议、流媒体解锁良好、性价比高（¥14 起）\n⚠️ 缺点：新晋机场运营时间短、海外中转晚高峰速度不及专线、建议坚持月付' },
    shanshuiyun: { name: '山水云机场', desc: '山水云是一家主打灵活计费的优质中转线路机场，最大亮点是提供不限时套餐。节点覆盖香港、日本、台湾、新加坡、美国，支持 Netflix、ChatGPT、Disney+ 等服务解锁。速度稳定，晚高峰 YouTube 4K 流畅播放。\n\n✅ 优点：不限时套餐灵活、速度稳定、流媒体解锁全面、性价比不错（¥15 起）\n⚠️ 缺点：入门价格略高于超低价机场、新晋机场建议月付观察' },
    jinyun: { name: '锦云机场', desc: '锦云是一家极致性价比的入门级机场，主打小流量超低价。50GB 仅 ¥6/月，是市面上最便宜的机场之一。节点覆盖香港、日本、新加坡、美国，支持 Netflix、ChatGPT、YouTube 等基本服务解锁。\n\n✅ 优点：价格极低（¥6 起）、套餐灵活、入门友好、基本解锁良好\n⚠️ 缺点：流量偏少不适合看视频、速度表现一般、新晋机场建议月付' },
    liyun: { name: '鲤云机场', desc: '鲤云是一家套餐灵活、性价比不错的中转机场。从 50GB 到 8200GB 的套餐选择，满足从轻度到重度的各种需求。特别是 8200GB 超大流量套餐仅 ¥17/月，性价比极高。支持 Netflix、ChatGPT、Disney+ 等服务解锁。\n\n✅ 优点：套餐灵活（50GB-8200GB）、超大流量性价比高、流媒体解锁良好\n⚠️ 缺点：非专线晚高峰速度不及专线、新晋机场建议月付观察' },
    cailuyun: { name: '财路云机场', desc: '财路云是一家套餐灵活、价格实惠的轻度机场。从 50GB 到 200GB 的套餐选择，按需计费。节点覆盖香港、日本、新加坡、美国，支持 Netflix、ChatGPT、Disney+ 等主流服务解锁。\n\n✅ 优点：套餐灵活、价格实惠（¥7 起）、流媒体解锁良好、按需选择\n⚠️ 缺点：非专线晚高峰速度会波动、新晋机场建议月付观察' },
    kunpeng: { name: '鲲鹏加速', desc: '鲲鹏加速以「1元试用计划」为亮点，1元购买1GB全速体验流量，试错成本极低。满意后升级12元/月99GB主力套餐，每天仅4毛钱。全站1.0倍率无暗扣，支持5台设备同时在线，覆盖香港、新加坡、台湾、日本、美国5大地区。\n\n✅ 优点：1元试用门槛极低、12元/月高性价比、全站1.0倍率计费透明、流媒体ChatGPT解锁支持\n⚠️ 缺点：节点延迟偏高（香港约134ms）、不适合延迟敏感场景、非专线中转线路' },
    andycloud: { name: 'Andy Cloud', desc: 'Andy Cloud 是一家主打大流量低价的机场，套餐从 100GB 到 1TB 覆盖全面。100GB 仅需 ¥5，1TB 仅需 ¥25，还提供一次性 1TB 流量包（¥100）。节点覆盖主流地区，支持 Netflix 等流媒体解锁，适合流量需求大的用户。\n\n✅ 优点：价格极低（¥5 起）、大流量套餐性价比高、一次性流量包灵活\n⚠️ 缺点：新上线机场，建议先月付试用' },
    xinghuayun: { name: '杏花云', desc: '杏花云提供月付和年付两种方案，年付性价比极高。年付 50GB 仅 ¥12（月均 ¥1），年付 100GB 仅 ¥24（月均 ¥2）。月付套餐从 200GB/¥3 起，还提供一次性 1TB 流量包（¥20）。支持 ChatGPT、Netflix 等主流服务解锁。\n\n✅ 优点：年付价格极低、月付套餐灵活、一次性流量包便宜、流媒体解锁良好\n⚠️ 缺点：新上线机场，建议先月付试用再考虑年付' },
    lumo: { name: 'Lumo机场', desc: 'Lumo 是 2026 年新成立的创新型机场，采用动态倍率设计：平峰时段（01:00-19:00）流量按 0.6 倍率计算，高峰时段（19:00-01:00）按 1.0 倍率计算。线路包含标准节点（优化直连）和高级节点（Gomami、DMIT 三网精品），成本均摊模式让所有套餐都能使用全部节点。覆盖香港、台湾、新加坡、日本、美国等10+地区，约40个节点。\n\n主推套餐：Plus ¥29/月 150GB，支持 Netflix、ChatGPT、Gemini 等流媒体和 AI 服务全解锁。新用户免费试用，优惠码 hellolumo 立减¥10。\n\n✅ 优点：动态倍率省流（平峰 0.6x）、三网精品线路（Gomami/DMIT）、成本均摊所有用户可用高级节点、免费试用、客户端兼容性好\n⚠️ 缺点：2026 年新站长期稳定性待观察、建议先月付试用' },
    yunjing: { name: '云镜机场', desc: '云镜机场采用 GoMami 三网精品优化线路（CN2 GIA / AS9929 / CMIN2），全系 anytls 协议，完美兼容 mihomo 内核，解锁主流流媒体与 AI 服务。节点覆盖香港、台湾、新加坡、日本、美国。\n\n分时倍率玩法：19:00 前闲时走 0.8x Core 节点更省流量；19:00 后高峰切 3.0x Pro 节点，速率稳定不打折。\n\n套餐（1000Mbps · 5 设备在线）：一次性 ¥59/180GiB（每年自动重置）· 基础月付 ¥18/100GiB · 进阶月付 ¥36/200GiB · Ultra 月付 ¥49/300GiB，月付系列年付最高享 78 折。\n\n✅ 优点：GoMami 三网精品线路、anytls 协议兼容 mihomo、分时段倍率省流量、1000Mbps 速率上限、流媒体与 AI 解锁全面\n⚠️ 缺点：2026 新站运营时间短、高峰 Pro 节点 3.0x 倍率偏高、建议先月付体验' },
    xiaomingcloud: { name: '小明Cloud', desc: '小明Cloud 是一家主打极致性价比的超低价机场，官网 小明云.com。入门套餐低至 ¥3/月 100GB，非常适合学生党和轻度用户。特别推荐年付套餐：一次性365天200GB仅¥19.9（日均5分钱），一次性365天1000GB仅¥69（日均不到2毛）。节点覆盖香港、日本、新加坡、美国，支持 Netflix、ChatGPT 等主流服务解锁。\n\n套餐选择：\n月付100G ¥3 | 月付200G ¥5 | 月付500G ¥10\n一次性365天200G ¥19.9 | 365天500G ¥39 | 365天1000G ¥69\n\n✅ 优点：价格极低（¥3起）、年付性价比超高、适合学生党、流媒体解锁良好\n⚠️ 缺点：新上线机场运营时间短、非专线晚高峰速度会波动、建议先月付试用再考虑年付' }
  };
  const d = details[name];
  if (!d) return;
  const overlay = document.createElement('div');
  overlay.className = 'detail-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;';
  overlay.innerHTML = `
    <div style="background:#141929;border:1px solid rgba(99,120,255,.3);border-radius:20px;max-width:480px;width:100%;padding:32px;position:relative;animation:fadeInUp .3s ease;">
      <button onclick="this.closest('.detail-overlay').remove()" style="position:absolute;top:16px;right:16px;background:none;border:none;color:#8b9cc8;font-size:1.4rem;cursor:pointer;">✕</button>
      <h3 style="font-size:1.3rem;font-weight:800;margin-bottom:16px;">${d.name} · 测评详情</h3>
      <p style="color:#8b9cc8;line-height:1.8;white-space:pre-line;">${d.desc}</p>
      <button onclick="goAff('${name}');this.closest('.detail-overlay').remove()" style="margin-top:24px;width:100%;padding:12px;border-radius:999px;background:linear-gradient(135deg,#6378ff,#a78bfa);color:white;font-weight:700;border:none;cursor:pointer;font-size:.95rem;font-family:inherit;">
        查看套餐详情 →
      </button>
    </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

// ── Smooth anchor scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
