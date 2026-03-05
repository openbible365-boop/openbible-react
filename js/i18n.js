'use strict';
// ── i18n: Three-language translation dictionary ──
// Supported: zh (Chinese), en (English), ko (Korean)

const LANGS = {
    zh: {
        // Nav
        'nav.ot': '旧约',
    'nav.nt': '新约',
    'topbar.search2': '搜索',
    'topbar.panel': '研经',
    'nav.reading': '圣经阅读',
        'nav.plan': '读经计划',
        'nav.video': '视频',
        'nav.audio': '音频',
        'nav.settings': '设置',
        'nav.dark': '深色模式',
        'nav.light': '亮色模式',
        // Top bar
        'topbar.search': '搜索经文…',
        'topbar.listen': '收听',
        'topbar.panel': '研经',
        // Panel tabs
        'tab.ai': 'AI',
        'tab.study': '研经',
        'tab.notes': '笔记',
        'tab.bookmarks': '书签',
        // Study panel
        'study.nosel': '点击左侧经文\n查看AI解析与注释',
        'study.ai.title': 'AI 经文解析',
        'study.comm.title': '注释',
        'study.cross.title': '交叉参考',
        'study.run-ai': 'AI 解析选中经文',
        'study.analyzing': '分析中…',
        'study.done': '已完成',
        // AI chat
        'ai.welcome': '我是您的AI研经助手。您可以在左侧累计点击多节经文，然后点击「AI 解析」按钮获取解析。',
        'ai.tip': '选节：点击=选/取消 · Shift+点击=范围选 · 支持多节累计',
        'ai.placeholder': '输入问题，例如：这节经文的历史背景是什么？',
        'ai.send': '发送',
        // Notes
        'notes.placeholder': '为选中经文添加笔记…',
        'notes.save': '保存 ⌘↵',
        'notes.empty': '暂无笔记\n选中经文后添加笔记',
        // Bookmarks
        'bm.empty': '暂无书签\n选中经文后点击此标签添加',
        'bm.add': '添加书签',
        // Selection bar
        'sel.selected': '已选',
        'sel.verses': '节',
        'sel.copy': '复制',
        'sel.note': '笔记',
        'sel.share': '分享',
        'sel.clear': '清除',
        // Chapter nav
        'nav.prev': '上一章',
        'nav.next': '下一章',
        // Login
        'auth.login': '登录',
        'auth.logout': '退出',
        'auth.register': '注册',
        'auth.username': '用户名',
        'auth.password': '密码',
        'auth.email': '邮箱',
        'auth.welcome': '欢迎回来',
        'auth.no-account': '没有账号？注册',
        'auth.has-account': '已有账号？登录',
        'auth.title.login': '登录 OpenBible',
        'auth.title.register': '创建账号',
        // Audio player
        'audio.listen': '收听本章',
        'audio.follow': '跟读模式',
        'audio.speed': '语速',
        'audio.close': '关闭',
        // Settings
        'settings.appearance': '外观',
        'settings.dark-mode': '深色模式',
        'settings.font-size': '字体大小',
        'settings.language': '语言',
        'settings.data': '数据',
        'settings.notes-count': '笔记数量',
        'settings.bm-count': '书签数量',
        'settings.clear-notes': '清空笔记',
        'settings.clear-bm': '清空书签',
        // Toast
        'toast.copied': '已复制到剪贴板',
        'toast.saved': '笔记已保存',
        'toast.deleted': '已删除',
        'toast.bm-added': '书签已添加',
        'toast.bm-exists': '该经文已收藏',
        'toast.no-sel': '请先点击左侧经文选节',
        'toast.login-ok': '登录成功',
        'toast.logout-ok': '已退出登录',
        'toast.register-ok': '注册成功，欢迎！',
    },

    en: {
        'nav.ot': 'Old Testament',
    'nav.nt': 'New Testament',
    'topbar.search2': 'Search',
    'topbar.panel': 'Study',
    'nav.reading': 'Bible',
        'nav.plan': 'Plan',
        'nav.video': 'Video',
        'nav.audio': 'Audio',
        'nav.settings': 'Settings',
        'nav.dark': 'Dark Mode',
        'nav.light': 'Light Mode',
        'topbar.search': 'Search…',
        'topbar.listen': 'Listen',
        'topbar.panel': 'Study',
        'tab.ai': 'AI',
        'tab.study': 'Study',
        'tab.notes': 'Notes',
        'tab.bookmarks': 'Bookmarks',
        'study.nosel': 'Click a verse\nto see AI insights',
        'study.ai.title': 'AI Insight',
        'study.comm.title': 'Commentary',
        'study.cross.title': 'Cross References',
        'study.run-ai': 'AI Analysis',
        'study.analyzing': 'Analyzing…',
        'study.done': 'Done',
        'ai.welcome': 'I\'m your AI Bible study assistant. Select verses on the left, then click AI Analysis.',
        'ai.tip': 'Click = select/deselect · Shift+Click = range · cumulative',
        'ai.placeholder': 'Ask a question, e.g. What is the historical context?',
        'ai.send': 'Send',
        'notes.placeholder': 'Add a note for the selected verses…',
        'notes.save': 'Save ⌘↵',
        'notes.empty': 'No notes yet\nSelect verses and add a note',
        'bm.empty': 'No bookmarks yet\nSelect verses and click this tab',
        'bm.add': 'Bookmark',
        'sel.selected': 'Selected',
        'sel.verses': 'verse(s)',
        'sel.copy': 'Copy',
        'sel.note': 'Note',
        'sel.share': 'Share',
        'sel.clear': 'Clear',
        'nav.prev': 'Prev',
        'nav.next': 'Next',
        'auth.login': 'Sign In',
        'auth.logout': 'Sign Out',
        'auth.register': 'Register',
        'auth.username': 'Username',
        'auth.password': 'Password',
        'auth.email': 'Email',
        'auth.welcome': 'Welcome back',
        'auth.no-account': 'No account? Register',
        'auth.has-account': 'Have an account? Sign In',
        'auth.title.login': 'Sign in to OpenBible',
        'auth.title.register': 'Create Account',
        'audio.listen': 'Listen to Chapter',
        'audio.follow': 'Follow Along',
        'audio.speed': 'Speed',
        'audio.close': 'Close',
        'settings.appearance': 'Appearance',
        'settings.dark-mode': 'Dark Mode',
        'settings.font-size': 'Font Size',
        'settings.language': 'Language',
        'settings.data': 'Data',
        'settings.notes-count': 'Notes',
        'settings.bm-count': 'Bookmarks',
        'settings.clear-notes': 'Clear Notes',
        'settings.clear-bm': 'Clear Bookmarks',
        'toast.copied': 'Copied to clipboard',
        'toast.saved': 'Note saved',
        'toast.deleted': 'Deleted',
        'toast.bm-added': 'Bookmark added',
        'toast.bm-exists': 'Already bookmarked',
        'toast.no-sel': 'Please select verses first',
        'toast.login-ok': 'Signed in successfully',
        'toast.logout-ok': 'Signed out',
        'toast.register-ok': 'Registered! Welcome!',
    },

    ko: {
        'nav.ot': '구약',
    'nav.nt': '신약',
    'topbar.search2': '검색',
    'topbar.panel': '연구',
    'nav.reading': '성경 읽기',
        'nav.plan': '읽기 계획',
        'nav.video': '동영상',
        'nav.audio': '오디오',
        'nav.settings': '설정',
        'nav.dark': '다크 모드',
        'nav.light': '라이트 모드',
        'topbar.search': '성경 구절 검색…',
        'topbar.listen': '듣기',
        'topbar.panel': '연구',
        'tab.ai': 'AI',
        'tab.study': '연구',
        'tab.notes': '노트',
        'tab.bookmarks': '북마크',
        'study.nosel': '왼쪽 구절을 클릭하여\nAI 분석 보기',
        'study.ai.title': 'AI 성경 분석',
        'study.comm.title': '주석',
        'study.cross.title': '교차 참조',
        'study.run-ai': 'AI로 선택 구절 분석',
        'study.analyzing': '분석 중…',
        'study.done': '완료',
        'ai.welcome': '저는 AI 성경 공부 도우미입니다. 왼쪽 구절을 선택 후 AI 분석 버튼을 눌러주세요.',
        'ai.tip': '클릭=선택/해제 · Shift+클릭=범위 선택 · 누적 선택 가능',
        'ai.placeholder': '질문을 입력하세요. 예: 이 구절의 역사적 배경은?',
        'ai.send': '전송',
        'notes.placeholder': '선택한 구절에 노트 추가…',
        'notes.save': '저장 ⌘↵',
        'notes.empty': '노트 없음\n구절을 선택하고 노트를 추가하세요',
        'bm.empty': '북마크 없음\n구절을 선택하고 추가하세요',
        'bm.add': '북마크 추가',
        'sel.selected': '선택됨',
        'sel.verses': '구절',
        'sel.copy': '복사',
        'sel.note': '노트',
        'sel.share': '공유',
        'sel.clear': '지우기',
        'nav.prev': '이전 장',
        'nav.next': '다음 장',
        'auth.login': '로그인',
        'auth.logout': '로그아웃',
        'auth.register': '회원가입',
        'auth.username': '사용자 이름',
        'auth.password': '비밀번호',
        'auth.email': '이메일',
        'auth.welcome': '다시 오셨군요',
        'auth.no-account': '계정 없음? 회원가입',
        'auth.has-account': '이미 계정이 있음? 로그인',
        'auth.title.login': 'OpenBible 로그인',
        'auth.title.register': '계정 만들기',
        'audio.listen': '이 장 듣기',
        'audio.follow': '따라 읽기',
        'audio.speed': '속도',
        'audio.close': '닫기',
        'settings.appearance': '외관',
        'settings.dark-mode': '다크 모드',
        'settings.font-size': '글자 크기',
        'settings.language': '언어',
        'settings.data': '데이터',
        'settings.notes-count': '노트 수',
        'settings.bm-count': '북마크 수',
        'settings.clear-notes': '노트 지우기',
        'settings.clear-bm': '북마크 지우기',
        'toast.copied': '클립보드에 복사됨',
        'toast.saved': '노트 저장됨',
        'toast.deleted': '삭제됨',
        'toast.bm-added': '북마크 추가됨',
        'toast.bm-exists': '이미 북마크됨',
        'toast.no-sel': '먼저 구절을 선택해 주세요',
        'toast.login-ok': '로그인 성공',
        'toast.logout-ok': '로그아웃되었습니다',
        'toast.register-ok': '등록 완료! 환영합니다!',
    }
};

// Current language (defaults to zh)
let _currentLang = localStorage.getItem('ob_lang') || 'zh';

function t(key) {
    return (LANGS[_currentLang] && LANGS[_currentLang][key]) ||
        (LANGS['zh'] && LANGS['zh'][key]) ||
        key;
}

function setLang(lang) {
    if (!LANGS[lang]) return;
    _currentLang = lang;
    localStorage.setItem('ob_lang', lang);
    applyI18n();
}

function getLang() { return _currentLang; }

function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const attr = el.dataset.i18nAttr; // optional: placeholder, title, etc.
        const val = t(key);
        if (attr) el.setAttribute(attr, val);
        else el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPh);
    });
    // Update lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === _currentLang);
    });
    // Fire custom event so app.js can react
    document.dispatchEvent(new CustomEvent('langchange', { detail: _currentLang }));
}

// Auto-apply on load
document.addEventListener('DOMContentLoaded', applyI18n);
