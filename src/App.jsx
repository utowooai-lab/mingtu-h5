import { useEffect, useMemo, useState } from "preact/hooks";

const Icon = ({ name, size = 22, stroke = 1.9 }) => (
  <svg className="icon-svg" width={size} height={size} aria-hidden="true">
    <use href={`${import.meta.env.BASE_URL}icons.svg#${name}`} style={{ strokeWidth: stroke }} />
  </svg>
);

const destinations = [
  { name: "市人民医院", address: "人民路128号 · 1.2km", icon: "hospital", tone: "red" },
  { name: "阳光菜市场", address: "建设路45号 · 0.6km", icon: "basket", tone: "green" },
  { name: "盲人按摩店", address: "幸福巷8号 · 0.3km", icon: "shield", tone: "blue" },
  { name: "社区卫生站", address: "文明路12号 · 0.8km", icon: "medical", tone: "purple" },
];

const articles = [
  { title: "如何帮助视障人士安全过马路", meta: "无障碍生活 · 3分钟阅读", icon: "heart", tone: "red", text: "先主动询问是否需要帮助，再让对方轻扶你的手肘，并用清晰语言描述台阶、方向和路况变化。" },
  { title: "导盲犬工作时，请不要随意投喂", meta: "公益科普 · 2分钟阅读", icon: "paw", tone: "amber", text: "导盲犬佩戴导盲鞍时正在工作。请勿呼唤、抚摸或投喂，以免分散它的注意力。" },
  { title: "城市盲道：每个人都可以守护", meta: "社区共建 · 4分钟阅读", icon: "road", tone: "green", text: "不占用盲道，发现共享单车或杂物阻挡时及时挪开或上报，就是最直接的帮助。" },
];

function Header({ connected, battery, location, onDevice }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false }));
    tick(); const timer = setInterval(tick, 30000); return () => clearInterval(timer);
  }, []);
  return <>
    <div className="status-bar"><span>{time}</span><span className="status-icons"><i /><i /><span className="battery-mini"><b style={{ width: `${Math.max(8, battery)}%` }} /></span></span></div>
    <header className="app-header">
      <div className="header-top"><div><span className="eyebrow">智能守护</span><h1>明途</h1></div><button className={`device-chip ${connected ? "" : "offline"}`} onClick={onDevice}><span className="device-dot" />{connected ? "挂坠已连接" : "设备已离线"}<Icon name="chevron-down" size={14} /></button></div>
      <div className="header-meta"><span><Icon name="map-pin" size={14} />{location}</span><span><Icon name="battery" size={14} />电量 {battery}%</span></div>
    </header>
  </>;
}

function Card({ title, action, onAction, children, className = "" }) {
  return <section className={`card ${className}`}><div className="card-head"><h2>{title}</h2>{action && <button className="text-action" onClick={onAction}>{action}</button>}</div>{children}</section>;
}

function MapCard({ location, onToast }) {
  return <Card title="实时定位" action="查看大图" onAction={() => onToast("已进入地图大图模式")}>
    <div className="map-box">
      <div className="map-grid" /><div className="road road-h a" /><div className="road road-h b" /><div className="road road-v c" /><div className="road road-v d" />
      <span className="poi home"><Icon name="house" size={14} /></span><span className="poi shop"><Icon name="store" size={14} /></span>
      <div className="map-pulse" /><div className="map-user"><Icon name="navigation" size={17} /></div>
      <div className="map-caption"><div><strong>{location}</strong><span>GPS 精度 5m · 刚刚更新</span></div><button onClick={() => onToast("前方50米盲道被共享单车占用")}>盲道占道</button></div>
    </div>
  </Card>;
}

