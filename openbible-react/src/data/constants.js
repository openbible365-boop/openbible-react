export const OT_BOOKS = [
    ['gen', '创世记'], ['exo', '出埃及记'], ['lev', '利未记'], ['num', '民数记'], ['deu', '申命记'],
    ['jos', '约书亚记'], ['jdg', '士师记'], ['rut', '路得记'], ['1sa', '撒母耳记上'], ['2sa', '撒母耳记下'],
    ['1ki', '列王纪上'], ['2ki', '列王纪下'], ['1ch', '历代志上'], ['2ch', '历代志下'], ['ezr', '以斯拉记'],
    ['neh', '尼希米记'], ['est', '以斯帖记'], ['job', '约伯记'], ['psa', '诗篇'], ['pro', '箴言'],
    ['ecc', '传道书'], ['sng', '雅歌'], ['isa', '以赛亚书'], ['jer', '耶利米书'], ['lam', '耶利米哀歌'],
    ['ezk', '以西结书'], ['dan', '但以理书'], ['hos', '何西阿书'], ['jol', '约珥书'], ['amo', '阿摩司书'],
    ['oba', '俄巴底亚书'], ['jon', '约拿书'], ['mic', '弥迦书'], ['nam', '那鸿书'], ['hab', '哈巴谷书'],
    ['zep', '西番雅书'], ['hag', '哈该书'], ['zec', '撒迦利亚书'], ['mal', '玛拉基书']
];

export const NT_BOOKS = [
    ['mat', '马太福音'], ['mrk', '马可福音'], ['luk', '路加福音'], ['jhn', '约翰福音'], ['act', '使徒行传'],
    ['rom', '罗马书'], ['1co', '哥林多前书'], ['2co', '哥林多后书'], ['gal', '加拉太书'], ['eph', '以弗所书'],
    ['php', '腓立比书'], ['col', '歌罗西书'], ['1th', '帖撒罗尼迦前书'], ['2th', '帖撒罗尼迦后书'],
    ['1ti', '提摩太前书'], ['2ti', '提摩太后书'], ['tit', '提多书'], ['phm', '腓利门书'],
    ['heb', '希伯来书'], ['jas', '雅各书'], ['1pe', '彼得前书'], ['2pe', '彼得后书'],
    ['1jn', '约翰壹书'], ['2jn', '约翰贰书'], ['3jn', '约翰叁书'], ['jud', '犹大书'], ['rev', '启示录']
];

export const ALL_BOOKS = [...OT_BOOKS, ...NT_BOOKS];
export const BOOK_NAME = Object.fromEntries(ALL_BOOKS.map(([k, v]) => [k, v]));

export const BOOK_CHAPTERS = {
    gen: 50, exo: 40, lev: 27, num: 36, deu: 34, jos: 24, jdg: 21, rut: 4, '1sa': 31, '2sa': 24,
    '1ki': 22, '2ki': 25, '1ch': 29, '2ch': 36, ezr: 10, neh: 13, est: 10, job: 42, psa: 150, pro: 31,
    ecc: 12, sng: 8, isa: 66, jer: 52, lam: 5, ezk: 48, dan: 12, hos: 14, jol: 3, amo: 9, oba: 1,
    jon: 4, mic: 7, nam: 3, hab: 3, zep: 3, hag: 2, zec: 14, mal: 4, mat: 28, mrk: 16, luk: 24,
    jhn: 21, act: 28, rom: 16, '1co': 16, '2co': 13, gal: 6, eph: 6, php: 4, col: 4, '1th': 5,
    '2th': 3, '1ti': 6, '2ti': 4, tit: 3, phm: 1, heb: 13, jas: 5, '1pe': 5, '2pe': 3,
    '1jn': 5, '2jn': 1, '3jn': 1, jud: 1, rev: 22
};

