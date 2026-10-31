'use client'

import { useState } from 'react'
import {
  Activity,
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpRight,
  Braces,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Eraser,
  FileCode2,
  Folder,
  FolderPlus,
  Globe,
  Home,
  Library,
  Link2,
  Menu,
  MessageCircle,
  Monitor,
  MoreVertical,
  Package,
  Palette,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SlidersHorizontal,
  SquareTerminal,
  Terminal,
  Upload,
  UserRound,
  X,
  Zap,
} from 'lucide-react'

type Area = 'home' | 'editor' | 'hub' | 'settings' | 'roblox'
type HomePage = 'Overview' | 'Account' | 'Update Log' | 'Recent Scripts'
type SettingPage = 'Roblox' | 'Client' | 'Appearance' | 'Window' | 'Editor' | 'Terminal' | 'Behavior' | 'Keybinds' | 'Connections'

const scripts = [
  ['InfiniteYield.luau', '🔴 | Roll a C | Just now', 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=160&h=100&fit=crop'],
  ['Auto chess player FULL MOBILE SUPPORT', 'CHESS! · 7m ago', 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=160&h=100&fit=crop'],
  ['Auto chess player V1 BETA', 'CHESS! · 8m ago', 'https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=160&h=100&fit=crop'],
  ['Auto Chess BOT OPEN SOURCE KEYLESS', '♟ Chess Club · 8m ago', 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=160&h=100&fit=crop'],
  ['Projeto LKB I New Gen PC', '♻ Hard Time · 9m ago', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=160&h=100&fit=crop'],
  ['MOLYN HUB | REVAMP KEYLESS!!!', 'Universal · 21m ago', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=160&h=100&fit=crop'],
  ['Tab #2', '[UPD] HyperGame RNG · 27m ago', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=160&h=100&fit=crop'],
  ['Tab #1', 'Universal · 32m ago', 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=160&h=100&fit=crop'],
]


function ReferenceFrame({ src, label }: { src: string; label: string }) { return <div className="reference-frame"><img src={src} alt={label} /><span className="sr-only">{label}</span></div> }

const changelog = [
  ['v2.7.10', 'Updated for version-9ac8595712b447a7', 'Oct 21'],
  ['v2.7.9', 'Fixed a version issue on inject', 'Oct 16'],
  ['v2.7.8', 'Updated for version-f1f155f345014c8e', 'Oct 16'],
  ['v2.7.7', 'Updated for version-7a0c6d10fcb34a2c', 'Oct 15'],
  ['v2.7.6', 'Luau 0.741 → 0.742 · Added support for RBXTransport (fixed raknet)', 'Oct 11'],
]

function Logo() { return <div className="brand"><span className="brand-mark" aria-hidden="true">≋</span><b>Real</b></div> }
function Topbar({ area, setArea }: { area: Area; setArea: (a: Area) => void }) {
  return <header className="topbar"><Logo /><nav className="topnav">
    <button className={area === 'home' ? 'active' : ''} onClick={() => setArea('home')} aria-label="Home"><Home size={17}/></button>
    <button className={area === 'editor' ? 'active' : ''} onClick={() => setArea('editor')} aria-label="Editor"><Code2 size={17}/></button>
    <button className={area === 'hub' ? 'active' : ''} onClick={() => setArea('hub')} aria-label="Script hub"><Globe size={17}/></button>
    <button className={area === 'roblox' ? 'active' : ''} onClick={() => setArea('roblox')} aria-label="Roblox settings"><Package size={17}/></button>
    <button className={area === 'settings' ? 'active' : ''} onClick={() => setArea('settings')} aria-label="Settings"><Settings size={17}/></button>
  </nav><div className="window-actions"><button aria-label="Minimize">−</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></div></header>
}

function HomeSidebar({ page, setPage }: { page: HomePage; setPage: (p: HomePage) => void }) {
  return <aside className="sidebar"><div className="side-title">Home <ChevronLeft size={16}/></div><div className="side-links">
    {([[Library, 'Overview'], [UserRound, 'Account'], [FileCode2, 'Update Log'], [Activity, 'Recent Scripts']] as const).map(([Icon, label]) => <button key={label} className={page === label ? 'selected' : ''} onClick={() => setPage(label as HomePage)}><Icon size={15}/><span>{label}</span></button>)}
  </div><div className="social-links"><a><MessageCircle size={15}/><span><b>Discord</b><small>discord.gg/projectreal</small></span></a><a><Globe size={15}/><span><b>Website</b><small>projectreal.gg</small></span></a></div><Profile /></aside>
}
function Profile() { return <div className="profile"><span className="avatar">●</span><span><b>los</b><small>Signed in</small></span><MoreVertical size={15}/></div> }
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) { return <div className={`card ${className}`}>{children}</div> }
function Overview() { return <section className="content"><h1>Overview</h1><div className="overview-grid"><Card><small>Account</small><strong><span className="avatar mini">●</span> los</strong></Card><Card className="right"><small>Plan</small><strong>Free</strong></Card><Card className="wide"><div><small>License</small><strong>Active License</strong><em>Valid Until 30 окт. 2026 г.</em></div><div className="align-right"><small>Time Remaining</small><strong>1h 5m</strong></div></Card><Card><small>Real Version</small><strong>2.7.10</strong></Card><Card><small>Real Status</small><strong className="orange">Downgrade required</strong><em>Open downgrade guide <ArrowUpRight size={11}/></em></Card><Card><small>Supported Roblox</small><strong>version-9ac8595712b447a7</strong></Card><Card><small>Latest Roblox</small><strong>version-5a21b87bbc2641cf</strong></Card><Card className="wide"><small>Executor Test Results</small><em>Open compatibility details for current executors. <ArrowUpRight size={11}/></em></Card></div><div className="section-label">What&apos;s New <span>All updates <ArrowUpRight size={11}/></span></div></section> }
function UpdateLog() { return <section className="content"><h1>Update Log</h1><Card className="log-card">{changelog.map(([version, text, date], i) => <div className="log-row" key={version}><div><strong>{version}</strong>{i === 0 && <b className="latest">LATEST</b>}<p>· &nbsp;{text}</p></div><small>{date}</small></div>)}</Card></section> }
function RecentScripts() { return <section className="content"><div className="content-head"><h1>Recent Scripts</h1><span>See All <ArrowUpRight size={11}/></span></div><Card className="script-list">{scripts.map(([name, meta, image]) => <button className="script-row" key={name}><img src={image} alt=""/><span><b>{name}</b><small>{meta}</small></span><ArrowUpRight size={13}/></button>)}</Card></section> }
function Account() { return <section className="content"><h1>Account</h1><Card><div className="account-head"><span className="avatar large">●</span><div><strong>los</strong><small>los@example.com</small></div><button className="light-button">Sign out</button></div></Card></section> }
function HomeView() { const [page, setPage] = useState<HomePage>('Overview'); return <><HomeSidebar page={page} setPage={setPage}/>{page === 'Overview' ? <Overview/> : page === 'Update Log' ? <UpdateLog/> : page === 'Recent Scripts' ? <RecentScripts/> : <Account/>}</> }

function EditorView() { const [menu, setMenu] = useState(false); const [tab, setTab] = useState<'output' | 'terminal'>('output'); return <div className="editor-view"><aside className="explorer"><div className="explorer-title">Explorer <ChevronLeft size={15}/><Settings size={14}/></div><div className="search"><Search size={14}/>Search files...</div><button className="tree" onClick={() => setMenu(!menu)}><ChevronRight size={13}/><Folder size={15}/>Cloud Scripts <i>1</i></button>{menu && <div className="context-menu"><button><FileCode2/>New File</button><button><FolderPlus/>New Folder</button><button><Folder/>Open in Explorer</button><button><Globe/>View on Website</button></div>}<button className="tree"><ChevronRight size={13}/><RefreshCw size={15}/>Auto-Execute</button></aside><main className="code-area"><div className="editor-tabs"><span><Folder size={13}/>InfiniteYield.luau <X size={12}/></span><Plus size={15}/><span className="split">▥</span></div><div className="toolbar"><button><Play size={14}/>Execute</button><button><Eraser size={14}/>Clear</button><button><Folder size={14}/>Open</button><button><ArrowDownToLine size={14}/>Save</button><button><Copy size={14}/>Copy</button><button><Package size={14}/>Clients</button><button className="inject"><Zap size={14}/>Inject</button></div><pre><span>1</span> <code><b>loadstring</b>(game:HttpGet(<i>&quot;https://raw.githubusercontent.com/EdgeIy/infiniteyield/master/source&quot;</i>))()</code></pre><div className="output"><div className="output-tabs"><button onClick={() => setTab('output')} className={tab === 'output' ? 'active' : ''}>↗ Problems</button><button onClick={() => setTab('output')} className={tab === 'output' ? 'active' : ''}>Roblox Output</button><button onClick={() => setTab('terminal')} className={tab === 'terminal' ? 'active' : ''}>Terminal <b>5</b></button><span>Injected <em>#8128</em>⌃</span></div><div className="output-tools"><Search size={14}/>Search output...<button>◉ 13arty13</button><span>⊘ Block　 Copy　⌄ Save　 Clear</span></div>{tab === 'output' ? <div className="empty">〉<br/>No output yet</div> : <div className="terminal-lines"><p>17:28:36　<b>×35</b> Script executed</p><p>17:28:02　Lost connection to Roblox</p><p>18:22:08　Injecting into client 8128</p><p className="green">18:22:10　Successfully injected into client 8128</p><p>18:22:12　<b>×2</b> Script executed</p></div>}</div><footer>⌁ InfiniteYield.luau <span>Ln 1, Col 99　 Spaces: 4　 UTF-8　 Luau</span></footer></main></div> }

function Toggle({ on = false }: { on?: boolean }) { const [enabled, setEnabled] = useState(on); return <button aria-label="Toggle" className={`toggle ${enabled ? 'on' : ''}`} onClick={() => setEnabled(!enabled)}><span/></button> }
const settingsGroups: Record<SettingPage, { icon: any; rows: [string, string, 'toggle' | 'button' | 'slider', boolean?][] }> = {
  Roblox: { icon: Package, rows: [] }, Client: { icon: Monitor, rows: [] }, Appearance: { icon: Palette, rows: [] }, Window: { icon: Monitor, rows: [['Always on Top', 'Keep Real above all other windows', 'toggle'], ['Capture Privacy', 'Prevent screen capture and recording of the window', 'toggle'], ['Save Window Size', 'Remember window dimensions and restore them on next launch', 'toggle'], ['Window Resizing', 'Allow window resizing', 'toggle', true], ['System Tray on Close', 'Hide to system tray instead of closing', 'toggle', true], ['Start on Boot', 'Launch Saturn automatically when Windows starts', 'toggle']] }, Editor: { icon: Code2, rows: [['Minimap', 'Show a miniature code overview on the right side of the editor', 'toggle', true], ['Executor Warnings', 'Flag Real-specific issues like blocked hosts or invalid crypt algorithms.', 'toggle', true], ['Code Folding', 'Enable collapsible code blocks in the editor', 'toggle', true], ['Smooth Scrolling', 'Animate scrolling inside the editor', 'toggle', true], ['Sticky Scroll', 'Show the current scope headers pinned at the top while scrolling', 'toggle'], ['Scroll Past End', 'Allow scrolling beyond the last line of the file', 'toggle'], ['Script Tab Preview', 'Show a small code preview when hovering script tabs', 'toggle', true]] }, Terminal: { icon: Terminal, rows: [['Hide Terminal', 'Permanently hide the terminal panel', 'toggle'], ['Auto-open Console', 'Open the console panel automatically on new output', 'toggle'], ['Pin Terminal', 'Keep the console docked and always visible', 'toggle'], ['Terminal Opacity', 'Adjust the transparency of the terminal panel', 'slider', true], ['Clear Terminal on Disconnect', 'Automatically clear the terminal when connection to Roblox is lost', 'toggle'], ['Max Output Lines', 'Limit how many lines the console keeps before trimming the oldest', 'slider']] }, Behavior: { icon: SlidersHorizontal, rows: [['Streamer Mode', 'Blur usernames, IDs, avatars and keys until hovered', 'toggle'], ['Auto-Enable While Recording', 'Turn Streamer Mode on automatically when OBS or other capture software is running', 'toggle', true], ['Auto Save', 'Automatically save files to disk while typing', 'toggle'], ['Confirm on Close', 'Ask before closing a tab', 'toggle', true], ['Save Tabs on Exit', 'Restore open tabs when you reopen', 'toggle', true]] }, Keybinds: { icon: SquareTerminal, rows: [['Toggle Saturn', 'Show or hide Saturn with a key or mouse button', 'button'], ['Internal UI', "Toggle Saturn's internal client UI", 'button'], ['Execute Script', 'Editor keyboard shortcut', 'button'], ['Inject', 'Editor keyboard shortcut', 'button'], ['New Script Tab', 'Editor keyboard shortcut', 'button'], ['Close Current Tab', 'Editor keyboard shortcut', 'button'], ['Open File', 'Editor keyboard shortcut', 'button']] }, Connections: { icon: Link2, rows: [] }
}
function SettingsView({ initialPage = 'Appearance' }: { initialPage?: SettingPage }) { const [page, setPage] = useState<SettingPage>(initialPage); return <><aside className="settings-sidebar"><div className="side-title">Settings <ChevronLeft size={16}/></div><div className="search"><Search size={14}/>Search...</div>{(Object.keys(settingsGroups) as SettingPage[]).map(name => { const Icon = settingsGroups[name].icon; return <button key={name} className={name === page ? 'selected' : ''} onClick={() => setPage(name)}><Icon size={15}/><span>{name}</span></button>})}</aside><section className="settings-content"><h1>{page}</h1>{page === 'Appearance' ? <Appearance/> : page === 'Roblox' ? <Roblox/> : page === 'Connections' ? <Connections/> : <SettingRows page={page}/>}</section></> }
function Appearance() { const themes = ['Dark', 'Blue', 'Purple', 'Red', 'Orange', 'Pink', 'Sakura', 'Green', 'Teal', 'Cyan', 'Yellow', 'Indigo', 'Light']; const [selected, setSelected] = useState('Dark'); return <><p className="eyebrow">THEME</p><Card className="theme-card"><div className="theme-header"><Palette size={16}/><div><strong>Theme</strong><small>Overall colour scheme applied to the entire application</small></div><button className="select">Color Themes⌄</button></div><div className="themes"><button className="add-theme" onClick={() => setSelected('Custom')}><Plus/>Add Custom Theme</button>{themes.map((theme, i) => <button className={`theme ${theme === selected ? 'chosen' : ''}`} key={theme} onClick={() => setSelected(theme)}><span className={`swatch swatch-${i}`}/><b>{theme}</b></button>)}</div><div className="theme-toast" aria-live="polite">{selected} theme active</div></Card></> }
function Roblox() { return <><p className="eyebrow">DOWNLOAD</p><Card className="roblox-download"><span className="roblox-icon">◆</span><div><strong>Roblox</strong><small>Roblox Corporation</small><span className="version">version-9ac8595712b447a7⌄</span><em>Supported</em></div><button className="light-button"><Play size={13}/> Launch</button></Card><p className="eyebrow">INSTALLED VERSIONS</p><Card>{['version-5a21b87bbc2641cf', 'version-9ac8595712b447a7'].map((v, i) => <div className="version-row" key={v}><span className="roblox-icon small">◆</span><div><strong>Roblox <em className={i ? 'supported' : ''}>{i ? 'Supported' : 'Unsupported'}</em></strong><small>{v}</small></div><button className="light-button"><Play size={13}/> Launch</button></div>)}</Card></> }
function Connections() { return <><p className="eyebrow">REAL MCP</p><Card className="connection"><Link2/><div><strong>Saturn MCP <small>Stopped</small></strong><p>Let AI write and run Roblox code for you with Saturn MCP. Start the server, then set it up in Claude Code, Claude Desktop, Cursor, Codex, Grok, Antigravity, Gemini CLI, OpenCode, LM Studio, OpenClaw or ZCode below.</p></div><button className="light-button">◉ Start</button></Card><p className="eyebrow">GITHUB GISTS</p><Card className="connection"><GithubMark/><div><strong>Connect GitHub Gists</strong><p>Connect with GitHub to browse and save gist scripts from Saturn.</p></div><button className="light-button">Connect GitHub</button></Card></> }
function GithubMark() { return <span className="github-mark">●</span> }
function SettingRows({ page }: { page: SettingPage }) { return <><p className="eyebrow">{page === 'Terminal' ? 'DISPLAY' : page === 'Keybinds' ? 'KEYBINDS' : page === 'Behavior' ? 'WINDOWS' : 'FEATURES'}</p><Card className="setting-card">{settingsGroups[page].rows.map(([title, desc, kind, on], i) => <div className="setting-row" key={title}><span className="setting-icon">{kind === 'toggle' ? <SlidersHorizontal size={16}/> : kind === 'slider' ? <SlidersHorizontal size={16}/> : <SquareTerminal size={16}/>}</span><div><strong>{title}</strong><small>{desc}</small></div>{kind === 'toggle' ? <Toggle on={on}/> : kind === 'slider' ? <><input type="range" defaultValue={on ? 100 : 35}/><span className="value">{on ? '100%' : '1000'}</span></> : <button className="key">{i === 0 ? 'Not set' : i === 1 ? 'Insert' : i === 2 ? 'F5' : i === 3 ? 'F6' : 'Ctrl+' + (i === 4 ? 'T' : 'W')}</button>}</div>)}</Card></> }
function HubView() { const [section, setSection] = useState<'Browse' | 'Saved' | 'Recent'>('Browse'); const [query, setQuery] = useState(''); const [saved, setSaved] = useState<string[]>([]); const items = [['TEMPO HUB - 350+ GAMES','Universal Script'],['Overflow #1 OP','Script hub'],['Flow Hub | 35 Games | Updated','Script hub'],['Quantum Onyx Project',''],['Night Hub - Hop Boss','Blox Fruits'],['Rise Blade Ball | KEYLESS','[UPD] Blade Ball']] as const; const visible = items.filter(([title]) => (!query || title.toLowerCase().includes(query.toLowerCase())) && (section !== 'Saved' || saved.includes(title))); return <div className="hub-view"><aside className="hub-sidebar"><div className="side-title">Script Hub</div><div className="search"><Search size={14}/><input aria-label="Search scripts" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search scripts..."/></div>{(['Browse','Saved','Recent'] as const).map(name => <button key={name} className={section === name ? 'selected' : ''} onClick={() => setSection(name)}>{name === 'Browse' ? <Globe size={15}/> : name === 'Saved' ? <Library size={15}/> : <Activity size={15}/>} {name}</button>)}<div className="hub-bottom"><small>✦ SOURCES</small><b>All sources</b><button onClick={() => setQuery('')}><SlidersHorizontal size={14}/>Filters <i>2</i></button></div></aside><section className="hub-content"><div className="content-head"><h1><span className="spark">✦</span> {section} <small>?</small></h1></div><div className="hub-grid">{visible.map(([title, type], i) => <Card className="hub-card" key={title}><button className="hub-card-button" onClick={() => setSaved(saved.includes(title) ? saved.filter(item => item !== title) : [...saved, title])}><div className={`hub-image h${i}`}><span>✦</span><b>{i === 0 ? 'TEMPO' : i === 1 ? 'OVERFLOW' : i === 2 ? 'flow.hub' : i === 5 ? 'Rise' : 'HUB'}</b></div><small>{type}</small><strong>{title}</strong><p>◉ {i ? '2.9M' : '369'} · ◷ {i + 2}d ago　 {saved.includes(title) ? '★ Saved' : '☆ Save'}</p></button>{i === 0 && <button className="execute" onClick={() => setSection('Recent')}><Play size={14}/> Execute</button>}</Card>)}</div></section></div> }
export default function Page() { const [area, setArea] = useState<Area>('home'); return <main className="app-shell"><Topbar area={area} setArea={setArea}/>{area === 'home' && <HomeView/>}{area === 'editor' && <EditorView/>}{area === 'hub' && <HubView/>}{area === 'settings' && <SettingsView initialPage="Appearance"/>}{area === 'roblox' && <SettingsView initialPage="Roblox"/>}</main> }
