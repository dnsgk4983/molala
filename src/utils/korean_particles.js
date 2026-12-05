export function format_player_name(text, name) {
    const last = Array.from(name.trim()).at(-1) || '';
    const code = last.charCodeAt(0);
    const jong = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 : null;
    const final = jong !== null ? jong !== 0 : /[013678lmn]$/i.test(last);
    const rieul = jong === 8 || /[178l]$/i.test(last);
    const pairs = {
        '이에요': final ? '이에요' : '예요',
        '예요': final ? '이에요' : '예요',
        '을/를': final ? '을' : '를',
        '은/는': final ? '은' : '는',
        '이/가': final ? '이' : '가',
        '과/와': final ? '과' : '와',
        '으로/로': final && !rieul ? '으로' : '로',
        '아/야': final ? '아' : '야'
    };
    return text.replace(/\{name\}(이에요|예요|을\/를|은\/는|이\/가|과\/와|으로\/로|아\/야)?/g, (_, particle) => name + (pairs[particle] || ''));
}