export const bookNames = {
    zh: {
        gen: '创世记', exo: '出埃及记', lev: '利未记', num: '民数记', deu: '申命记',
        jos: '约书亚记', jdg: '士师记', rut: '路得记', '1sa': '撒母耳记上', '2sa': '撒母耳记下',
        '1ki': '列王纪上', '2ki': '列王纪下', '1ch': '历代志上', '2ch': '历代志下',
        ezr: '以斯拉记', neh: '尼希米记', est: '以斯帖记', job: '约伯记', psa: '诗篇',
        pro: '箴言', ecc: '传道书', sng: '雅歌', isa: '以赛亚书', jer: '耶利米书',
        lam: '耶利米哀歌', ezk: '以西结书', dan: '但以理书', hos: '何西阿书', jol: '约珥书',
        amo: '阿摩司书', oba: '俄巴底亚书', jon: '约拿书', mic: '弥迦书', nah: '那鸿书',
        hab: '哈巴谷书', zep: '西番雅书', hag: '哈该书', zec: '撒迦利亚书', mal: '玛拉基书',
        mat: '马太福音', mrk: '马可福音', luk: '路加福音', jhn: '约翰福音', act: '使徒行传',
        rom: '罗马书', '1co': '哥林多前书', '2co': '哥林多后书', gal: '加拉太书', eph: '以弗所书',
        php: '腓立比书', col: '歌罗西书', '1th': '帖撒罗尼迦前书', '2th': '帖撒罗尼迦后书',
        '1ti': '提摩太前书', '2ti': '提摩太后书', tit: '提多书', phm: '腓利门书',
        heb: '希伯来书', jas: '雅各书', '1pe': '彼得前书', '2pe': '彼得后书',
        '1jn': '约翰一书', '2jn': '约翰二书', '3jn': '约翰三书', jud: '犹大书', rev: '启示录'
    },
    en: {
        gen: 'Genesis', exo: 'Exodus', lev: 'Leviticus', num: 'Numbers', deu: 'Deuteronomy',
        jos: 'Joshua', jdg: 'Judges', rut: 'Ruth', '1sa': '1 Samuel', '2sa': '2 Samuel',
        '1ki': '1 Kings', '2ki': '2 Kings', '1ch': '1 Chronicles', '2ch': '2 Chronicles',
        ezr: 'Ezra', neh: 'Nehemiah', est: 'Esther', job: 'Job', psa: 'Psalms',
        pro: 'Proverbs', ecc: 'Ecclesiastes', sng: 'Song of Solomon', isa: 'Isaiah', jer: 'Jeremiah',
        lam: 'Lamentations', ezk: 'Ezekiel', dan: 'Daniel', hos: 'Hosea', jol: 'Joel',
        amo: 'Amos', oba: 'Obadiah', jon: 'Jonah', mic: 'Micah', nah: 'Nahum',
        hab: 'Habakkuk', zep: 'Zephaniah', hag: 'Haggai', zec: 'Zechariah', mal: 'Malachi',
        mat: 'Matthew', mrk: 'Mark', luk: 'Luke', jhn: 'John', act: 'Acts',
        rom: 'Romans', '1co': '1 Corinthians', '2co': '2 Corinthians', gal: 'Galatians', eph: 'Ephesians',
        php: 'Philippians', col: 'Colossians', '1th': '1 Thessalonians', '2th': '2 Thessalonians',
        '1ti': '1 Timothy', '2ti': '2 Timothy', tit: 'Titus', phm: 'Philemon',
        heb: 'Hebrews', jas: 'James', '1pe': '1 Peter', '2pe': '2 Peter',
        '1jn': '1 John', '2jn': '2 John', '3jn': '3 John', jud: 'Jude', rev: 'Revelation'
    },
    ko: {
        gen: '창세기', exo: '출애굽기', lev: '레위기', num: '민수기', deu: '신명기',
        jos: '여호수아', jdg: '사사기', rut: '룻기', '1sa': '사무엘상', '2sa': '사무엘하',
        '1ki': '열왕기상', '2ki': '열왕기하', '1ch': '역대상', '2ch': '역대하',
        ezr: '에스라', neh: '느헤미야', est: '에스더', job: '욥기', psa: '시편',
        pro: '잠언', ecc: '전도서', sng: '아가', isa: '이사야', jer: '예레미야',
        lam: '예레미야애가', ezk: '에스겔', dan: '다니엘', hos: '호세아', jol: '요엘',
        amo: '아모스', oba: '오바댜', jon: '요나', mic: '미가', nah: '나훔',
        hab: '하박국', zep: '스바냐', hag: '학개', zec: '스가랴', mal: '말라기',
        mat: '마태복음', mrk: '마가복음', luk: '누가복음', jhn: '요한복음', act: '사도행전',
        rom: '로마서', '1co': '고린도전서', '2co': '고린도후서', gal: '갈라디아서', eph: '에베소서',
        php: '빌립보서', col: '골로새서', '1th': '데살로니가전서', '2th': '데살로니가후서',
        '1ti': '디모데전서', '2ti': '디모데후서', tit: '디도서', phm: '빌레몬서',
        heb: '히브리서', jas: '야고보서', '1pe': '베드로전서', '2pe': '베드로후서',
        '1jn': '요한일서', '2jn': '요한이서', '3jn': '요한삼서', jud: '유다서', rev: '요한계시록'
    }
};