function Safety({ battery, location, onToast, onSOS }) {
  const [expanded, setExpanded] = useState(false);
  const activities = [
    ["14:32", "到达盲人按摩店", "normal"], ["13:05", "离开幸福小区电子围栏", "warn"], ["11:20", "公交卡消费 ¥2.00", "normal"], ["09:00", "设备连接，开始今日守护", "safe"],
  ];
  return <div className="page-stack">
    <Card title="设备状态" action="详情" onAction={() => onToast("设备运行正常，最近同步于刚刚")}>
      <div className="status-grid">
        <div className="status-tile"><span className="round-icon blue"><Icon name="battery" /></span><strong>{battery}%</strong><small>剩余电量</small></div>
        <div className="status-tile"><span className="round-icon green"><Icon name="shield-check" /></span><strong>正常</strong><small>安全状态</small></div>
        <div className="status-tile"><span className="round-icon purple"><Icon name="footprints" /></span><strong>3,286</strong><small>今日步数</small></div>
      </div>
    </Card>
    <MapCard location={location} onToast={onToast} />
    <Card title="快捷守护">
      <div className="quick-grid">
        <button onClick={() => onToast("轨迹回放：今日已行走 2.4km")}><span className="square-icon blue"><Icon name="route" /></span><b>轨迹回放</b></button>
        <button onClick={() => onToast("电子围栏：2 个已开启")}><span className="square-icon green"><Icon name="radar" /></span><b>电子围栏</b></button>
        <button onClick={onSOS}><span className="square-icon red"><Icon name="siren" /></span><b>紧急求助</b></button>
      </div>
    </Card>
    <Card title="今日动态" action={expanded ? "收起" : "查看全部"} onAction={() => setExpanded(!expanded)}>
      <div className="timeline">{activities.slice(0, expanded ? 4 : 3).map(([time, text, type]) => <div className={`timeline-row ${type}`} key={time}><i /><div><time>{time}</time><p>{text}</p></div></div>)}</div>
    </Card>
  </div>;
}

function Assist({ onToast }) {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([{ text: "注意安全，慢慢走，到了给我打电话", time: "10:26" }]);
  const [sent, setSent] = useState([]);
  const [video, setVideo] = useState(false);
  const [bound, setBound] = useState(false);
  const sendMessage = () => { if (!message.trim()) return onToast("请输入留言内容"); setHistory([{ text: message.trim(), time: "刚刚" }, ...history]); setMessage(""); onToast("留言已发送，正在播报给佩戴者"); };
  return <div className="page-stack">
    <div className="section-intro"><span>远程协助</span><h2>陪伴，从不受距离限制</h2><p>发送语音留言，或为佩戴者设置目的地。</p></div>
    <Card title="语音留言">
      <div className="message-compose"><textarea value={message} onInput={e => setMessage(e.currentTarget.value)} placeholder="输入想对佩戴者说的话…" rows="2" /><button onClick={sendMessage} aria-label="发送"><Icon name="send" /></button></div>
      <div className="message-history">{history.map((m, i) => <div className="message-item" key={`${m.time}-${i}`}><span>“{m.text}”</span><small>{i ? "已播报" : "已发送"} · {m.time}</small></div>)}</div>
    </Card>
    <Card title="目的地下发" action="添加地点" onAction={() => onToast("自定义地点功能已打开")}>
      <div className="destination-grid">{destinations.map(d => <button className={sent.includes(d.name) ? "sent" : ""} onClick={() => { setSent([...new Set([...sent, d.name])]); onToast(`已下发至挂坠：${d.name}`); }} key={d.name}><span className={`square-icon ${d.tone}`}><Icon name={d.icon} /></span><strong>{d.name}</strong><small>{d.address}</small><b>{sent.includes(d.name) ? "已下发" : "一键下发 →"}</b></button>)}</div>
    </Card>
    <Card title="实时视频协助">
      <div className={`video-panel ${video ? "active" : ""}`}><div className="video-view"><span className="live-dot" /><Icon name="video" size={34} /><b>{video ? "视频协助中 · 实时画面" : "等待发起协助"}</b><small>{video ? "佩戴者前方：人行道，右侧有垃圾桶" : "挂坠摄像头将实时传输画面"}</small></div><div className="video-actions"><button className={video ? "danger" : "primary"} onClick={() => { setVideo(!video); onToast(video ? "视频协助已结束" : "视频协助已接通，可语音指路"); }}>{video ? "结束协助" : "发起协助"}</button><button onClick={() => onToast("本周共有 3 次视频协助")}>历史记录</button></div></div>
    </Card>
    <Card title="卡片远程管理" action="管理全部" onAction={() => onToast("已显示全部卡片")}>
      <div className="binding-list">{[["公交老年卡", "card", true], ["支付宝", "wallet", true], ["残疾人证", "id-card", true], ["社保卡", "medical", bound]].map(([name, icon, active]) => <div className="binding-row" key={name}><span className="mini-icon"><Icon name={icon} size={18} /></span><b>{name}</b><button className={active ? "bound" : ""} onClick={() => name === "社保卡" && (setBound(true), onToast("社保卡绑定成功"))}>{active ? "已绑定" : "去绑定"}</button></div>)}</div>
    </Card>
  </div>;
}

