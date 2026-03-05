'use strict';
(function () {
    // ── State ──
    const S = {
        book: 'gen', chapter: '1', version: 'cuv', lang: 'zh', theme: 'light',
        selection: new Set(), lastRef: null, highlights: {},
        notes: JSON.parse(localStorage.getItem('ob_notes') || '[]'),
        bookmarks: JSON.parse(localStorage.getItem('ob_bookmarks') || '[]'),
        view: 'reading', panelTab: 'ai', fontSize: 18, panelOpen: true, navOpen: true
    };

    // ── Book metadata ──
    const OT_BOOKS = [
        ['gen', '创世记'], ['exo', '出埃及记'], ['lev', '利未记'], ['num', '民数记'], ['deu', '申命记'],
        ['jos', '约书亚记'], ['jdg', '士师记'], ['rut', '路得记'], ['1sa', '撒母耳记上'], ['2sa', '撒母耳记下'],
        ['1ki', '列王纪上'], ['2ki', '列王纪下'], ['1ch', '历代志上'], ['2ch', '历代志下'], ['ezr', '以斯拉记'],
        ['neh', '尼希米记'], ['est', '以斯帖记'], ['job', '约伯记'], ['psa', '诗篇'], ['pro', '箴言'],
        ['ecc', '传道书'], ['sng', '雅歌'], ['isa', '以赛亚书'], ['jer', '耶利米书'], ['lam', '耶利米哀歌'],
        ['ezk', '以西结书'], ['dan', '但以理书'], ['hos', '何西阿书'], ['jol', '约珥书'], ['amo', '阿摩司书'],
        ['oba', '俄巴底亚书'], ['jon', '约拿书'], ['mic', '弥迦书'], ['nam', '那鸿书'], ['hab', '哈巴谷书'],
        ['zep', '西番雅书'], ['hag', '哈该书'], ['zec', '撒迦利亚书'], ['mal', '玛拉基书']
    ];
    const NT_BOOKS = [
        ['mat', '马太福音'], ['mrk', '马可福音'], ['luk', '路加福音'], ['jhn', '约翰福音'], ['act', '使徒行传'],
        ['rom', '罗马书'], ['1co', '哥林多前书'], ['2co', '哥林多后书'], ['gal', '加拉太书'], ['eph', '以弗所书'],
        ['php', '腓立比书'], ['col', '歌罗西书'], ['1th', '帖撒罗尼迦前书'], ['2th', '帖撒罗尼迦后书'],
        ['1ti', '提摩太前书'], ['2ti', '提摩太后书'], ['tit', '提多书'], ['phm', '腓利门书'],
        ['heb', '希伯来书'], ['jas', '雅各书'], ['1pe', '彼得前书'], ['2pe', '彼得后书'],
        ['1jn', '约翰壹书'], ['2jn', '约翰贰书'], ['3jn', '约翰叁书'], ['jud', '犹大书'], ['rev', '启示录']
    ];
    const ALL_BOOKS = [...OT_BOOKS, ...NT_BOOKS];
    const BOOK_NAME = Object.fromEntries(ALL_BOOKS.map(([k, v]) => [k, v]));
    const BOOK_CHAPTERS = {
        gen: 50, exo: 40, lev: 27, num: 36, deu: 34, jos: 24, jdg: 21, rut: 4, '1sa': 31, '2sa': 24,
        '1ki': 22, '2ki': 25, '1ch': 29, '2ch': 36, ezr: 10, neh: 13, est: 10, job: 42, psa: 150, pro: 31,
        ecc: 12, sng: 8, isa: 66, jer: 52, lam: 5, ezk: 48, dan: 12, hos: 14, jol: 3, amo: 9, oba: 1,
        jon: 4, mic: 7, nam: 3, hab: 3, zep: 3, hag: 2, zec: 14, mal: 4, mat: 28, mrk: 16, luk: 24,
        jhn: 21, act: 28, rom: 16, '1co': 16, '2co': 13, gal: 6, eph: 6, php: 4, col: 4, '1th': 5,
        '2th': 3, '1ti': 6, '2ti': 4, tit: 3, phm: 1, heb: 13, jas: 5, '1pe': 5, '2pe': 3,
        '1jn': 5, '2jn': 1, '3jn': 1, jud: 1, rev: 22
    };


    // ── AI Summaries ──
    const AI_SUMMARIES = {
        'gen-1-1': '这节经文宣告了整本圣经最核心的真理：神是创造者，宇宙有开始，时间与物质皆为受造。希伯来文"bara"专用于神的创造行动，意味着从无中生有。这不仅反驳了多神教宇宙观，更奠定了圣经整体神学的基础——神超然存在于时间之外，主权地创造了一切。',
        'gen-1-2': '「空虚混沌」（tohu wabhohu）形容无秩序的荒凉状态，但这是神施展大能的舞台。圣灵如母鸟展翅运行在水面，孕育即将展开的创造之工。混沌与黑暗不是终点，而是美善秩序的起点，也预表神在我们生命中的更新。',
        'gen-1-3': '神的第一句话便是"要有光"，光象征真理、生命与神的同在。早于太阳的创造，这光可能指宇宙初始的基本能量，或在属灵层面预表基督。神的话语本身就具有创造大能，祂说有就有，命立就立。',
        'gen-1-4': '神看光是好的——"好"（tov）不仅是美学评价，更是道德与功能上的完满。神将光暗分开，这是宇宙第一次的分别，也预表神在历史中的行动：将圣洁与罪恶分开，将蒙恩与沦亡分开。',
        'gen-1-5': '神称光为昼、称暗为夜。命名在古代文化中代表权柄与主权。"有晚上，有早晨，这是头一日"——希伯来人以晚上为一天之始，这个顺序沿用至犹太传统的安息日计算中。',
        'gen-2-7': '神亲手用地上的尘土造人，吹入生气，人才成为有灵的活人。这描述了人独特的双重本质：物质的身体与神所赐的灵命。这是人与其他受造物最根本的区别——人是按神的形象受造，具有理性、道德和与神相交的能力。',
        'jhn-1-1': '"太初有道"呼应创世记开篇。"道"（希腊文Logos）兼具宇宙理性与神大能话语的含义，在此特指耶稣基督。这节经文从三个角度宣告基督：祂存在于太初、祂与圣父同在（位格区分）、祂本质即神（神性宣告）。',
        'jhn-1-2': '"这道太初与神同在"进一步强调圣子与圣父之间永恒的团契关系。"同在"原文含有面对面、亲密倚靠的意味，描绘三位一体内部的爱与相交——这是无始无终的内在爱，是基督降世之恩的源头。',
        'jhn-1-3': '"万物是藉着他造的"排除了任何将物质视为邪恶的异端可能。基督不仅是救赎主，更是创造的唯一中介，将创世记与约翰福音在神学上完美连接。',
        'jhn-1-4': '"生命在他里头"——基督不只拥有生命，祂本身就是生命的源头（约14:6）。这生命成为人的光，引导人认识神、回归神。脱离这光，人只能在属灵死亡的黑暗中摸索。',
        'jhn-1-5': '"光照在黑暗里"——这句话同时包含两重含义：黑暗无法理解光，也无法熄灭光。即使面对十字架与死亡，光终将得胜。这是对信徒最深的安慰：神的光不会被任何黑暗所征服。',
        'jhn-3-16': '这是整本圣经中最经典的一节。"神爱世人"——原文Kosmos（世界）指堕落、对立于神的全人类，而非仅指美好的创造。神的爱的伟大不在于对象的可爱，而在于神自己主动、无条件的给予。独生子的降世是神全部爱的集中彰显。',
        'psa-23-1': '"耶和华是我的牧者"——这是一句深具亲密性的信仰宣告。用一位东方牧羊人的形象，描绘神与信徒的关系：全然供应、亲自带领、靠近保护。"我必不至缺乏"不是骄傲的宣称，而是基于对神信实的确认，是信心之歌，也是平安之源。'
    };

    const CROSS_REFS = {
        'gen-1-1': ['约翰福音 1:1', '希伯来书 11:3', '诗篇 33:6', '以赛亚书 45:18'],
        'gen-1-2': ['申命记 32:11', '诗篇 104:30', '以赛亚书 40:13'],
        'gen-1-3': ['约翰福音 1:4', '以赛亚书 9:2', '哥林多后书 4:6'],
        'gen-2-7': ['哥林多前书 15:45', '以赛亚书 64:8', '传道书 12:7'],
        'jhn-1-1': ['创世记 1:1', '约翰壹书 1:1', '启示录 19:13'],
        'jhn-1-2': ['箴言 8:22-30', '歌罗西书 1:17'],
        'jhn-1-3': ['歌罗西书 1:16', '希伯来书 1:2'],
        'jhn-1-4': ['约翰福音 14:6', '约翰福音 11:25'],
        'jhn-1-5': ['约翰福音 3:19', '以弗所书 5:8'],
        'jhn-3-16': ['罗马书 5:8', '约翰壹书 4:9', '以弗所书 2:4-5'],
        'psa-23-1': ['诗篇 80:1', '约翰福音 10:11', '以赛亚书 40:11']
    };


    // ── DOM helpers ──
    const $ = id => document.getElementById(id);
    const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
    function showToast(msg, dur = 2500) {
        const t = $('toast'); $('toast-msg').textContent = msg; t.classList.remove('hidden');
        setTimeout(() => t.classList.add('hidden'), dur);
    }

    // ── Theme ──
    function applyTheme(t) {
        S.theme = t; document.body.setAttribute('data-theme', t);
        const btn = $('theme-btn');
        if (btn) btn.innerHTML = t === 'dark'
            ? '<i class="fa-solid fa-sun"></i><span>亮色模式</span>'
            : '<i class="fa-solid fa-moon"></i><span>深色模式</span>';
        localStorage.setItem('ob_theme', t);
    }

    // ── Book name helper ──
    function bookDisplayName(book) {
        const lang = typeof getLang === 'function' ? getLang() : 'zh';
        if (typeof bookNames !== 'undefined' && bookNames[lang]) {
            return bookNames[lang][book] || bookNames['zh'][book] || book;
        }
        return BOOK_NAME[book] || book;
    }

    function getChLabel(chapter) {
        const lang = typeof getLang === 'function' ? getLang() : 'zh';
        if (lang === 'ko') return `제${chapter}장`;
        if (lang === 'en') return `Ch. ${chapter}`;
        return `第${chapter}章`;
    }
    function getVerseWord() {
        const lang = typeof getLang === 'function' ? getLang() : 'zh';
        if (lang === 'ko') return '절';
        if (lang === 'en') return 'verses';
        return '节';
    }

    function refLabel(refs) {
        if (!refs || refs.size === 0) return '';
        const arr = [...refs].sort((a, b) => {
            const [, ca, va] = a.split('-'); const [, cb, vb] = b.split('-');
            return ca !== cb ? +ca - +cb : +va - +vb;
        });
        const [b, ch, v0] = arr[0].split('-');
        const bookName = bookDisplayName(b);
        if (arr.length === 1) return `${bookName} ${ch}:${v0}`;
        // Group by chapter
        const byChap = {};
        arr.forEach(r => { const [, c, v] = r.split('-'); (byChap[c] = byChap[c] || []).push(+v); });
        const parts = Object.entries(byChap).map(([c, vs]) => {
            vs.sort((a, b) => a - b);
            // Merge consecutive into ranges
            const ranges = []; let start = vs[0], end = vs[0];
            for (let i = 1; i < vs.length; i++) {
                if (vs[i] === end + 1) end = vs[i];
                else { ranges.push(start === end ? `${start}` : `${start}-${end}`); start = end = vs[i]; }
            }
            ranges.push(start === end ? `${start}` : `${start}-${end}`);
            return `${c}:${ranges.join(',')}`;
        });
        return `${bookName} ${parts.join('; ')}`;
    }


    // ── Verse Selection (Core) ──
    // Every plain click TOGGLES the verse (cumulative by default)
    // Shift+click fills a range between lastRef and current verse
    function handleVerseClick(ref, e) {
        e.preventDefault();
        if (e.shiftKey && S.lastRef && S.lastRef !== ref) {
            // Shift+click: add range
            fillRange(S.lastRef, ref);
        } else {
            // Plain click: toggle this verse in/out of selection
            if (S.selection.has(ref)) {
                S.selection.delete(ref);
            } else {
                S.selection.add(ref);
            }
        }
        S.lastRef = ref;
        renderVerseStates();
        updateSelectionBar();
        updateStudyPanelRef(); // only update ref pill + verse text, NOT AI
    }

    function fillRange(fromRef, toRef) {
        const verses = [...document.querySelectorAll('.verse[data-ref]')];
        const refs = verses.map(v => v.dataset.ref);
        const si = refs.indexOf(fromRef), ei = refs.indexOf(toRef);
        if (si < 0 || ei < 0) return;
        const [s, e] = si < ei ? [si, ei] : [ei, si];
        for (let i = s; i <= e; i++) S.selection.add(refs[i]);
    }

    function renderVerseStates() {
        document.querySelectorAll('.verse[data-ref]').forEach(v => {
            const ref = v.dataset.ref;
            v.classList.toggle('selected', S.selection.has(ref));
            const hl = S.highlights[ref];
            if (hl) v.setAttribute('data-highlight', hl);
            else v.removeAttribute('data-highlight');
        });
    }

    function updateSelectionBar() {
        const bar = $('selection-bar');
        const cnt = S.selection.size;
        if (!bar) return;
        if (cnt === 0) { bar.classList.add('hidden'); }
        else { bar.classList.remove('hidden'); $('sel-count').textContent = cnt; }
        // Update mobile bottom nav badge
        const badge = $('bottom-sel-badge');
        if (badge) badge.textContent = cnt > 0 ? cnt : '';
        const studyBtn = $('bottom-study-btn');
        if (studyBtn) studyBtn.classList.toggle('active', cnt > 0);
    }

    // ── Apply color highlight ──
    function applyColor(color) {
        S.selection.forEach(ref => {
            if (color) S.highlights[ref] = color;
            else delete S.highlights[ref];
        });
        renderVerseStates();
        showToast(color ? '已应用颜色标注' : '已清除标注');
    }

    // ── Copy selection ──
    function copySelection() {
        if (S.selection.size === 0) return;
        const lines = [];
        const data = bibleData[S.version]?.[S.book]?.[S.chapter];
        if (!data) return;
        [...S.selection].sort((a, b) => {
            return +a.split('-')[2] - +b.split('-')[2];
        }).forEach(ref => {
            const vn = ref.split('-')[2];
            const v = data.find(v => String(v.verse) === vn);
            if (v) lines.push(`${vn} ${v.text}`);
        });
        const refStr = refLabel(S.selection);
        navigator.clipboard.writeText(`${refStr}\n${lines.join('\n')}`).then(() => showToast('已复制到剪贴板'));
    }


    // ── Render Bible Text ──
    function renderBibleText() {
        const container = $('bible-text');
        if (!container) return;
        const data = bibleData[S.version]?.[S.book]?.[S.chapter];
        if (!data) {
            const ndLang = typeof getLang === 'function' ? getLang() : 'zh';
            const ndMsg = ndLang==='ko' ? '해당 버전 데이터가 없습니다' : ndLang==='en' ? 'No data available for this version' : '暂无该版本数据';
            container.innerHTML = `<div class="no-data-state"><i class="fa-solid fa-book"></i><p>${ndMsg}</p></div>`;
            return;
        }
        const bookName = bookDisplayName(S.book);
        const chLabel = getChLabel(S.chapter);
        let html = `<div class="ch-heading">${bookName} ${chLabel}</div>`;
        html += '<div class="verse-wrap">';
        data.forEach(v => {
            const ref = `${S.book}-${S.chapter}-${v.verse}`;
            const isSelected = S.selection.has(ref);
            const hl = S.highlights[ref] ? ` data-highlight="${S.highlights[ref]}"` : '';
            html += `<span class="verse${isSelected ? ' selected' : ''}" data-ref="${ref}" data-verse="${v.verse}" data-text="${v.text.replace(/"/g, '&quot;')}"${hl}><span class="verse-num">${v.verse}</span>${v.text} </span>`;
        });
        html += '</div>';
        container.innerHTML = html;
        container.querySelectorAll('.verse').forEach(vEl => {
            vEl.addEventListener('click', e => handleVerseClick(vEl.dataset.ref, e));
            vEl.addEventListener('contextmenu', e => showCtxMenu(vEl.dataset.ref, e));
        });
        updateChapterNav();
    }

    function updateChapterNav() {
        const chLabel = getChLabel(S.chapter);
        const label = `${bookDisplayName(S.book)} ${S.chapter}`;
        const chNav = $('ch-nav-label'); if (chNav) chNav.textContent = label;
        const bc = $('breadcrumb-book'); if (bc) bc.textContent = bookDisplayName(S.book);
        const bcc = $('breadcrumb-ch'); if(bcc) bcc.textContent = chLabel;
        const maxCh = BOOK_CHAPTERS[S.book] || 1;
        [$('prev-ch'), $('prev-ch-b')].forEach(b => { if (b) b.disabled = S.chapter === '1'; });
        [$('next-ch'), $('next-ch-b')].forEach(b => { if (b) b.disabled = +S.chapter >= maxCh; });
        // Update active book/chapter in left nav
        document.querySelectorAll('.book-btn').forEach(b => b.classList.toggle('active', b.dataset.book === S.book));
        document.querySelectorAll('.ch-chip').forEach(c => c.classList.toggle('active', c.dataset.ch === S.chapter));
    }

    function goChapter(delta) {
        const newCh = +S.chapter + delta;
        const maxCh = BOOK_CHAPTERS[S.book] || 1;
        if (newCh < 1 || newCh > maxCh) return;
        S.chapter = String(newCh);
        S.selection.clear();
        S.lastRef = null;
        renderBibleText();
        updateSelectionBar();
        updateStudyPanel();
        $('content-area').querySelector('.active-view')?.scrollTo(0, 0);
    }

    function navigateTo(book, chapter) {
        S.book = book; S.chapter = String(chapter || 1);
        S.selection.clear(); S.lastRef = null;
        renderBibleText(); updateSelectionBar(); updateStudyPanel();
        renderBookList();
        $('chapter-overlay').classList.add('hidden');
        $('content-area').querySelector('.active-view')?.scrollTo(0, 0);
    }


    // ── Study Panel Update ──
    function updateStudyPanel() {
        const hasSelection = S.selection.size > 0;
        const noSel = document.querySelector('.study-no-selection');
        const selDisp = $('study-selection-display');
        const aiSection = $('study-ai-section');
        const commSection = $('study-comm-section');
        const crossSection = $('study-cross-section');

        if (!hasSelection) {
            noSel?.classList.remove('hidden');
            selDisp?.classList.add('hidden');
            if (aiSection) aiSection.style.display = 'none';
            if (commSection) commSection.style.display = 'none';
            if (crossSection) crossSection.style.display = 'none';
            return;
        }

        noSel?.classList.add('hidden');
        selDisp?.classList.remove('hidden');
        if (aiSection) aiSection.style.display = 'none';    // hidden until AI btn clicked
        if (commSection) commSection.style.display = 'none';
        if (crossSection) crossSection.style.display = 'none';

        // Ref pill
        const refPill = $('study-ref-pill');
        if (refPill) {
            $('study-ref-text').textContent = refLabel(S.selection);
            refPill.style.animation = 'none'; void refPill.offsetWidth; refPill.style.animation = '';
        }

        // Build verse text
        const vBlock = $('study-verse-block');
        if (vBlock) {
            const data = bibleData[S.version]?.[S.book]?.[S.chapter];
            const sorted = [...S.selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2]);
            let html = `<div class="study-verse-ref-label">${refLabel(S.selection)}</div>`;
            sorted.forEach(ref => {
                const vn = ref.split('-')[2];
                const v = data?.find(v => String(v.verse) === vn);
                if (v) html += `<sup style="font-size:0.65em;color:var(--accent);font-weight:700;margin-right:2px;">${vn}</sup>${v.text} `;
            });
            vBlock.innerHTML = html;
        }

        // Notes context label
        const noteCtx = $('note-context-label');
        if (noteCtx) noteCtx.textContent = hasSelection ? `当前选节：${refLabel(S.selection)}` : '';
    }

    // Full panel update (legacy call path — now just calls ref update)
    function updateStudyPanel() { updateStudyPanelRef(); }

    // ── Lightweight ref update (fires on every verse click) ──
    function updateStudyPanelRef() {
        const hasSelection = S.selection.size > 0;
        const noSel = document.querySelector('.study-no-selection');
        const selDisp = $('study-selection-display');
        const aiSection = $('study-ai-section');
        const commSection = $('study-comm-section');
        const crossSection = $('study-cross-section');
        const runBtn = $('run-ai-btn');

        if (!hasSelection) {
            noSel?.classList.remove('hidden');
            selDisp?.classList.add('hidden');
            if (aiSection) aiSection.style.display = 'none';
            if (commSection) commSection.style.display = 'none';
            if (crossSection) crossSection.style.display = 'none';
            if (runBtn) runBtn.style.display = 'none';
            return;
        }

        noSel?.classList.add('hidden');
        selDisp?.classList.remove('hidden');

        // Show the AI button (ready to trigger analysis)
        if (runBtn) {
            runBtn.style.display = 'flex';
            runBtn.textContent = '';
            runBtn.innerHTML = '<i class="fa-solid fa-sparkles"></i> '+((typeof getLang==='function'?getLang():'zh')==='ko'?'AI 분석':(typeof getLang==='function'?getLang():'zh')==='en'?'AI Analysis':'AI 解析选中经文');
            runBtn.disabled = false;
        }

        // Update ref pill
        const refPill = $('study-ref-pill');
        if (refPill) {
            $('study-ref-text').textContent = refLabel(S.selection);
            refPill.style.animation = 'none'; void refPill.offsetWidth; refPill.style.animation = '';
        }

        // Update verse text block
        const vBlock = $('study-verse-block');
        if (vBlock) {
            const data = bibleData[S.version]?.[S.book]?.[S.chapter];
            const sorted = [...S.selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2]);
            let html = `<div class="study-verse-ref-label">${refLabel(S.selection)}</div>`;
            sorted.forEach(ref => {
                const vn = ref.split('-')[2];
                const v = data?.find(v => String(v.verse) === vn);
                if (v) html += `<sup style="font-size:0.65em;color:var(--accent);font-weight:700;margin-right:2px;">${vn}</sup>${v.text} `;
            });
            vBlock.innerHTML = html;
        }

        // Notes context
        const noteCtx = $('note-context-label');
        if (noteCtx) noteCtx.textContent = `当前选节：${refLabel(S.selection)}`;

        // Hide AI/commentary sections until button clicked
        if (aiSection) aiSection.style.display = 'none';
        if (commSection) commSection.style.display = 'none';
        if (crossSection) crossSection.style.display = 'none';

        // Switch to study tab to show the verse
        if (S.panelTab === 'ai') switchPanelTab('study');
    }

    // ── Run AI Analysis (only triggered by button click) ──
    function runAIAnalysis() {
        if (S.selection.size === 0) { showToast(((typeof getLang==='function'?getLang():'zh')==='ko'?'먼저 구절을 선택하세요':(typeof getLang==='function'?getLang():'zh')==='en'?'Please select verses first':'请先点击左侧经文选节')); return; }

        const aiSection = $('study-ai-section');
        const commSection = $('study-comm-section');
        const crossSection = $('study-cross-section');
        const runBtn = $('run-ai-btn');

        if (aiSection) aiSection.style.display = 'block';
        if (commSection) commSection.style.display = 'block';
        if (crossSection) crossSection.style.display = 'block';

        if (runBtn) {
            runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 分析中...';
            runBtn.disabled = true;
        }

        const firstRef = [...S.selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2])[0];
        showAISummary(firstRef);
        showCommentary(firstRef);
        showCrossRefs(firstRef);

        // Restore button after loading
        setTimeout(() => {
            if (runBtn) {
                runBtn.innerHTML = '<i class="fa-solid fa-check"></i> 已完成';
                runBtn.disabled = false;
            }
        }, 1200);
    }

    function showAISummary(ref) {
        const loading = $('ai-loading');
        const text = $('ai-summary-text');
        if (!loading || !text) return;
        text.innerHTML = ''; loading.classList.remove('hidden');
        setTimeout(() => {
            loading.classList.add('hidden');
            const summary = AI_SUMMARIES[ref];
            text.innerHTML = summary
                ? `<p>${summary}</p>`
                : '<p style="color:var(--text-tertiary);font-size:0.88rem;">'+((typeof getLang==='function'?getLang():'zh')==='ko'?'사전 분석 없음. AI 탭에서 질문하세요.':(typeof getLang==='function'?getLang():'zh')==='en'?'No preset analysis. Ask in AI tab.':'该节暂无预置解析，请在AI标签提问')+'</p>';
        }, 800);
    }

    function showCommentary(ref) {
        const cont = $('commentary-content');
        if (!cont) return;
        const comms = typeof mockCommentaries !== 'undefined' ? mockCommentaries[ref] : null;
        if (comms && comms.length) {
            cont.innerHTML = comms.map(c => `
            <div class="commentary-item">
                <div class="commentary-author"><i class="fa-solid fa-user-pen"></i> ${c.author}</div>
                <div class="commentary-text">${c.text}</div>
            </div>`).join('');
        } else {
            cont.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.88rem;padding:8px 0;">'+((typeof getLang==='function'?getLang():'zh')==='ko'?'해설이 없습니다.':(typeof getLang==='function'?getLang():'zh')==='en'?'No commentary available.':'暂无该节注释数据')+'</p>';
        }
    }

    function showCrossRefs(ref) {
        const cont = $('cross-ref-content');
        if (!cont) return;
        const refs = CROSS_REFS[ref];
        if (refs && refs.length) {
            cont.innerHTML = `<div class="cross-ref-list">${refs.map(r => `
            <div class="cross-ref-item"><i class="fa-solid fa-book-bible"></i>${r}</div>`).join('')}</div>`;
        } else {
            cont.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.88rem;padding:8px 0;">'+((typeof getLang==='function'?getLang():'zh')==='ko'?'교차 참조 없음.':(typeof getLang==='function'?getLang():'zh')==='en'?'No cross references.':'暂无交叉参考数据')+'</p>';
        }
    }


    // ── Left Nav ──
    function renderBookList() {
        const otList = $('book-list');
        if (!otList) return;
        const isOT = document.querySelector('.testament-btn.active')?.dataset.testament === 'ot';
        const books = isOT ? OT_BOOKS : NT_BOOKS;
        const lang = typeof getLang === 'function' ? getLang() : 'zh';
        const chWord = lang === 'ko' ? '장' : lang === 'en' ? 'ch' : '章';
        otList.innerHTML = books.map(([key]) => {
            const displayName = bookDisplayName(key);
            const active = key === S.book;
            return `<div>
          <button class="book-btn${active ? ' active' : ''}" data-book="${key}">
            <span>${displayName}</span><span class="book-abbr">${BOOK_CHAPTERS[key]}${chWord}</span>
          </button>
          ${active ? renderChapterChips(key) : ''}
        </div>`;
        }).join('');
        otList.querySelectorAll('.book-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const book = btn.dataset.book;
                if (book === S.book) return; // already active
                navigateTo(book, 1);
            });
        });
        otList.querySelectorAll('.ch-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                S.chapter = chip.dataset.ch; S.selection.clear(); S.lastRef = null;
                renderBibleText(); updateSelectionBar(); updateStudyPanel();
                renderBookList();
            });
        });
    }

    function renderChapterChips(book) {
        const max = BOOK_CHAPTERS[book] || 1;
        let html = '<div class="chapter-chips">';
        for (let i = 1; i <= max; i++) {
            html += `<button class="ch-chip${String(i) === S.chapter ? ' active' : ''}" data-ch="${i}">${i}</button>`;
        }
        html += '</div>';
        return html;
    }

    // ── Panel Tabs ──
    function switchPanelTab(tab) {
        S.panelTab = tab;
        document.querySelectorAll('.panel-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
        document.querySelectorAll('.tab-content').forEach(c => {
            c.classList.toggle('hidden', c.id !== `tab-${tab}`);
        });
        if (tab === 'notes') renderNotesList();
        if (tab === 'bookmarks') renderBookmarksList();
    }

    // ── Notes ──
    function saveNote() {
        const input = $('note-input');
        const text = input.value.trim();
        if (!text) return;
        const note = {
            ref: S.selection.size > 0 ? refLabel(S.selection) : '（无经文）',
            text, date: new Date().toLocaleDateString('zh-CN')
        };
        S.notes.unshift(note);
        localStorage.setItem('ob_notes', JSON.stringify(S.notes));
        input.value = '';
        renderNotesList();
        showToast('笔记已保存');
    }

    function renderNotesList() {
        const list = $('notes-list');
        if (!list) return;
        if (!S.notes.length) {
            list.innerHTML = '<div class="empty-state"><i class="fa-solid fa-note-sticky"></i><p>暂无笔记<br><span>选中经文后添加笔记</span></p></div>';
            return;
        }
        list.innerHTML = S.notes.map((n, i) => `
        <div class="note-card">
            <div class="note-card-ref"><i class="fa-solid fa-book-bible"></i> ${n.ref}</div>
            <div class="note-card-text">${n.text}</div>
            <div class="note-card-date">${n.date} <button onclick="deleteNote(${i})" style="background:none;border:none;color:var(--text-tertiary);cursor:pointer;font-size:0.75rem;margin-left:8px;"><i class="fa-solid fa-trash"></i></button></div>
        </div>`).join('');
    }

    window.deleteNote = function (i) {
        S.notes.splice(i, 1);
        localStorage.setItem('ob_notes', JSON.stringify(S.notes));
        renderNotesList();
        showToast('已删除');
    };

    // ── Bookmarks ──
    function addBookmark() {
        if (S.selection.size === 0) { showToast('请先选中经文'); return; }
        const data = bibleData[S.version]?.[S.book]?.[S.chapter];
        const firstRef = [...S.selection].sort((a, b) => +a.split('-')[2] - +b.split('-')[2])[0];
        const vn = firstRef.split('-')[2];
        const v = data?.find(v => String(v.verse) === vn);
        const bm = { ref: refLabel(S.selection), text: v?.text || '', book: S.book, chapter: S.chapter };
        if (!S.bookmarks.find(b => b.ref === bm.ref)) {
            S.bookmarks.unshift(bm);
            localStorage.setItem('ob_bookmarks', JSON.stringify(S.bookmarks));
            showToast('书签已添加');
        } else showToast('该经文已收藏');
    }

    function renderBookmarksList() {
        const list = $('bookmarks-list');
        if (!list) return;
        if (!S.bookmarks.length) {
            list.innerHTML = '<div class="empty-state"><i class="fa-solid fa-bookmark"></i><p>暂无书签<br><span>选中经文后点击此标签添加</span></p></div>';
            return;
        }
        list.innerHTML = S.bookmarks.map((bm, i) => `
        <div class="bookmark-card" onclick="navigateTo('${bm.book}','${bm.chapter}')">
            <div class="bookmark-ref"><i class="fa-solid fa-bookmark"></i> ${bm.ref}</div>
            <div class="bookmark-text">${bm.text}</div>
            <button onclick="event.stopPropagation();deleteBookmark(${i})" style="background:none;border:none;color:var(--text-tertiary);cursor:pointer;font-size:0.75rem;margin-top:4px;"><i class="fa-solid fa-trash"></i></button>
        </div>`).join('');
    }

    window.deleteBookmark = function (i) {
        S.bookmarks.splice(i, 1);
        localStorage.setItem('ob_bookmarks', JSON.stringify(S.bookmarks));
        renderBookmarksList();
    };


    // ── AI Chat ──
    function sendAIQuestion() {
        const input = $('ai-search-input');
        const q = input.value.trim();
        if (!q) return;
        input.value = '';
        const msgs = $('ai-messages');
        if (!msgs) return;
        // User bubble
        msgs.innerHTML += `<div class="ai-bubble user-bubble"><div class="ai-bubble-icon"><i class="fa-solid fa-user"></i></div><div class="ai-bubble-text">${q}</div></div>`;
        // Loading
        const loadId = 'ai-load-' + Date.now();
        msgs.innerHTML += `<div class="ai-bubble" id="${loadId}"><div class="ai-bubble-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-bubble-text"><div class="ai-loading"><span></span><span></span><span></span></div></div></div>`;
        msgs.scrollTop = msgs.scrollHeight;
        const ref = S.selection.size > 0 ? refLabel(S.selection) : null;
        const ctx = ref ? `关于${ref}：` : '';
        setTimeout(() => {
            const responses = [
                `${ctx}这是一个很好的问题。根据圣经的教导，神的话语是我们信仰与生活的最高准则。从经文的历史背景和原文含义来看，这节经文呼召我们以信心回应神的作为，将生命的主权完全交托给祂。`,
                `${ctx}从神学角度来看，这里涉及到救赎历史中神的主权与人的责任之间的张力。历代神学家对此有不同的诠释，但共同的焦点都是：神的恩典是我们一切善工的根源与推动力。`,
                `${ctx}在迦太基大公会议（公元397年）确立的正典范围内，这段经文被视为对弥赛亚应许的预表。结合新约的启示来看，我们可以看到神救赎计划的完整性与一致性。`
            ];
            const reply = responses[Math.floor(Math.random() * responses.length)];
            const loadEl = document.getElementById(loadId);
            if (loadEl) loadEl.querySelector('.ai-bubble-text').innerHTML = `<p>${reply}</p>`;
            msgs.scrollTop = msgs.scrollHeight;
        }, 1200);
    }

    // ── Search ──
    function openSearch() {
        $('search-overlay').classList.remove('hidden');
        $('search-input').value = ''; $('search-results').innerHTML = '';
        setTimeout(() => $('search-input').focus(), 50);
    }

    function doSearch(query) {
        const results = $('search-results');
        if (!results) return;
        if (!query.trim()) { results.innerHTML = ''; return; }
        const found = [];
        const versions = bibleData[S.version] || {};
        Object.entries(versions).forEach(([book, chapters]) => {
            Object.entries(chapters).forEach(([ch, verses]) => {
                verses.forEach(v => {
                    if (v.text.includes(query)) {
                        found.push({ book, ch, verse: v.verse, text: v.text });
                    }
                });
            });
        });
        if (!found.length) {
            results.innerHTML = '<div class="search-empty">未找到相关经文</div>'; return;
        }
        const hl = t => t.replace(new RegExp(query, 'g'), m => `<mark class="search-highlight">${m}</mark>`);
        results.innerHTML = found.slice(0, 40).map(r => {
            const bname = bookDisplayName(r.book);
            return `<div class="search-result-item" onclick="navigateTo('${r.book}','${r.ch}');$('search-overlay').classList.add('hidden');">
            <div class="search-result-ref">${bname} ${r.ch}:${r.verse}</div>
            <div class="search-result-text">${hl(r.text)}</div>
        </div>`;
        }).join('');
    }

    // ── Chapter Picker ──
    function openChapterPicker() {
        const overlay = $('chapter-overlay');
        overlay.classList.remove('hidden');
        $('picker-title').textContent = '选择书卷';
        $('picker-books').classList.remove('hidden');
        $('picker-chapters').classList.add('hidden');
        const otGrid = $('picker-ot'), ntGrid = $('picker-nt');
        if (!otGrid) return;
        otGrid.innerHTML = OT_BOOKS.map(([k, n]) => `<button class="picker-book-btn${k === S.book && OT_BOOKS.find(b => b[0] === S.book) ? 'selected' : ''}" data-book="${k}">${n}</button>`).join('');
        ntGrid.innerHTML = NT_BOOKS.map(([k, n]) => `<button class="picker-book-btn${k === S.book && NT_BOOKS.find(b => b[0] === S.book) ? 'selected' : ''}" data-book="${k}">${n}</button>`).join('');
        overlay.querySelectorAll('.picker-book-btn').forEach(btn => {
            btn.addEventListener('click', () => showChapterGrid(btn.dataset.book));
        });
    }

    let _pickerBook = null;
    function showChapterGrid(book) {
        _pickerBook = book;
        $('picker-title').textContent = bookDisplayName(book);
        $('picker-books').classList.add('hidden');
        $('picker-chapters').classList.remove('hidden');
        const grid = $('chapter-grid');
        const max = BOOK_CHAPTERS[book] || 1;
        grid.innerHTML = Array.from({ length: max }, (_, i) => i + 1).map(i =>
            `<button class="picker-ch-btn${book === S.book && String(i) === S.chapter ? ' selected' : ''}" data-ch="${i}">${i}</button>`
        ).join('');
        grid.querySelectorAll('.picker-ch-btn').forEach(btn => {
            btn.addEventListener('click', () => navigateTo(_pickerBook, btn.dataset.ch));
        });
    }


    // ── Context Menu ──
    function showCtxMenu(ref, e) {
        e.preventDefault();
        const menu = $('ctx-menu');
        if (!menu) return;
        if (!S.selection.has(ref)) { S.selection.clear(); S.selection.add(ref); S.lastRef = ref; renderVerseStates(); updateSelectionBar(); updateStudyPanel(); }
        menu.classList.remove('hidden');
        const x = Math.min(e.clientX, window.innerWidth - 190);
        const y = Math.min(e.clientY, window.innerHeight - 200);
        menu.style.left = x + 'px'; menu.style.top = y + 'px';
    }

    function hideCtxMenu() { $('ctx-menu')?.classList.add('hidden'); }

    // ── View Switching ──
    function switchView(view) {
        S.view = view;
        document.querySelectorAll('.view').forEach(v => { v.classList.remove('active-view'); v.classList.add('hidden-view'); });
        const target = document.getElementById(`view-${view}`);
        if (target) { target.classList.remove('hidden-view'); target.classList.add('active-view'); }
        document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
        const bibleNav = $('bible-nav');
        const topBar = $('top-bar');
        if (view === 'reading') {
            if (bibleNav) bibleNav.style.display = ''; if (topBar) topBar.style.display = '';
            renderBibleText();
        } else {
            if (bibleNav) bibleNav.style.display = 'none';
            if (view === 'plan') renderPlanView();
            else if (view === 'video') renderVideoView();
            else if (view === 'audio') renderAudioView();
            else if (view === 'settings') renderSettingsView();
        }
    }

    // ── Plan View ──
    function renderPlanView() {
        const c = $('plan-render'); if (!c) return;
        const days = [
            { day: 'Day 1', date: '3月3日', tasks: ['创世记 1-2', '诗篇 1'], done: [false, true] },
            { day: 'Day 2', date: '3月4日', tasks: ['创世记 3-5', '诗篇 2'], done: [false, false] },
            { day: 'Day 3', date: '3月5日', tasks: ['创世记 6-9', '诗篇 3-4'], done: [false, false] },
            { day: 'Day 4', date: '3月6日', tasks: ['约翰福音 1', '约翰福音 2'], done: [false, false] },
            { day: 'Day 5', date: '3月7日', tasks: ['约翰福音 3-4', '诗篇 5'], done: [false, false] },
            { day: 'Day 6', date: '3月8日', tasks: ['约翰福音 5-6', '诗篇 6'], done: [false, false] },
        ];
        c.innerHTML = `<div class="plan-grid">${days.map((d, i) => `
        <div class="plan-card${i === 0 ? ' today-card' : ''}">
            <div class="plan-day-num">${d.day}</div>
            <div class="plan-date">${d.date}</div>
            ${d.tasks.map((t, j) => `<div class="plan-task${d.done[j] ? ' done' : ''}"><i class="fa-solid fa-${d.done[j] ? 'circle-check' : 'circle'}"></i>${t}</div>`).join('')}
        </div>`).join('')}</div>`;
    }

    // ── Video View ──
    function renderVideoView() {
        const c = $('video-render'); if (!c) return;
        const items = [
            { title: '创世记的神学意义', series: '旧约导论', dur: '45:32' },
            { title: '约翰福音1章深度解析', series: '四福音研读', dur: '38:14' },
            { title: '诗篇的诗歌文学', series: '智慧书研读', dur: '52:07' },
            { title: '使徒行传：早期教会', series: '新约历史', dur: '41:55' },
            { title: '罗马书：因信称义', series: '保罗书信', dur: '63:20' },
            { title: '启示录：末世的盼望', series: '末世论', dur: '58:40' },
        ];
        const colors = ['#e0e7ff', '#fce7f3', '#fef3c7', '#d1fae5', '#ffe4e6', '#f3e8ff'];
        c.innerHTML = `<div class="media-grid">${items.map((v, i) => `
        <div class="media-card">
            <div class="media-thumb" style="background:${colors[i % colors.length]};">
                <div class="media-play-btn"><i class="fa-solid fa-circle-play"></i></div>
                <div class="media-duration">${v.dur}</div>
            </div>
            <div class="media-info"><div class="media-series">${v.series}</div><div class="media-title">${v.title}</div></div>
        </div>`).join('')}</div>`;
    }

    // ── Audio View ──
    function renderAudioView() {
        const c = $('audio-render'); if (!c) return;
        const items = [
            { title: '每日灵修：创世记1章', meta: '讲道 · 20分钟', dur: '20:15' },
            { title: '圣经朗读：约翰福音全卷', meta: '诵读 · 2小时', dur: '1:58:32' },
            { title: '诗篇颂唱：第23篇', meta: '敬拜 · 5分钟', dur: '5:40' },
            { title: '早祷：马太福音5章', meta: '灵修 · 15分钟', dur: '14:22' },
            { title: '使徒信经讲解', meta: '教义 · 30分钟', dur: '29:55' },
        ];
        c.innerHTML = `<div class="audio-list">${items.map(a => `
        <div class="audio-card">
            <div class="audio-play-circle"><i class="fa-solid fa-play"></i></div>
            <div class="audio-info"><div class="audio-title">${a.title}</div><div class="audio-meta">${a.meta}</div></div>
            <div class="audio-dur">${a.dur}</div>
        </div>`).join('')}</div>`;
    }


    // ── Settings View ──
    function renderSettingsView() {
        const c = $('settings-render'); if (!c) return;
        c.innerHTML = `
    <div class="settings-section">
        <div class="settings-section-title">外观</div>
        <div class="settings-card">
            <div class="settings-row">
                <div><div class="settings-label">深色模式</div></div>
                <label class="toggle"><input type="checkbox" id="settings-dark" ${S.theme === 'dark' ? 'checked' : ''}><span class="toggle-track"></span></label>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">字体大小</div></div>
                <input type="range" class="range-input" min="14" max="24" value="${S.fontSize}" id="font-size-range">
            </div>
        </div>
    </div>
    <div class="settings-section">
        <div class="settings-section-title">语言</div>
        <div class="settings-card">
            <div class="settings-row">
                <div class="settings-label">界面语言</div>
                <div class="lang-selector">
                    <button class="lang-btn${S.lang === 'zh' ? ' active' : ''}" onclick="S.lang='zh';showToast('已切换为中文')">中文</button>
                    <button class="lang-btn${S.lang === 'en' ? ' active' : ''}" onclick="S.lang='en';showToast('Switched to English')">English</button>
                </div>
            </div>
        </div>
    </div>
    <div class="settings-section">
        <div class="settings-section-title">数据</div>
        <div class="settings-card">
            <div class="settings-row">
                <div><div class="settings-label">笔记数量</div><div class="settings-desc">${S.notes.length} 条笔记</div></div>
                <button onclick="if(confirm('确认清空所有笔记？')){S.notes=[];localStorage.removeItem('ob_notes');renderSettingsView();showToast('已清空');}" style="background:none;border:1px solid var(--border);border-radius:6px;padding:5px 12px;color:var(--text-secondary);cursor:pointer;font-size:0.82rem;">清空笔记</button>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">书签数量</div><div class="settings-desc">${S.bookmarks.length} 个书签</div></div>
                <button onclick="if(confirm('确认清空所有书签？')){S.bookmarks=[];localStorage.removeItem('ob_bookmarks');renderSettingsView();showToast('已清空');}" style="background:none;border:1px solid var(--border);border-radius:6px;padding:5px 12px;color:var(--text-secondary);cursor:pointer;font-size:0.82rem;">清空书签</button>
            </div>
        </div>
    </div>`;
        document.getElementById('settings-dark')?.addEventListener('change', e => {
            applyTheme(e.target.checked ? 'dark' : 'light');
        });
        document.getElementById('font-size-range')?.addEventListener('input', e => {
            S.fontSize = +e.target.value;
            document.documentElement.style.setProperty('--font-size-verse', S.fontSize + 'px');
        });
    }

    // ── Init: event listeners ──
    function setupEvents() {
        // Nav view switcher
        document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
            btn.addEventListener('click', () => switchView(btn.dataset.view));
        });

        // Testament toggling
        document.querySelectorAll('.testament-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.testament-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderBookList();
            });
        });

        // Chapter navigation
        $('prev-ch')?.addEventListener('click', () => goChapter(-1));
        $('next-ch')?.addEventListener('click', () => goChapter(1));
        $('prev-ch-b')?.addEventListener('click', () => goChapter(-1));
        $('next-ch-b')?.addEventListener('click', () => goChapter(1));

        // Breadcrumb chapter picker
        $('book-ch-btn')?.addEventListener('click', openChapterPicker);

        // Version select
        $('version-select')?.addEventListener('change', e => { S.version = e.target.value; renderBibleText(); });

        // Panel tabs
        document.querySelectorAll('.panel-tab').forEach(tab => {
            tab.addEventListener('click', () => switchPanelTab(tab.dataset.tab));
        });

        // Panel toggle
        $('panel-toggle-btn')?.addEventListener('click', () => {
            const panel = $('study-panel');
            const app = document.getElementById('app');
            if (panel.classList.contains('mobile-open')) { panel.classList.remove('mobile-open'); $('mobile-overlay').classList.add('hidden'); }
            else if (window.innerWidth < 768) { panel.classList.add('mobile-open'); $('mobile-overlay').classList.remove('hidden'); }
            else { app.classList.toggle('panel-hidden'); }
        });

        // Mobile nav
        $('mobile-nav-btn')?.addEventListener('click', () => {
            const nav = $('left-nav');
            nav.classList.toggle('mobile-open');
            $('mobile-overlay').classList.toggle('hidden', !nav.classList.contains('mobile-open'));
        });

        // Mobile overlay close
        $('mobile-overlay')?.addEventListener('click', () => {
            $('left-nav').classList.remove('mobile-open');
            $('study-panel').classList.remove('mobile-open');
            $('mobile-overlay').classList.add('hidden');
        });

        // Shared nav toggle logic
        function toggleNav() {
            const app = document.getElementById('app');
            app.classList.toggle('nav-hidden');
            const collapsed = app.classList.contains('nav-hidden');
            // Update the in-sidebar collapse icon direction
            const collapseIcon = $('nav-collapse-btn')?.querySelector('i');
            if (collapseIcon) collapseIcon.className = `fa-solid fa-angles-${collapsed ? 'right' : 'left'}`;
        }

        // In-sidebar collapse button
        $('nav-collapse-btn')?.addEventListener('click', toggleNav);
        // Always-visible top-bar toggle button
        $('nav-toggle-btn')?.addEventListener('click', toggleNav);

        // Theme
        $('theme-btn')?.addEventListener('click', () => applyTheme(S.theme === 'dark' ? 'light' : 'dark'));

        // Search
        $('search-btn')?.addEventListener('click', openSearch);
        $('search-close')?.addEventListener('click', () => $('search-overlay').classList.add('hidden'));
        $('search-backdrop')?.addEventListener('click', () => $('search-overlay').classList.add('hidden'));
        $('search-input')?.addEventListener('input', e => doSearch(e.target.value));
        $('search-input')?.addEventListener('keydown', e => { if (e.key === 'Escape') $('search-overlay').classList.add('hidden'); });

        // Selection bar actions
        $('sel-copy-btn')?.addEventListener('click', copySelection);
        $('sel-clear-btn')?.addEventListener('click', () => { S.selection.clear(); S.lastRef = null; renderVerseStates(); updateSelectionBar(); updateStudyPanel(); });
        $('sel-note-btn')?.addEventListener('click', () => { switchPanelTab('notes'); });
        $('sel-share-btn')?.addEventListener('click', () => { copySelection(); });
        document.querySelectorAll('.sel-dot').forEach(dot => {
            dot.addEventListener('click', () => applyColor(dot.dataset.color));
        });

        // Context menu actions
        $('ctx-copy')?.addEventListener('click', () => { copySelection(); hideCtxMenu(); });
        $('ctx-note')?.addEventListener('click', () => { switchPanelTab('notes'); hideCtxMenu(); });
        $('ctx-bookmark')?.addEventListener('click', () => { addBookmark(); hideCtxMenu(); });
        document.querySelectorAll('.ctx-color').forEach(dot => {
            dot.addEventListener('click', () => { applyColor(dot.dataset.color); hideCtxMenu(); });
        });
        document.addEventListener('click', e => {
            if (!e.target.closest('.ctx-menu')) hideCtxMenu();
        });

        // AI send
        $('ai-search-btn')?.addEventListener('click', sendAIQuestion);
        $('ai-search-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendAIQuestion(); });

        // Notes
        $('save-note-btn')?.addEventListener('click', saveNote);
        $('note-input')?.addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'Enter') saveNote(); });

        // Chapter picker close
        $('picker-close')?.addEventListener('click', () => $('chapter-overlay').classList.add('hidden'));
        $('chapter-backdrop')?.addEventListener('click', () => $('chapter-overlay').classList.add('hidden'));
        $('picker-back-btn')?.addEventListener('click', () => {
            $('picker-books').classList.remove('hidden');
            $('picker-chapters').classList.add('hidden');
            $('picker-title').textContent = '选择书卷';
        });

        // Listen btn
        $('listen-btn')?.addEventListener('click', () => { window._openAudioPlayer && window._openAudioPlayer(); });

        // Keyboard
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                $('search-overlay').classList.add('hidden');
                $('chapter-overlay').classList.add('hidden');
                hideCtxMenu();
                // Also close panel on mobile
                if (window.innerWidth <= 768 && $('study-panel').classList.contains('mobile-open')) {
                    $('study-panel').classList.remove('mobile-open');
                    $('mobile-overlay').classList.add('hidden');
                }
            }
            if (e.key === '/' && !e.target.matches('input,textarea')) { e.preventDefault(); openSearch(); }
        });

        // ── Bottom nav bar (mobile) ──
        document.querySelectorAll('.bottom-nav-btn[data-view]').forEach(btn => {
            btn.addEventListener('click', () => {
                switchView(btn.dataset.view);
                // Update active state on bottom nav
                document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // Close any open panels
                $('study-panel').classList.remove('mobile-open');
                $('mobile-overlay').classList.add('hidden');
            });
        });

        // Bottom study/panel button: toggle bottom sheet
        $('bottom-study-btn')?.addEventListener('click', () => {
            const panel = $('study-panel');
            const overlay = $('mobile-overlay');
            const isOpen = panel.classList.contains('mobile-open');
            document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
            if (isOpen) {
                panel.classList.remove('mobile-open');
                overlay.classList.add('hidden');
            } else {
                panel.classList.add('mobile-open');
                overlay.classList.remove('hidden');
                $('bottom-study-btn').classList.add('active');
            }
        });

        // Bottom search button
        $('bottom-search-btn')?.addEventListener('click', openSearch);

        // Touch swipe-down to close bottom sheet
        let touchStartY = 0;
        $('study-panel')?.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
        $('study-panel')?.addEventListener('touchend', e => {
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (dy > 80 && window.innerWidth <= 768) {
                $('study-panel').classList.remove('mobile-open');
                $('mobile-overlay').classList.add('hidden');
                document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
                document.querySelector('.bottom-nav-btn[data-view="reading"]')?.classList.add('active');
            }
        }, { passive: true });
    }

        // ── Mock verse timestamps (seconds per verse for gen ch1) ──
    const VERSE_TIMESTAMPS = {
        'gen-1': [0,4.5,10.2,15.8,21.3,26.1,31.5,37.2,42.0,46.8,52.3,57.1,62.4,67.8,73.0,78.5,84.2,89.6,94.3,99.1,104.8,111.2,118.7,126.3,133.0,139.4,145.1,151.3,157.8,163.2,169.4],
        'gen-2': [0,5,11,17,23,30,37,44,50,57,64,71,78,85,92,99,107,115,123,131,140,149,158,167,177,188],
        'jhn-1': [0,4,9,14,19,24,30,36,42,48,54,61,68,75,82,89,96,103,110,117,124,131,138,145,152,159,165,172,179,187,194,201,208,215,222,229,236,243],
    };

    let _followAlong = false;
    let _followActiveRef = null;

    function openAudioPlayer() {
        const bar = $('audio-player-bar');
        if (!bar) return;
        bar.classList.remove('hidden');
        const bookName = bookDisplayName(S.book);
        $('apb-title').textContent = bookName + ' 第' + S.chapter + '章';
        setupAudioPlayerEvents();
    }

    let _audioEventsReady = false;
    function setupAudioPlayerEvents() {
        if (_audioEventsReady) return;
        _audioEventsReady = true;
        const playBtn = $('apb-play');
        const playIcon = $('apb-play-icon');
        const progressEl = $('apb-progress');
        const timeEl = $('apb-time');
        const speedEl = $('apb-speed');
        const followBtn = $('apb-follow');
        const closeBtn = $('apb-close');
        let _simTimer = null, _simTime = 0, _simDuration = 180, _playing = false;
        function fmtTime(s) { return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'); }
        function updateUI() {
            progressEl.value = Math.round((_simTime/_simDuration)*100);
            timeEl.textContent = fmtTime(_simTime)+' / '+fmtTime(_simDuration);
            if (_followAlong) doFollowAlong(_simTime);
        }
        function startSim() {
            if (_simTimer) return;
            const rate = parseFloat(speedEl.value)||1;
            _simTimer = setInterval(()=>{
                _simTime += 0.5*rate;
                if (_simTime>=_simDuration){ _simTime=_simDuration; clearInterval(_simTimer); _simTimer=null; _playing=false; playIcon.className='fa-solid fa-play'; }
                updateUI();
            },500);
        }
        function stopSim() { if(_simTimer){clearInterval(_simTimer);_simTimer=null;} }
        playBtn.addEventListener('click', ()=>{ _playing=!_playing; playIcon.className=_playing?'fa-solid fa-pause':'fa-solid fa-play'; if(_playing)startSim();else stopSim(); });
        progressEl.addEventListener('input', ()=>{ _simTime=(_simDuration*progressEl.value)/100; updateUI(); });
        speedEl.addEventListener('change', ()=>{ if(_playing){stopSim();startSim();} });
        followBtn.addEventListener('click', ()=>{ _followAlong=!_followAlong; followBtn.classList.toggle('active',_followAlong); if(!_followAlong)clearFollowHighlight(); });
        closeBtn.addEventListener('click', ()=>{ stopSim(); _playing=false; playIcon.className='fa-solid fa-play'; clearFollowHighlight(); $('audio-player-bar').classList.add('hidden'); });
        updateUI();
    }

    function doFollowAlong(currentTime) {
        const key = S.book+'-'+S.chapter;
        const times = VERSE_TIMESTAMPS[key];
        if (!times) return;
        let vi = 0;
        for (let i=0;i<times.length;i++) { if(currentTime>=times[i])vi=i; else break; }
        const ref = S.book+'-'+S.chapter+'-'+(vi+1);
        if (ref===_followActiveRef) return;
        _followActiveRef = ref;
        clearFollowHighlight();
        const el = document.querySelector('.verse[data-ref="'+ref+'"]');
        if (el) { el.classList.add('follow-along-active'); el.scrollIntoView({behavior:'smooth',block:'center'}); }
    }

    function clearFollowHighlight() {
        document.querySelectorAll('.follow-along-active').forEach(el=>el.classList.remove('follow-along-active'));
        _followActiveRef = null;
    }

    function openVideoPlayer(type, title, src) {
        const modal = $('video-modal');
        if (!modal) return;
        $('video-modal-title').textContent = title||'视频';
        const videoEl=$('video-modal-el'), iframeEl=$('video-modal-iframe'), ph=$('video-modal-placeholder');
        videoEl.style.display='none'; iframeEl.style.display='none'; ph.style.display='none';
        if (src&&(src.includes('youtube')||src.includes('youtu.be'))) {
            const id=(src.split('v=')[1]||'').split('&')[0]||src.split('/').pop();
            iframeEl.src='https://www.youtube.com/embed/'+id+'?autoplay=1';
            iframeEl.style.display='block';
        } else if (src&&(src.endsWith('.mp4')||src.endsWith('.webm'))) {
            videoEl.src=src; videoEl.style.display='block'; videoEl.play().catch(()=>{});
        } else {
            ph.style.display='flex';
            ph.innerHTML='<i class="fa-solid fa-circle-play"></i><p>'+title+'</p>';
        }
        modal.classList.remove('hidden');
    }

    function closeVideoPlayer() {
        const modal=$('video-modal'); modal&&modal.classList.add('hidden');
        const v=$('video-modal-el'); if(v){v.pause();v.src='';}
        const iframe=$('video-modal-iframe'); if(iframe){iframe.src='';iframe.style.display='none';}
    }

    document.addEventListener('langchange', (e)=>{
        if(S.view==='settings') renderSettingsView();
        // Update book names in list to match new language
        renderBookList();
        // Update breadcrumb book name
        const bc = $('breadcrumb-book');
        if(bc) bc.textContent = bookDisplayName(S.book);
        // Sync version with language
        const vs = $('version-select');
        const newLang = e.detail;
        if(vs && newLang === 'ko' && vs.value === 'cuv') { vs.value='krv'; S.version='krv'; renderBibleText(); }
        else if(vs && newLang === 'en' && vs.value === 'cuv') { vs.value='kjv'; S.version='kjv'; /* don't re-render */ }
        else if(vs && newLang === 'zh' && (vs.value === 'krv')) { vs.value='cuv'; S.version='cuv'; renderBibleText(); }
    });

    // ── Init ──
    function init() {
        const savedTheme = localStorage.getItem('ob_theme');
        if (savedTheme) applyTheme(savedTheme);
        else if (window.matchMedia('(prefers-color-scheme:dark)').matches) applyTheme('dark');

        window._runAIAnalysis   = runAIAnalysis;
        window._openAudioPlayer = openAudioPlayer;
        window._openVideoPlayer = openVideoPlayer;
        window._closeVideoModal = closeVideoPlayer;

        if (typeof Auth !== 'undefined') Auth.init();

        renderBookList();
        setupEvents();

        document.addEventListener('click', e=>{
            const card=e.target.closest('.media-card');
            if(card) openVideoPlayer('video', card.querySelector('.media-title')?.textContent||'视频');
            const ac=e.target.closest('.audio-card');
            if(ac&&(e.target.closest('.audio-play-circle')||e.target.closest('button')))
                openVideoPlayer('audio', ac.querySelector('.audio-title')?.textContent||'音频');
        });
        document.addEventListener('click', e=>{
            const lb=e.target.closest('.lang-btn');
            if(lb&&lb.dataset.lang) setLang(lb.dataset.lang);
        });

        switchView('reading');
        switchPanelTab('ai');
        renderNotesList();
        renderBookmarksList();
    }

    document.addEventListener('DOMContentLoaded', init);

})(); // end IIFE