export const AI_SUMMARIES = {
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

export const CROSS_REFS = {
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

export const VERSE_TIMESTAMPS = {
    'gen-1': [0, 4.5, 10.2, 15.8, 21.3, 26.1, 31.5, 37.2, 42.0, 46.8, 52.3, 57.1, 62.4, 67.8, 73.0, 78.5, 84.2, 89.6, 94.3, 99.1, 104.8, 111.2, 118.7, 126.3, 133.0, 139.4, 145.1, 151.3, 157.8, 163.2, 169.4],
    'gen-2': [0, 5, 11, 17, 23, 30, 37, 44, 50, 57, 64, 71, 78, 85, 92, 99, 107, 115, 123, 131, 140, 149, 158, 167, 177, 188],
    'jhn-1': [0, 4, 9, 14, 19, 24, 30, 36, 42, 48, 54, 61, 68, 75, 82, 89, 96, 103, 110, 117, 124, 131, 138, 145, 152, 159, 165, 172, 179, 187, 194, 201, 208, 215, 222, 229, 236, 243],
};

// Helper functions
export function bookDisplayName(book, lang) {
    if (bookNames[lang]) {
        return bookNames[lang][book] || bookNames['zh'][book] || book;
    }
    return BOOK_NAME[book] || book;
}

export function getChLabel(chapter, lang) {
    if (lang === 'ko') return `제${chapter}장`;
    if (lang === 'en') return `Ch. ${chapter}`;
    return `第${chapter}章`;
}

export function getVerseWord(lang) {
    if (lang === 'ko') return '절';
    if (lang === 'en') return 'verses';
    return '节';
}

export function refLabel(refs, lang) {
    if (!refs || refs.size === 0) return '';
    const arr = [...refs].sort((a, b) => {
        const [, ca, va] = a.split('-'); const [, cb, vb] = b.split('-');
        return ca !== cb ? +ca - +cb : +va - +vb;
    });
    const [b] = arr[0].split('-');
    const bkName = bookDisplayName(b, lang);
    if (arr.length === 1) { const [, ch, v0] = arr[0].split('-'); return `${bkName} ${ch}:${v0}`; }
    const byChap = {};
    arr.forEach(r => { const [, c, v] = r.split('-'); (byChap[c] = byChap[c] || []).push(+v); });
    const parts = Object.entries(byChap).map(([c, vs]) => {
        vs.sort((a, b) => a - b);
        const ranges = []; let start = vs[0], end = vs[0];
        for (let i = 1; i < vs.length; i++) {
            if (vs[i] === end + 1) end = vs[i];
            else { ranges.push(start === end ? `${start}` : `${start}-${end}`); start = end = vs[i]; }
        }
        ranges.push(start === end ? `${start}` : `${start}-${end}`);
        return `${c}:${ranges.join(',')}`;
    });
    return `${bkName} ${parts.join('; ')}`;
}