function Community({ location, onToast }) {
  const [uploads, setUploads] = useState([]);
  const [openArticle, setOpenArticle] = useState(-1);
  const [message, setMessage] = useState("");
  const [boards, setBoards] = useState([{ name: "晨光志愿者", time: "12:08", text: "建设路口共享单车已清理，盲道恢复畅通。" }, { name: "小区邻居", time: "09:42", text: "今天风有点大，出门记得加件外套。" }]);
  const publish = () => { if (!message.trim()) return onToast("请输入留言内容"); setBoards([{ name: "我", time: "刚刚", text: message.trim() }, ...boards]); setMessage(""); onToast("留言已发布，将语音播报给佩戴者"); };
  return <div className="page-stack">
    <div className="section-intro warm"><span>共情公益</span><h2>让每一段路，都更有温度</h2><p>分享无障碍信息，为身边的人点亮一程。</p></div>
    <Card title="盲道随手拍" action="我的上报" onAction={() => onToast(`你已累计上报 ${uploads.length + 6} 次`)}>
      <button className="upload-box" onClick={() => { setUploads([{ loc: location, time: "刚刚 · 已推送至途经用户" }, ...uploads]); onToast("占道上报成功，感谢你的守护"); }}><span className="upload-icon"><Icon name="camera" size={27} /></span><strong>拍照上报盲道占用</strong><small>定位和图片仅用于无障碍路况提醒</small></button>
      {uploads.map((u, i) => <div className="upload-result" key={i}><span className="square-icon red"><Icon name="check" /></span><div><b>{u.loc} · 共享单车占道</b><small>{u.time}</small></div></div>)}
    </Card>
    <Card title="无障碍公益科普">
      <div className="article-list">{articles.map((a, i) => <button onClick={() => setOpenArticle(openArticle === i ? -1 : i)} className={openArticle === i ? "open" : ""} key={a.title}><span className={`article-icon ${a.tone}`}><Icon name={a.icon} /></span><div><b>{a.title}</b><small>{a.meta}</small>{openArticle === i && <p>{a.text}</p>}</div><Icon name="chevron-down" size={16} /></button>)}</div>
    </Card>
    <Card title="暖心互助留言区">
      <div className="board-list">{boards.map((b, i) => <div className="board-row" key={`${b.time}-${i}`}><span className={`avatar a${i % 3}`}>{b.name.slice(0, 1)}</span><div><p><b>{b.name}</b><time>{b.time}</time></p><span>{b.text}</span></div></div>)}</div>
      <div className="board-compose"><input value={message} onInput={e => setMessage(e.currentTarget.value)} onKeyDown={e => e.key === "Enter" && publish()} placeholder="写一句暖心留言…" /><button onClick={publish}><Icon name="send" size={19} /></button></div>
    </Card>
  </div>;
}

