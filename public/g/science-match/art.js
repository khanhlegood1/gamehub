/** Hình vẽ của Ghép Cặp Khoa Học: tự vẽ bằng SVG cho game này, không dùng hình ngoài. */
(function () {
    'use strict';
    var INK = '#1d2b4f';
    function svg(body) {
        return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">' + body + '</g></svg>';
    }
    function shine(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="6" transform="rotate(35 ' + x + ' ' + y + ')" fill="#fff" opacity=".55" stroke="none"/>'; }
    function dot(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="none"/>'; }
    function planet(id, fill, inside) {
        return svg('<clipPath id="SMID-' + id + '"><circle cx="32" cy="32" r="24"/></clipPath><circle cx="32" cy="32" r="24" fill="' + fill + '"/>' +
            '<g clip-path="url(#SMID-' + id + ')" stroke="none">' + inside + '<circle cx="46" cy="42" r="26" fill="#000" opacity=".14"/></g>' +
            '<circle cx="32" cy="32" r="24" fill="none"/>' + shine(22, 20));
    }
    var drawn = 0;
    /** Mỗi lần vẽ một mã riêng: hai hình trùng mã thì khung cắt của hành tinh bị hỏng. */
    window.SM_draw = function (name) { drawn++; return (ART[name] || '').replace(/SMID/g, 'sm' + drawn); };
    var ART = {
        'Tim': svg('<path d="M25 22V7h8v15" fill="#5ac8e8"/><path d="M34 22c0-10 6-15 17-14v8c-6-1-9 1-9 7" fill="#e8456b"/><path d="M33 58C17 49 8 37 9 27c1-8 8-12 15-10 4 1 6 3 8 5 3-4 8-6 13-5 8 1 12 8 11 15-2 11-11 19-23 26Z" fill="#ff5d73"/><path d="M31 24c3 8 1 14 7 21M35 35l9-5M34 31l-8 6" fill="none" stroke="#b8274a"/>' + shine(18, 27)),
        'Phổi': svg('<path d="M28 20c-9 0-20 16-20 30 0 6 4 8 9 6 8-2 12-6 12-12V22Z" fill="#ff9fb6"/><path d="M36 20c9 0 20 16 20 30 0 6-4 8-9 6-8-2-12-6-12-12V22Z" fill="#ff9fb6"/><path d="M32 6v24M32 30l-8 8M32 30l8 8M22 36l-1 8M42 36l1 8" fill="none"/>' + shine(16, 38)),
        'Thận': svg('<path d="M40 7c11 2 16 14 14 27-2 14-10 23-21 22-10-1-13-10-8-16 5-5 6-9 2-13-6-7 1-22 13-20Z" fill="#c9584c"/><path d="M27 33c-9 0-12 8-12 24M28 28c-8-1-14-4-18-10" fill="none"/>' + shine(40, 17)),
        'Não': svg('<path d="M30 10c-7-3-15 1-15 8-7 1-10 9-6 15-3 7 2 14 9 13 1 7 9 10 14 5 6 5 14 3 15-4 8 1 13-6 9-13 5-6 2-14-5-15 0-8-9-13-15-9-2-2-4-2-6 0Z" fill="#f7a8d8"/><path d="M32 12v38M20 24c5-1 8 2 8 6M16 38c5-2 10 0 10 5M44 22c-5 0-7 4-6 8M50 36c-5-2-10 0-11 5" fill="none"/>'),
        'Ruột non': svg('<rect x="7" y="9" width="50" height="47" rx="18" fill="#ffd9a8"/><path d="M19 19h22a6 6 0 0 1 0 12H22a6 6 0 0 0 0 12h20a5 5 0 0 1 0 8H27" fill="none" stroke="#e9775a" stroke-width="7"/>'),
        'Nhân': svg('<circle cx="32" cy="32" r="24" fill="#b79cff"/><circle cx="38" cy="38" r="8" fill="#6f4fd6"/><path d="M18 26c4-8 8 2 12-5s6 0 10-3M17 40c5-5 6 4 11 1" fill="none"/>' + shine(22, 17)),
        'Ti thể': svg('<ellipse cx="32" cy="32" rx="27" ry="18" transform="rotate(-25 32 32)" fill="#ff9d4d"/><path d="M13 41l5-7 3 9 6-16 4 13 6-16 4 12 5-13 5 5" fill="none" stroke="#fff1d6"/>'),
        'Lục lạp': svg('<ellipse cx="32" cy="32" rx="27" ry="19" transform="rotate(-20 32 32)" fill="#63cf6a"/><g fill="#1f8f4e" stroke-width="1.8"><rect x="14" y="31" width="11" height="5" rx="2.5"/><rect x="14" y="36" width="11" height="5" rx="2.5"/><rect x="27" y="25" width="11" height="5" rx="2.5"/><rect x="27" y="30" width="11" height="5" rx="2.5"/><rect x="27" y="35" width="11" height="5" rx="2.5"/><rect x="40" y="19" width="11" height="5" rx="2.5"/><rect x="40" y="24" width="11" height="5" rx="2.5"/></g>'),
        'Màng tế bào': svg('<g stroke="none" fill="#5ac8e8">' + [8, 20, 32, 44, 56].map(function (x) { return '<circle cx="' + x + '" cy="18" r="6"/><circle cx="' + x + '" cy="46" r="6"/>'; }).join('') + '</g><path d="M6 25v6M11 25v6M18 25v6M23 25v6M41 25v6M46 25v6M53 25v6M58 25v6M6 39v-6M11 39v-6M18 39v-6M23 39v-6M41 39v-6M46 39v-6M53 39v-6M58 39v-6" fill="none"/><rect x="27" y="10" width="10" height="44" rx="5" fill="#ffd166"/>'),
        'Ribosome': svg('<ellipse cx="32" cy="23" rx="20" ry="15" fill="#4fc4b4"/><ellipse cx="32" cy="45" rx="24" ry="11" fill="#2f9e95"/><path d="M4 38c9-7 13 6 22 0s14 6 22 0 9-2 12-3" fill="none" stroke="#ff5d73" stroke-width="3.5"/>' + shine(22, 18)),
        'Sao Thủy': planet('me', '#b9b4ad', dot(22, 28, 6, '#8f8a84') + dot(38, 19, 4, '#8f8a84') + dot(36, 42, 8, '#8f8a84') + dot(47, 30, 3, '#8f8a84') + dot(21, 45, 3, '#8f8a84')),
        'Sao Kim': planet('ve', '#f4c661', '<path d="M4 22c14-8 22 6 36-1s18 0 22 0v7c-8-2-12 7-26 5s-20 6-32 2Z" fill="#ffe4a3"/><path d="M4 42c14-6 26 6 40 0s14-2 20-2v8c-12-2-16 8-32 5S12 52 4 52Z" fill="#e59a46"/>'),
        'Sao Hỏa': planet('ma', '#e4673f', '<path d="M12 26c8-6 14 0 20-2s8 6 2 9-16 1-22-7ZM30 44c6-4 16-2 20 1s-4 9-12 7-12-5-8-8Z" fill="#a83c2c"/><ellipse cx="32" cy="9" rx="13" ry="6" fill="#fff4ee"/>'),
        'Sao Mộc': planet('ju', '#e9c9a0', '<path d="M0 14h64v7H0ZM0 28h64v5H0ZM0 45h64v7H0Z" fill="#c4875a"/><path d="M0 37h64v4H0Z" fill="#fbead2"/><ellipse cx="42" cy="39" rx="8" ry="5" fill="#c4503c"/>'),
        'Sao Hải Vương': planet('ne', '#3f7fe8', '<path d="M4 24c16-5 30 4 56-2v5c-24 7-40-2-56 3Z" fill="#7fb4ff"/><path d="M8 44c14-3 30 3 48-1v4c-18 6-34 0-48 2Z" fill="#2a5fc0"/><ellipse cx="25" cy="36" rx="7" ry="4" fill="#24489a"/>')
    };
})();
