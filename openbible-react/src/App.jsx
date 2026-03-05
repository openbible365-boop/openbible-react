import { useState, useEffect, useRef, useCallback } from 'react';
import { t, getInitialLang, saveLang } from './data/i18n';
import { bibleData, mockCommentaries } from './data/bibleData';
import { OT_BOOKS, NT_BOOKS, BOOK_CHAPTERS, bookDisplayName, getChLabel, refLabel, AI_SUMMARIES, CROSS_REFS, VERSE_TIMESTAMPS } from './data/constants';

function App() {
    const [book, setBook] = useState('gen');
    const [chapter, setChapter] = useState('1');
    const [version, setVersion] = useState('cuv');
    const [lang, setLangState] = useState(getInitialLang());
    const [theme, setTheme] = useState(localStorage.getItem('ob_theme') || 'light');
    const [selection, setSelection] = useState(new Set());
    const [highlights, setHighlights] = useState({});
    const [notes, setNotes] = useState(JSON.parse(localStorage.getItem('ob_notes') || '[]'));
    const [bookmarks, setBookmarks] = useState(JSON.parse(localStorage.getItem('ob_bookmarks') || '[]'));
    const [view, setView] = useState('reading');
    const [panelTab, setPanelTab] = useState('ai');
    const [fontSize, setFontSize] = useState(18);
    const [navHidden, setNavHidden] = useState(false);
    const [panelHidden, setPanelHidden] = useState(false);
    const [testament, setTestament] = useState('ot');
    const [toastMsg, setToastMsg] = useState('');
    const [toastVisible, setToastVisible] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [chapterPickerOpen, setChapterPickerOpen] = useState(false);
    const [pickerBook, setPickerBook] = useState(null);
    const [ctxMenu, setCtxMenu] = useState({ visible: false, x: 0, y: 0 });
    const [authModal, setAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState('login');
    const [authUser, setAuthUser] = useState(() => { try { return JSON.parse(localStorage.getItem('ob_user')); } catch { return null; } });
    const [authError, setAuthError] = useState('');
    const [videoModal, setVideoModal] = useState({ open: false, title: '' });
    const [audioBar, setAudioBar] = useState(false);
    const [aiSection, setAiSection] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiText, setAiText] = useState('');
    const [commContent, setCommContent] = useState(null);
    const [crossContent, setCrossContent] = useState(null);
    const [runBtnText, setRunBtnText] = useState('');
    const [runBtnDisabled, setRunBtnDisabled] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
    const [aiMessages, setAiMessages] = useState([]);
    const [playing, setPlaying] = useState(false);
    const [simTime, setSimTime] = useState(0);
    const [followAlong, setFollowAlong] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(1);
    const lastRef = useRef(null);
    const simTimer = useRef(null);
    const noteInputRef = useRef(null);
    const aiInputRef = useRef(null);
    const searchInputRef = useRef(null);
    const touchStartY = useRef(0);
    const SIM_DURATION = 180;

    const T = useCallback((key) => t(lang, key), [lang]);

    // Theme
    useEffect(() => { document.body.setAttribute('data-theme', theme); localStorage.setItem('ob_theme', theme); }, [theme]);
    useEffect(() => { if (!localStorage.getItem('ob_theme') && window.matchMedia('(prefers-color-scheme:dark)').matches) setTheme('dark'); }, []);
    useEffect(() => { document.documentElement.style.setProperty('--font-size-verse', fontSize + 'px'); }, [fontSize]);

    // Toast
    const showToast = useCallback((msg) => { setToastMsg(msg); setToastVisible(true); setTimeout(() => setToastVisible(false), 2500); }, []);

    // Lang change
    const changeLang = useCallback((l) => {
        setLangState(l); saveLang(l);
        if (l === 'ko' && version === 'cuv') setVersion('krv');
        else if (l === 'en' && version === 'cuv') setVersion('kjv');
        else if (l === 'zh' && version === 'krv') setVersion('cuv');
    }, [version]);

    // Navigate
    const navigateTo = useCallback((b, ch) => { setBook(b); setChapter(String(ch || 1)); setSelection(new Set()); lastRef.current = null; setChapterPickerOpen(false); setAiSection(false); }, []);

    const goChapter = useCallback((delta) => {
        const newCh = +chapter + delta; const maxCh = BOOK_CHAPTERS[book] || 1;
        if (newCh < 1 || newCh > maxCh) return;
        setChapter(String(newCh)); setSelection(new Set()); lastRef.current = null; setAiSection(false);
    }, [chapter, book]);

    // Verse click
    const handleVerseClick = useCallback((ref, e) => {
        e.preventDefault();
        setSelection(prev => {
            const next = new Set(prev);
            if (e.shiftKey && lastRef.current && lastRef.current !== ref) {
                const verses = document.querySelectorAll('.verse[data-ref]');
                const refs = [...verses].map(v => v.dataset.ref);
                const si = refs.indexOf(lastRef.current), ei = refs.indexOf(ref);
                if (si >= 0 && ei >= 0) { const [s, e2] = si < ei ? [si, ei] : [ei, si]; for (let i = s; i <= e2; i++) next.add(refs[i]); }
            } else { if (next.has(ref)) next.delete(ref); else next.add(ref); }
            lastRef.current = ref;
            return next;
        });
        if (panelTab === 'ai') setPanelTab('study');
        setAiSection(false);
    }, [panelTab]);

    // Highlight color
    const applyColor = useCallback((color) => {
        setHighlights(prev => { const next = { ...prev }; selection.forEach(ref => { if (color) next[ref] = color; else delete next[ref]; }); return next; });
        showToast(color ? '已应用颜色标注' : '已清除标注');
    }, [selection, showToast]);

    // Copy
    const copySelection = useCallback(() => {
        if (selection.size === 0) return;
        const data = bibleData[version]?.[book]?.[chapter]; if (!data) return;
        const lines = [...selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2]).map(ref => { const vn = ref.split('-')[2]; const v = data.find(v => String(v.verse) === vn); return v ? `${vn} ${v.text}` : ''; }).filter(Boolean);
        navigator.clipboard.writeText(`${refLabel(selection, lang)}\n${lines.join('\n')}`).then(() => showToast(T('toast.copied')));
    }, [selection, version, book, chapter, lang, showToast, T]);

    // AI Analysis
    const runAIAnalysis = useCallback(() => {
        if (selection.size === 0) { showToast(T('toast.no-sel')); return; }
        setAiSection(true); setAiLoading(true); setRunBtnDisabled(true);
        setRunBtnText(lang === 'ko' ? '분석 중...' : lang === 'en' ? 'Analyzing...' : '分析中...');
        const firstRef = [...selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2])[0];
        setTimeout(() => {
            setAiLoading(false);
            setAiText(AI_SUMMARIES[firstRef] || (lang === 'ko' ? '사전 분석 없음.' : lang === 'en' ? 'No preset analysis.' : '该节暂无预置解析'));
            setCommContent(mockCommentaries[firstRef] || null);
            setCrossContent(CROSS_REFS[firstRef] || null);
            setRunBtnDisabled(false);
            setRunBtnText(lang === 'ko' ? '완료' : lang === 'en' ? 'Done' : '已完成');
        }, 800);
    }, [selection, lang, showToast, T]);

    // Notes
    const saveNote = useCallback(() => {
        const text = noteInputRef.current?.value.trim(); if (!text) return;
        const note = { ref: selection.size > 0 ? refLabel(selection, lang) : '（无经文）', text, date: new Date().toLocaleDateString('zh-CN') };
        const newNotes = [note, ...notes]; setNotes(newNotes); localStorage.setItem('ob_notes', JSON.stringify(newNotes));
        noteInputRef.current.value = ''; showToast(T('toast.saved'));
    }, [selection, lang, notes, showToast, T]);

    const deleteNote = useCallback((i) => { const n = [...notes]; n.splice(i, 1); setNotes(n); localStorage.setItem('ob_notes', JSON.stringify(n)); showToast(T('toast.deleted')); }, [notes, showToast, T]);

    // Bookmarks
    const addBookmark = useCallback(() => {
        if (selection.size === 0) { showToast(T('toast.no-sel')); return; }
        const data = bibleData[version]?.[book]?.[chapter];
        const firstRef = [...selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2])[0];
        const vn = firstRef.split('-')[2]; const v = data?.find(v => String(v.verse) === vn);
        const bm = { ref: refLabel(selection, lang), text: v?.text || '', book, chapter };
        if (!bookmarks.find(b => b.ref === bm.ref)) { const newBm = [bm, ...bookmarks]; setBookmarks(newBm); localStorage.setItem('ob_bookmarks', JSON.stringify(newBm)); showToast(T('toast.bm-added')); }
        else showToast(T('toast.bm-exists'));
    }, [selection, version, book, chapter, lang, bookmarks, showToast, T]);

    const deleteBookmark = useCallback((i) => { const b = [...bookmarks]; b.splice(i, 1); setBookmarks(b); localStorage.setItem('ob_bookmarks', JSON.stringify(b)); }, [bookmarks]);

    // AI Chat
    const sendAIQuestion = useCallback(() => {
        const q = aiInputRef.current?.value.trim(); if (!q) return; aiInputRef.current.value = '';
        const ref = selection.size > 0 ? refLabel(selection, lang) : null;
        const ctx = ref ? `关于${ref}：` : '';
        setAiMessages(prev => [...prev, { type: 'user', text: q }, { type: 'loading', id: Date.now() }]);
        setTimeout(() => {
            const responses = [`${ctx}这是一个很好的问题。根据圣经的教导，神的话语是我们信仰与生活的最高准则。`, `${ctx}从神学角度来看，这里涉及到救赎历史中神的主权与人的责任之间的张力。`, `${ctx}在迦太基大公会议确立的正典范围内，这段经文被视为对弥赛亚应许的预表。`];
            setAiMessages(prev => prev.map(m => m.type === 'loading' ? { type: 'ai', text: responses[Math.floor(Math.random() * responses.length)] } : m));
        }, 1200);
    }, [selection, lang]);

    // Search
    const doSearch = useCallback((query) => {
        if (!query.trim()) return [];
        const found = []; const versions = bibleData[version] || {};
        Object.entries(versions).forEach(([bk, chapters]) => { if (typeof chapters !== 'object') return; Object.entries(chapters).forEach(([ch, verses]) => { if (!Array.isArray(verses)) return; verses.forEach(v => { if (v.text && v.text.includes(query)) found.push({ book: bk, ch, verse: v.verse, text: v.text }); }); }); });
        return found.slice(0, 40);
    }, [version]);

    // Auth
    const doLogin = useCallback((u, p) => { if (!u || !p) { setAuthError('请填写所有字段'); return; } const user = { username: u, avatar: u[0].toUpperCase() }; localStorage.setItem('ob_user', JSON.stringify(user)); setAuthUser(user); setAuthModal(false); showToast(T('toast.login-ok')); }, [showToast, T]);
    const doRegister = useCallback((u, e, p) => { if (!u || !e || !p) { setAuthError('请填写所有字段'); return; } if (p.length < 6) { setAuthError('密码至少6位'); return; } const user = { username: u, email: e, avatar: u[0].toUpperCase() }; localStorage.setItem('ob_user', JSON.stringify(user)); setAuthUser(user); setAuthModal(false); showToast(T('toast.register-ok')); }, [showToast, T]);
    const doLogout = useCallback(() => { localStorage.removeItem('ob_user'); setAuthUser(null); showToast(T('toast.logout-ok')); }, [showToast, T]);

    // Audio player simulation
    useEffect(() => {
        if (playing) {
            simTimer.current = setInterval(() => { setSimTime(prev => { const next = prev + 0.5 * playbackSpeed; if (next >= SIM_DURATION) { clearInterval(simTimer.current); setPlaying(false); return SIM_DURATION; } return next; }); }, 500);
        } else { if (simTimer.current) clearInterval(simTimer.current); }
        return () => { if (simTimer.current) clearInterval(simTimer.current); };
    }, [playing, playbackSpeed]);

    // Keyboard shortcuts
    useEffect(() => {
        const handler = (e) => {
            if (e.key === 'Escape') { setSearchOpen(false); setChapterPickerOpen(false); setCtxMenu({ visible: false, x: 0, y: 0 }); if (window.innerWidth <= 768) { setMobilePanelOpen(false); } }
            if (e.key === '/' && !e.target.matches('input,textarea')) { e.preventDefault(); setSearchOpen(true); }
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, []);

    // Click outside ctx menu
    useEffect(() => { const h = () => setCtxMenu({ visible: false, x: 0, y: 0 }); document.addEventListener('click', h); return () => document.removeEventListener('click', h); }, []);

    const fmtTime = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const data = bibleData[version]?.[book]?.[chapter];
    const maxCh = BOOK_CHAPTERS[book] || 1;
    const bkName = bookDisplayName(book, lang);
    const chLabel = getChLabel(chapter, lang);
    const books = testament === 'ot' ? OT_BOOKS : NT_BOOKS;
    const chWord = lang === 'ko' ? '장' : lang === 'en' ? 'ch' : '章';
    const searchResults = searchOpen ? doSearch(searchQuery) : [];
    const selRef = refLabel(selection, lang);

    return (
        <>
            <div id="app" className={`app-shell${navHidden ? ' nav-hidden' : ''}${panelHidden ? ' panel-hidden' : ''}`}>

                {/* LEFT NAV */}
                <aside id="left-nav" className={`left-nav${mobileNavOpen ? ' mobile-open' : ''}`}>
                    <div className="nav-brand">
                        <span className="brand-icon"><i className="fa-solid fa-book-open-reader"></i></span>
                        <span className="brand-name">OpenBible</span>
                        <button id="nav-collapse-btn" className="icon-btn" title="折叠侧栏" onClick={() => setNavHidden(!navHidden)}>
                            <i className={`fa-solid fa-angles-${navHidden ? 'right' : 'left'}`}></i>
                        </button>
                    </div>
                    <nav className="nav-views">
                        {[['reading', 'fa-book-bible', 'nav.reading'], ['plan', 'fa-calendar-check', 'nav.plan'], ['video', 'fa-circle-play', 'nav.video'], ['audio', 'fa-headphones', 'nav.audio']].map(([v, icon, key]) => (
                            <button key={v} className={`nav-item${view === v ? ' active' : ''}`} data-view={v} onClick={() => { setView(v); setMobileNavOpen(false); }}><i className={`fa-solid ${icon}`}></i><span>{T(key)}</span></button>
                        ))}
                    </nav>
                    <div className="nav-divider"></div>
                    {view === 'reading' && (
                        <div id="bible-nav" className="bible-nav">
                            <div className="testament-toggle">
                                <button className={`testament-btn${testament === 'ot' ? ' active' : ''}`} onClick={() => setTestament('ot')}>{T('nav.ot')}</button>
                                <button className={`testament-btn${testament === 'nt' ? ' active' : ''}`} onClick={() => setTestament('nt')}>{T('nav.nt')}</button>
                            </div>
                            <div id="book-list" className="book-list">
                                {books.map(([key]) => {
                                    const dn = bookDisplayName(key, lang); const active = key === book;
                                    return (<div key={key}>
                                        <button className={`book-btn${active ? ' active' : ''}`} onClick={() => { if (key !== book) navigateTo(key, 1); }}>
                                            <span>{dn}</span><span className="book-abbr">{BOOK_CHAPTERS[key]}{chWord}</span>
                                        </button>
                                        {active && <div className="chapter-chips">{Array.from({ length: BOOK_CHAPTERS[key] || 1 }, (_, i) => i + 1).map(i => (
                                            <button key={i} className={`ch-chip${String(i) === chapter ? ' active' : ''}`} onClick={() => { setChapter(String(i)); setSelection(new Set()); lastRef.current = null; setAiSection(false); }}>{i}</button>
                                        ))}</div>}
                                    </div>);
                                })}
                            </div>
                        </div>
                    )}
                    <div className="nav-bottom">
                        <button className={`nav-item${view === 'settings' ? ' active' : ''}`} data-view="settings" onClick={() => setView('settings')}><i className="fa-solid fa-gear"></i><span>{T('nav.settings')}</span></button>
                        <button id="theme-btn" className="nav-item" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                            <i className={`fa-solid fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i><span>{theme === 'dark' ? T('nav.light') : T('nav.dark')}</span>
                        </button>
                    </div>
                </aside>

                {/* CENTER */}
                <main className="center-col">
                    <header className="top-bar" id="top-bar">
                        <button id="mobile-nav-btn" className="icon-btn mobile-only" onClick={() => { setMobileNavOpen(!mobileNavOpen); setMobilePanelOpen(false); }}><i className="fa-solid fa-bars"></i></button>
                        <button id="nav-toggle-btn" className="icon-btn desktop-nav-toggle" onClick={() => setNavHidden(!navHidden)}><i className="fa-solid fa-bars"></i></button>
                        <div id="reading-breadcrumb" className="breadcrumb-area">
                            <button id="book-ch-btn" className="breadcrumb-btn" onClick={() => { setChapterPickerOpen(true); setPickerBook(null); }}>
                                <span>{bkName}</span><span className="sep">·</span><span>{chLabel}</span>
                                <i className="fa-solid fa-chevron-down" style={{ fontSize: '0.75rem', opacity: 0.5, marginLeft: 4 }}></i>
                            </button>
                            <div className="breadcrumb-sep"></div>
                            <select id="version-select" className="version-pill" value={version} onChange={e => setVersion(e.target.value)}>
                                <option value="cuv">和合本 CUV</option><option value="kjv">KJV</option><option value="niv">NIV</option><option value="krv">개역개정 KRV</option>
                            </select>
                        </div>
                        <div className="top-actions">
                            <div className="lang-switcher-pill" title="Language / 语言 / 언어">
                                {['zh', 'en', 'ko'].map(l => <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => changeLang(l)}>{l === 'zh' ? '中' : l === 'en' ? 'EN' : '한'}</button>)}
                            </div>
                            <button className="pill-action-btn" onClick={() => setAudioBar(true)}><i className="fa-solid fa-headphones"></i> <span>{T('topbar.listen')}</span></button>
                            <button className="icon-btn" onClick={() => { setSearchOpen(true); setSearchQuery(''); }}><i className="fa-solid fa-magnifying-glass"></i></button>
                            <button className="icon-btn" onClick={() => { if (window.innerWidth < 768) { setMobilePanelOpen(!mobilePanelOpen); } else setPanelHidden(!panelHidden); }}><i className="fa-solid fa-sidebar"></i></button>
                            {!authUser ? <button className="pill-action-btn auth-login-pill" onClick={() => { setAuthModal(true); setAuthMode('login'); setAuthError(''); }}><i className="fa-solid fa-user"></i> <span>{T('auth.login')}</span></button>
                                : <div className="auth-user-area" onClick={doLogout}><span className="auth-avatar">{authUser.avatar}</span><span className="auth-username">{authUser.username}</span><button className="auth-logout-btn"><i className="fa-solid fa-right-from-bracket"></i></button></div>}
                        </div>
                    </header>

                    {/* Audio Player Bar */}
                    {audioBar && (
                        <div className="audio-player-bar">
                            <div className="apb-left">
                                <button className="apb-btn apb-play-btn" onClick={() => setPlaying(!playing)}><i className={`fa-solid fa-${playing ? 'pause' : 'play'}`}></i></button>
                                <div className="apb-info"><span className="apb-title">{bkName} 第{chapter}章</span><span className="apb-time">{fmtTime(simTime)} / {fmtTime(SIM_DURATION)}</span></div>
                            </div>
                            <div className="apb-center"><input type="range" className="apb-progress" value={Math.round((simTime / SIM_DURATION) * 100)} min="0" max="100" onChange={e => setSimTime((SIM_DURATION * e.target.value) / 100)} /></div>
                            <div className="apb-right">
                                <span className="apb-label">{T('audio.speed')}</span>
                                <select className="apb-speed" value={playbackSpeed} onChange={e => setPlaybackSpeed(parseFloat(e.target.value))}><option value="0.75">0.75x</option><option value="1">1x</option><option value="1.25">1.25x</option><option value="1.5">1.5x</option><option value="2">2x</option></select>
                                <button className={`apb-btn apb-toggle${followAlong ? ' active' : ''}`} onClick={() => setFollowAlong(!followAlong)}><i className="fa-solid fa-person-walking"></i><span>{T('audio.follow')}</span></button>
                                <button className="apb-btn apb-close-btn" onClick={() => { setAudioBar(false); setPlaying(false); setSimTime(0); }}><i className="fa-solid fa-xmark"></i></button>
                            </div>
                            <audio id="apb-audio"></audio>
                        </div>
                    )}

                    {/* Content Area */}
                    <div className="content-area" id="content-area">
                        {/* READING VIEW */}
                        <div className={`view${view === 'reading' ? ' active-view' : ' hidden-view'}`}>
                            {selection.size > 0 && (
                                <div className="selection-bar">
                                    <span className="sel-count"><i className="fa-solid fa-check-square"></i> {T('sel.selected')} <span>{selection.size}</span> {T('sel.verses')}</span>
                                    <div className="sel-actions">
                                        <button className="sel-btn" onClick={copySelection}><i className="fa-solid fa-copy"></i><span>{T('sel.copy')}</span></button>
                                        <button className="sel-btn" onClick={() => setPanelTab('notes')}><i className="fa-solid fa-note-sticky"></i></button>
                                        <button className="sel-btn" onClick={copySelection}><i className="fa-solid fa-share-nodes"></i></button>
                                        {['#FEF08A', '#BBF7D0', '#BAE6FD', '#FBCFE8', '#DDD6FE'].map(c => <span key={c} className="sel-dot" style={{ background: c }} onClick={() => applyColor(c)}></span>)}
                                        <button className="sel-btn" onClick={() => { setSelection(new Set()); lastRef.current = null; setAiSection(false); }}><i className="fa-solid fa-xmark"></i><span>{T('sel.clear')}</span></button>
                                    </div>
                                </div>
                            )}
                            <div className="chapter-nav">
                                <button className="ch-nav-btn" disabled={chapter === '1'} onClick={() => goChapter(-1)}><i className="fa-solid fa-chevron-left"></i> <span>{T('nav.prev')}</span></button>
                                <span className="ch-nav-label">{bkName} {chapter}</span>
                                <button className="ch-nav-btn" disabled={+chapter >= maxCh} onClick={() => goChapter(1)}><span>{T('nav.next')}</span> <i className="fa-solid fa-chevron-right"></i></button>
                            </div>
                            <div className="bible-text">
                                {!data ? <div className="no-data-state"><i className="fa-solid fa-book"></i><p>{lang === 'ko' ? '해당 버전 데이터가 없습니다' : lang === 'en' ? 'No data available for this version' : '暂无该版本数据'}</p></div>
                                    : <><div className="ch-heading">{bkName} {chLabel}</div>
                                        <div className="verse-wrap">{data.map(v => {
                                            const ref = `${book}-${chapter}-${v.verse}`;
                                            return <span key={ref} className={`verse${selection.has(ref) ? ' selected' : ''}`} data-ref={ref} data-verse={v.verse} {...(highlights[ref] ? { 'data-highlight': highlights[ref] } : {})}
                                                onClick={e => handleVerseClick(ref, e)} onContextMenu={e => { e.preventDefault(); if (!selection.has(ref)) { setSelection(new Set([ref])); lastRef.current = ref; } setCtxMenu({ visible: true, x: Math.min(e.clientX, window.innerWidth - 190), y: Math.min(e.clientY, window.innerHeight - 200) }); }}>
                                                <span className="verse-num">{v.verse}</span>{v.text} </span>;
                                        })}</div></>}
                            </div>
                            <div className="chapter-nav chapter-nav-bottom">
                                <button className="ch-nav-btn" disabled={chapter === '1'} onClick={() => goChapter(-1)}><i className="fa-solid fa-chevron-left"></i> <span>{T('nav.prev')}</span></button>
                                <button className="ch-nav-btn" disabled={+chapter >= maxCh} onClick={() => goChapter(1)}><span>{T('nav.next')}</span> <i className="fa-solid fa-chevron-right"></i></button>
                            </div>
                        </div>

                        {/* PLAN VIEW */}
                        <div className={`view${view === 'plan' ? ' active-view' : ' hidden-view'}`}>
                            <div className="view-header-title"><i className="fa-solid fa-calendar-check"></i> <span>{T('nav.plan')}</span></div>
                            <div className="view-content">
                                <div className="plan-grid">
                                    {[{ day: 'Day 1', date: '3月3日', tasks: ['创世记 1-2', '诗篇 1'], done: [false, true] }, { day: 'Day 2', date: '3月4日', tasks: ['创世记 3-5', '诗篇 2'], done: [false, false] }, { day: 'Day 3', date: '3月5日', tasks: ['创世记 6-9', '诗篇 3-4'], done: [false, false] }, { day: 'Day 4', date: '3月6日', tasks: ['约翰福音 1', '约翰福音 2'], done: [false, false] }, { day: 'Day 5', date: '3月7日', tasks: ['约翰福音 3-4', '诗篇 5'], done: [false, false] }, { day: 'Day 6', date: '3月8日', tasks: ['约翰福音 5-6', '诗篇 6'], done: [false, false] }].map((d, i) => (
                                        <div key={i} className={`plan-card${i === 0 ? ' today-card' : ''}`}>
                                            <div className="plan-day-num">{d.day}</div><div className="plan-date">{d.date}</div>
                                            {d.tasks.map((t2, j) => <div key={j} className={`plan-task${d.done[j] ? ' done' : ''}`}><i className={`fa-solid fa-${d.done[j] ? 'circle-check' : 'circle'}`}></i>{t2}</div>)}
                                        </div>))}
                                </div>
                            </div>
                        </div>

                        {/* VIDEO VIEW */}
                        <div className={`view${view === 'video' ? ' active-view' : ' hidden-view'}`}>
                            <div className="view-header-title"><i className="fa-solid fa-circle-play"></i> <span>{T('nav.video')}</span></div>
                            <div className="view-content">
                                <div className="media-grid">
                                    {[{ title: '创世记的神学意义', series: '旧约导论', dur: '45:32' }, { title: '约翰福音1章深度解析', series: '四福音研读', dur: '38:14' }, { title: '诗篇的诗歌文学', series: '智慧书研读', dur: '52:07' }, { title: '使徒行传：早期教会', series: '新约历史', dur: '41:55' }, { title: '罗马书：因信称义', series: '保罗书信', dur: '63:20' }, { title: '启示录：末世的盼望', series: '末世论', dur: '58:40' }].map((v, i) => {
                                        const colors = ['#e0e7ff', '#fce7f3', '#fef3c7', '#d1fae5', '#ffe4e6', '#f3e8ff'];
                                        return <div key={i} className="media-card" onClick={() => setVideoModal({ open: true, title: v.title })}>
                                            <div className="media-thumb" style={{ background: colors[i % 6] }}><div className="media-play-btn"><i className="fa-solid fa-circle-play"></i></div><div className="media-duration">{v.dur}</div></div>
                                            <div className="media-info"><div className="media-series">{v.series}</div><div className="media-title">{v.title}</div></div>
                                        </div>;
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* AUDIO VIEW */}
                        <div className={`view${view === 'audio' ? ' active-view' : ' hidden-view'}`}>
                            <div className="view-header-title"><i className="fa-solid fa-headphones"></i> <span>{T('nav.audio')}</span></div>
                            <div className="view-content">
                                <div className="audio-list">
                                    {[{ title: '每日灵修：创世记1章', meta: '讲道 · 20分钟', dur: '20:15' }, { title: '圣经朗读：约翰福音全卷', meta: '诵读 · 2小时', dur: '1:58:32' }, { title: '诗篇颂唱：第23篇', meta: '敬拜 · 5分钟', dur: '5:40' }, { title: '早祷：马太福音5章', meta: '灵修 · 15分钟', dur: '14:22' }, { title: '使徒信经讲解', meta: '教义 · 30分钟', dur: '29:55' }].map((a, i) => (
                                        <div key={i} className="audio-card">
                                            <div className="audio-play-circle" onClick={() => setVideoModal({ open: true, title: a.title })}><i className="fa-solid fa-play"></i></div>
                                            <div className="audio-info"><div className="audio-title">{a.title}</div><div className="audio-meta">{a.meta}</div></div>
                                            <div className="audio-dur">{a.dur}</div>
                                        </div>))}
                                </div>
                            </div>
                        </div>

                        {/* SETTINGS VIEW */}
                        <div className={`view${view === 'settings' ? ' active-view' : ' hidden-view'}`}>
                            <div className="view-header-title"><i className="fa-solid fa-gear"></i> <span>{T('nav.settings')}</span></div>
                            <div className="view-content">
                                <div className="settings-section"><div className="settings-section-title">外观</div>
                                    <div className="settings-card">
                                        <div className="settings-row"><div><div className="settings-label">深色模式</div></div><label className="toggle"><input type="checkbox" checked={theme === 'dark'} onChange={e => setTheme(e.target.checked ? 'dark' : 'light')} /><span className="toggle-track"></span></label></div>
                                        <div className="settings-row"><div><div className="settings-label">字体大小</div></div><input type="range" className="range-input" min="14" max="24" value={fontSize} onChange={e => setFontSize(+e.target.value)} /></div>
                                    </div>
                                </div>
                                <div className="settings-section"><div className="settings-section-title">语言</div>
                                    <div className="settings-card"><div className="settings-row"><div className="settings-label">界面语言</div><div className="lang-selector">{['zh', 'en', 'ko'].map(l => <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => changeLang(l)}>{l === 'zh' ? '中文' : l === 'en' ? 'English' : '한국어'}</button>)}</div></div></div>
                                </div>
                                <div className="settings-section"><div className="settings-section-title">数据</div>
                                    <div className="settings-card">
                                        <div className="settings-row"><div><div className="settings-label">笔记数量</div><div className="settings-desc">{notes.length} 条笔记</div></div><button style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem' }} onClick={() => { if (confirm('确认清空所有笔记？')) { setNotes([]); localStorage.removeItem('ob_notes'); showToast('已清空'); } }}>清空笔记</button></div>
                                        <div className="settings-row"><div><div className="settings-label">书签数量</div><div className="settings-desc">{bookmarks.length} 个书签</div></div><button style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem' }} onClick={() => { if (confirm('确认清空所有书签？')) { setBookmarks([]); localStorage.removeItem('ob_bookmarks'); showToast('已清空'); } }}>清空书签</button></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* RIGHT STUDY PANEL */}
                <aside id="study-panel" className={`study-panel${mobilePanelOpen ? ' mobile-open' : ''}`}
                    onTouchStart={e => { touchStartY.current = e.touches[0].clientY; }}
                    onTouchEnd={e => { if (e.changedTouches[0].clientY - touchStartY.current > 80 && window.innerWidth <= 768) { setMobilePanelOpen(false); } }}>
                    <div className="panel-tab-bar">
                        {[['ai', 'fa-sparkles', 'tab.ai'], ['study', 'fa-book-open', 'tab.study'], ['notes', 'fa-note-sticky', 'tab.notes'], ['bookmarks', 'fa-bookmark', 'tab.bookmarks']].map(([tab, icon, key]) => (
                            <button key={tab} className={`panel-tab${panelTab === tab ? ' active' : ''}`} onClick={() => setPanelTab(tab)}><i className={`fa-solid ${icon}`}></i> <span>{T(key)}</span></button>
                        ))}
                    </div>

                    {/* AI Tab */}
                    <div className={`tab-content${panelTab !== 'ai' ? ' hidden' : ''}`}>
                        <div className="panel-section">
                            <div className="ai-search-box">
                                <input ref={aiInputRef} type="text" className="ai-search-input" placeholder={T('ai.placeholder')} onKeyDown={e => { if (e.key === 'Enter') sendAIQuestion(); }} />
                                <button className="ai-search-submit" onClick={sendAIQuestion}><i className="fa-solid fa-paper-plane"></i></button>
                            </div>
                        </div>
                        <div className="ai-messages">
                            <div className="ai-bubble ai-welcome"><div className="ai-bubble-icon"><i className="fa-solid fa-sparkles"></i></div><div className="ai-bubble-text"><p>{T('ai.welcome')}</p><p className="tip-text">💡 <strong>选节：</strong>{T('ai.tip')}</p></div></div>
                            {aiMessages.map((m, i) => m.type === 'user' ? <div key={i} className="ai-bubble user-bubble"><div className="ai-bubble-icon"><i className="fa-solid fa-user"></i></div><div className="ai-bubble-text">{m.text}</div></div>
                                : m.type === 'loading' ? <div key={i} className="ai-bubble"><div className="ai-bubble-icon"><i className="fa-solid fa-sparkles"></i></div><div className="ai-bubble-text"><div className="ai-loading"><span></span><span></span><span></span></div></div></div>
                                    : <div key={i} className="ai-bubble"><div className="ai-bubble-icon"><i className="fa-solid fa-sparkles"></i></div><div className="ai-bubble-text"><p>{m.text}</p></div></div>)}
                        </div>
                    </div>

                    {/* Study Tab */}
                    <div className={`tab-content${panelTab !== 'study' ? ' hidden' : ''}`}>
                        <div className="panel-section verse-ref-section">
                            {selection.size === 0 ? <div className="study-no-selection"><div className="no-sel-icon"><i className="fa-solid fa-hand-pointer"></i></div><p>点击左侧经文<br />查看AI解析与注释</p></div>
                                : <div className="study-selection-display">
                                    <div className="study-ref-pill"><i className="fa-solid fa-book-bible"></i><span>{selRef}</span></div>
                                    <div className="study-verse-block"><div className="study-verse-ref-label">{selRef}</div>{data && [...selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2]).map(ref => { const vn = ref.split('-')[2]; const v = data.find(v => String(v.verse) === vn); return v ? <span key={ref}><sup style={{ fontSize: '0.65em', color: 'var(--accent)', fontWeight: 700, marginRight: 2 }}>{vn}</sup>{v.text} </span> : null; })}</div>
                                    <button className="run-ai-btn" disabled={runBtnDisabled} onClick={runAIAnalysis}>
                                        <i className={`fa-solid ${runBtnDisabled ? 'fa-spinner fa-spin' : runBtnText === (lang === 'ko' ? '완료' : lang === 'en' ? 'Done' : '已完成') ? 'fa-check' : 'fa-sparkles'}`}></i> {runBtnText || (lang === 'ko' ? 'AI 분석' : lang === 'en' ? 'AI Analysis' : 'AI 解析选中经文')}
                                    </button>
                                </div>}
                        </div>
                        {aiSection && <>
                            <div className="panel-section"><div className="section-label"><i className="fa-solid fa-sparkles"></i> AI 经文解析</div><div className="ai-summary-card">{aiLoading ? <div className="ai-loading"><span></span><span></span><span></span></div> : <div className="ai-summary-text"><p>{aiText}</p></div>}</div></div>
                            <div className="panel-section"><div className="section-label"><i className="fa-solid fa-scroll"></i> 注释</div><div>{commContent ? commContent.map((c, i) => <div key={i} className="commentary-item"><div className="commentary-author"><i className="fa-solid fa-user-pen"></i> {c.author}</div><div className="commentary-text" dangerouslySetInnerHTML={{ __html: c.text }}></div></div>) : <p style={{ color: 'var(--text-tertiary)', fontSize: '0.88rem', padding: '8px 0' }}>{lang === 'ko' ? '해설이 없습니다.' : lang === 'en' ? 'No commentary available.' : '暂无该节注释数据'}</p>}</div></div>
                            <div className="panel-section"><div className="section-label"><i className="fa-solid fa-link"></i> 交叉参考</div><div>{crossContent ? <div className="cross-ref-list">{crossContent.map((r, i) => <div key={i} className="cross-ref-item"><i className="fa-solid fa-book-bible"></i>{r}</div>)}</div> : <p style={{ color: 'var(--text-tertiary)', fontSize: '0.88rem', padding: '8px 0' }}>{lang === 'ko' ? '교차 참조 없음.' : lang === 'en' ? 'No cross references.' : '暂无交叉参考数据'}</p>}</div></div>
                        </>}
                    </div>

                    {/* Notes Tab */}
                    <div className={`tab-content${panelTab !== 'notes' ? ' hidden' : ''}`}>
                        <div className="panel-section">
                            <div className="note-context">{selection.size > 0 ? `当前选节：${selRef}` : ''}</div>
                            <div className="note-input-area">
                                <textarea ref={noteInputRef} className="note-textarea" placeholder="添加笔记...（先在左侧选中经文）" onKeyDown={e => { if (e.ctrlKey && e.key === 'Enter') saveNote(); }}></textarea>
                                <button className="save-note-btn" onClick={saveNote}><i className="fa-solid fa-save"></i> 保存笔记</button>
                            </div>
                        </div>
                        <div className="notes-list">
                            {notes.length === 0 ? <div className="empty-state"><i className="fa-solid fa-note-sticky"></i><p>暂无笔记<br /><span>选中经文后添加笔记</span></p></div>
                                : notes.map((n, i) => <div key={i} className="note-card"><div className="note-card-ref"><i className="fa-solid fa-book-bible"></i> {n.ref}</div><div className="note-card-text">{n.text}</div><div className="note-card-date">{n.date} <button style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: '0.75rem', marginLeft: 8 }} onClick={() => deleteNote(i)}><i className="fa-solid fa-trash"></i></button></div></div>)}
                        </div>
                    </div>

                    {/* Bookmarks Tab */}
                    <div className={`tab-content${panelTab !== 'bookmarks' ? ' hidden' : ''}`}>
                        <div className="notes-list">
                            {bookmarks.length === 0 ? <div className="empty-state"><i className="fa-solid fa-bookmark"></i><p>暂无书签<br /><span>选中经文后点击书签标签添加</span></p></div>
                                : bookmarks.map((bm, i) => <div key={i} className="bookmark-card" onClick={() => navigateTo(bm.book, bm.chapter)}><div className="bookmark-ref"><i className="fa-solid fa-bookmark"></i> {bm.ref}</div><div className="bookmark-text">{bm.text}</div><button onClick={e => { e.stopPropagation(); deleteBookmark(i); }} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: '0.75rem', marginTop: 4 }}><i className="fa-solid fa-trash"></i></button></div>)}
                        </div>
                    </div>
                </aside>
            </div>

            {/* OVERLAYS */}
            {/* Search */}
            {searchOpen && <div className="overlay"><div className="overlay-backdrop" onClick={() => setSearchOpen(false)}></div><div className="search-modal"><div className="search-header"><i className="fa-solid fa-magnifying-glass"></i><input ref={searchInputRef} autoFocus type="text" className="search-modal-input" placeholder="搜索经文关键词..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setSearchOpen(false); }} /><button className="icon-btn" onClick={() => setSearchOpen(false)}><i className="fa-solid fa-xmark"></i></button></div>
                <div className="search-results">{searchQuery && searchResults.length === 0 ? <div className="search-empty">未找到相关经文</div> : searchResults.map((r, i) => <div key={i} className="search-result-item" onClick={() => { navigateTo(r.book, r.ch); setSearchOpen(false); }}><div className="search-result-ref">{bookDisplayName(r.book, lang)} {r.ch}:{r.verse}</div><div className="search-result-text" dangerouslySetInnerHTML={{ __html: r.text.replace(new RegExp(searchQuery, 'g'), m => `<mark class="search-highlight">${m}</mark>`) }}></div></div>)}</div></div></div>}

            {/* Chapter Picker */}
            {chapterPickerOpen && <div className="overlay"><div className="overlay-backdrop" onClick={() => setChapterPickerOpen(false)}></div><div className="chapter-picker-modal"><div className="picker-header">{pickerBook && <button className="icon-btn" onClick={() => setPickerBook(null)}><i className="fa-solid fa-arrow-left"></i></button>}<h2>{pickerBook ? bookDisplayName(pickerBook, lang) : '选择书卷'}</h2><button className="icon-btn" onClick={() => setChapterPickerOpen(false)}><i className="fa-solid fa-xmark"></i></button></div>
                {!pickerBook ? <div className="picker-books"><div className="picker-testament-label">旧约</div><div className="book-grid">{OT_BOOKS.map(([k, n]) => <button key={k} className={`picker-book-btn${k === book ? ' selected' : ''}`} onClick={() => setPickerBook(k)}>{bookDisplayName(k, lang)}</button>)}</div><div className="picker-testament-label">新约</div><div className="book-grid">{NT_BOOKS.map(([k, n]) => <button key={k} className={`picker-book-btn${k === book ? ' selected' : ''}`} onClick={() => setPickerBook(k)}>{bookDisplayName(k, lang)}</button>)}</div></div>
                    : <div className="picker-chapters"><div className="chapter-grid">{Array.from({ length: BOOK_CHAPTERS[pickerBook] || 1 }, (_, i) => i + 1).map(i => <button key={i} className={`picker-ch-btn${pickerBook === book && String(i) === chapter ? ' selected' : ''}`} onClick={() => navigateTo(pickerBook, i)}>{i}</button>)}</div></div>}
            </div></div>}

            {/* Context Menu */}
            {ctxMenu.visible && <div className="ctx-menu" style={{ left: ctxMenu.x, top: ctxMenu.y }} onClick={e => e.stopPropagation()}>
                <button className="ctx-item" onClick={() => { copySelection(); setCtxMenu({ visible: false, x: 0, y: 0 }); }}><i className="fa-solid fa-copy"></i> 复制经文</button>
                <button className="ctx-item" onClick={() => { setPanelTab('notes'); setCtxMenu({ visible: false, x: 0, y: 0 }); }}><i className="fa-solid fa-note-sticky"></i> 添加笔记</button>
                <button className="ctx-item" onClick={() => { addBookmark(); setCtxMenu({ visible: false, x: 0, y: 0 }); }}><i className="fa-solid fa-bookmark"></i> 添加书签</button>
                <div className="ctx-sep"></div>
                <div className="ctx-colors">
                    {['#FEF08A', '#BBF7D0', '#BAE6FD', '#FBCFE8', '#DDD6FE'].map(c => <span key={c} className="ctx-color" style={{ background: c }} onClick={() => { applyColor(c); setCtxMenu({ visible: false, x: 0, y: 0 }); }}></span>)}
                    <span className="ctx-color ctx-clear" onClick={() => { applyColor(''); setCtxMenu({ visible: false, x: 0, y: 0 }); }}><i className="fa-solid fa-xmark" style={{ fontSize: '0.6rem' }}></i></span>
                </div>
            </div>}

            {/* Toast */}
            <div className={`toast${toastVisible ? '' : ' hidden'}`}><i className="fa-solid fa-check"></i> <span>{toastMsg}</span></div>

            {/* Bottom Nav (mobile) */}
            <nav className="bottom-nav">
                {[['reading', 'fa-book-bible', '圣经'], ['plan', 'fa-calendar-check', T('nav.plan')]].map(([v, icon, label]) => (
                    <button key={v} className={`bottom-nav-btn${view === v && !mobilePanelOpen ? ' active' : ''}`} onClick={() => { setView(v); setMobilePanelOpen(false); }}><i className={`fa-solid ${icon}`}></i><span>{label}</span></button>
                ))}
                <button className={`bottom-nav-btn${mobilePanelOpen ? ' active' : ''}`} onClick={() => setMobilePanelOpen(!mobilePanelOpen)}><i className="fa-solid fa-sparkles"></i><span>{selection.size > 0 && <span>{selection.size}</span>}</span><span>{T('topbar.panel')}</span></button>
                <button className={`bottom-nav-btn${view === 'audio' && !mobilePanelOpen ? ' active' : ''}`} onClick={() => { setView('audio'); setMobilePanelOpen(false); }}><i className="fa-solid fa-headphones"></i><span>音频</span></button>
                <button className="bottom-nav-btn" onClick={() => { setSearchOpen(true); setSearchQuery(''); }}><i className="fa-solid fa-magnifying-glass"></i><span>{T('topbar.search2')}</span></button>
            </nav>

            {/* Mobile overlay */}
            {(mobileNavOpen || mobilePanelOpen) && <div className="mobile-overlay" onClick={() => { setMobileNavOpen(false); setMobilePanelOpen(false); }}></div>}

            {/* Auth Modal */}
            {authModal && <div className="overlay"><div className="overlay-backdrop" onClick={() => setAuthModal(false)}></div><div className="auth-modal-box">
                <button className="auth-modal-close" onClick={() => setAuthModal(false)}><i className="fa-solid fa-xmark"></i></button>
                <div className="auth-modal-logo"><span className="brand-icon"><i className="fa-solid fa-book-open-reader"></i></span><span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>OpenBible</span></div>
                <h2>{authMode === 'login' ? T('auth.title.login') : T('auth.title.register')}</h2>
                {authMode === 'login' ? <div>
                    <div className="auth-field"><label>{T('auth.username')}</label><input id="auth-login-user" type="text" placeholder="用户名" /></div>
                    <div className="auth-field"><label>{T('auth.password')}</label><input id="auth-login-pass" type="password" placeholder="密码" onKeyDown={e => { if (e.key === 'Enter') doLogin(document.getElementById('auth-login-user').value.trim(), e.target.value); }} /></div>
                    {authError && <p className="auth-error">{authError}</p>}
                    <button className="auth-submit-btn" onClick={() => doLogin(document.getElementById('auth-login-user').value.trim(), document.getElementById('auth-login-pass').value)}><span>{T('auth.login')}</span></button>
                    <p className="auth-switch"><a href="#" onClick={e => { e.preventDefault(); setAuthMode('register'); setAuthError(''); }}>{T('auth.no-account')}</a></p>
                </div> : <div>
                    <div className="auth-field"><label>{T('auth.username')}</label><input id="auth-reg-user" type="text" placeholder="用户名" /></div>
                    <div className="auth-field"><label>{T('auth.email')}</label><input id="auth-reg-email" type="email" placeholder="邮箱" /></div>
                    <div className="auth-field"><label>{T('auth.password')}</label><input id="auth-reg-pass" type="password" placeholder="密码（至少6位）" onKeyDown={e => { if (e.key === 'Enter') doRegister(document.getElementById('auth-reg-user').value.trim(), document.getElementById('auth-reg-email').value.trim(), e.target.value); }} /></div>
                    {authError && <p className="auth-error">{authError}</p>}
                    <button className="auth-submit-btn" onClick={() => doRegister(document.getElementById('auth-reg-user').value.trim(), document.getElementById('auth-reg-email').value.trim(), document.getElementById('auth-reg-pass').value)}><span>{T('auth.register')}</span></button>
                    <p className="auth-switch"><a href="#" onClick={e => { e.preventDefault(); setAuthMode('login'); setAuthError(''); }}>{T('auth.has-account')}</a></p>
                </div>}
                <div className="auth-lang-row">{['zh', 'en', 'ko'].map(l => <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => changeLang(l)}>{l === 'zh' ? '中文' : l === 'en' ? 'English' : '한국어'}</button>)}</div>
            </div></div>}

            {/* Video Modal */}
            {videoModal.open && <div className="overlay"><div className="overlay-backdrop" onClick={() => setVideoModal({ open: false, title: '' })}></div><div className="video-modal-box"><div className="video-modal-header"><span className="video-modal-title">{videoModal.title}</span><button className="icon-btn" onClick={() => setVideoModal({ open: false, title: '' })}><i className="fa-solid fa-xmark"></i></button></div><div className="video-modal-player"><div className="video-placeholder" style={{ display: 'flex' }}><i className="fa-solid fa-circle-play"></i><p>{videoModal.title}</p></div></div></div></div>}
        </>
    );
}

export default App;