function DeviceSheet({ open, connected, battery, onClose, onConnect, onBattery, onMove, onEvent }) {
  return <div className={`sheet-overlay ${open ? "show" : ""}`} onClick={onClose}><section className="sheet" onClick={e => e.stopPropagation()}><div className="sheet-handle" /><div className="sheet-title"><div><span>挂坠模拟控制</span><h2>明途 M1 · MT20260718</h2></div><button onClick={onClose}><Icon name="x" /></button></div>
    <div className="device-summary"><span className={`round-icon ${connected ? "green" : "red"}`}><Icon name={connected ? "link" : "link-break"} /></span><div><b>{connected ? "设备在线" : "设备已离线"}</b><small>当前电量 {battery}% · 可模拟硬件事件</small></div><button onClick={onConnect}>{connected ? "断开" : "连接"}</button></div>
    <h3>快速模拟</h3><div className="sim-grid"><button onClick={() => onBattery(15)}><Icon name="battery-warning" />低电量</button><button onClick={() => onMove("阳光菜市场")}><Icon name="map-pin" />移动位置</button><button className="danger" onClick={() => onEvent("fall")}><Icon name="warning" />模拟摔倒</button><button className="danger" onClick={() => onEvent("sos")}><Icon name="siren" />紧急求助</button></div>
    <div className="sheet-safe" /><button className="sheet-close" onClick={onClose}>完成</button>
  </section></div>;
}

function AlertModal({ type, onClose }) {
  if (!type) return null;
  const fall = type === "fall";
  return <div className="alert-overlay"><section className="alert-modal"><span className="alert-symbol"><Icon name={fall ? "warning" : "siren"} size={34} /></span><h2>{fall ? "检测到可能摔倒" : "紧急求助已发起"}</h2><p>{fall ? "挂坠检测到剧烈姿态变化，请尽快确认佩戴者安全。" : "正在通知全部 3 位绑定家属，并持续共享实时位置。"}</p><div className="alert-location"><Icon name="map-pin" size={18} /><span>阳光菜市场附近<br /><small>GPS 精度 5m · 刚刚</small></span></div><div className="alert-buttons"><button onClick={onClose}>稍后处理</button><button onClick={onClose}>{fall ? "立即联系" : "查看详情"}</button></div></section></div>;
}

export function App() {
  const [tab, setTab] = useState("safety");
  const [toast, setToast] = useState("");
  const [sheet, setSheet] = useState(false);
  const [connected, setConnected] = useState(true);
  const [battery, setBattery] = useState(82);
  const [location, setLocation] = useState("幸福小区东门");
  const [alert, setAlert] = useState(null);
  const toastMessage = msg => { setToast(msg); window.clearTimeout(window.__toastTimer); window.__toastTimer = window.setTimeout(() => setToast(""), 2300); };
  const page = useMemo(() => tab === "safety" ? <Safety battery={battery} location={location} onToast={toastMessage} onSOS={() => setAlert("sos")} /> : tab === "assist" ? <Assist onToast={toastMessage} /> : <Community location={location} onToast={toastMessage} />, [tab, battery, location]);
  const changeTab = value => { setTab(value); document.querySelector(".content-scroll")?.scrollTo({ top: 0, behavior: "smooth" }); };
  return <main className="mobile-prototype">
    <Header connected={connected} battery={battery} location={location} onDevice={() => setSheet(true)} />
    <div className="content-scroll">{page}</div>
    <nav className="bottom-nav" aria-label="主导航">
      <button className={tab === "safety" ? "active" : ""} onClick={() => changeTab("safety")}><Icon name="shield" /><span>安全监护</span></button>
      <button className={tab === "assist" ? "active" : ""} onClick={() => changeTab("assist")}><Icon name="broadcast" /><span>远程协助</span></button>
      <button className={tab === "community" ? "active" : ""} onClick={() => changeTab("community")}><Icon name="heart" /><span>共情公益</span></button>
    </nav>
    <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    <DeviceSheet open={sheet} connected={connected} battery={battery} onClose={() => setSheet(false)} onConnect={() => { setConnected(!connected); toastMessage(connected ? "设备已断开连接" : "设备已重新连接"); }} onBattery={v => { setBattery(v); toastMessage(`设备电量已更新为 ${v}%`); }} onMove={loc => { setLocation(loc); toastMessage(`位置已更新：${loc}`); }} onEvent={type => { setSheet(false); setAlert(type); }} />
    <AlertModal type={alert} onClose={() => setAlert(null)} />
  </main>;
}
