function setCurrentNav() {
    var links = document.querySelectorAll('header .nav a');
    var here = location.pathname.split('/').pop();
    for (var i = 0; i < links.length; i++) {
        var link = links[i];
        var href = link.getAttribute('href');
        if (!href) continue;
        var file = href.split('/').pop();
        if (file === here) {
            link.classList.add('current');
        }
    }
}

function computeZ(form) {
    var x = parseFloat(form.elements['x'].value);
    var y = parseFloat(form.elements['y'].value);
    var out = document.getElementById('z-output');
    if (isNaN(x) || isNaN(y) || x === 0 || y === 0) {
        out.textContent = 'Введите корректные X и Y (не нули)';
        return false;
    }
    var z = 1 / (x * y);
    out.textContent = 'Z = ' + z;
    return false;
}

function prepareAlgoSend() {
    var main = document.getElementById('algo');
    if (!main) return false;
    var x = parseFloat(main.elements['x'].value);
    var y = parseFloat(main.elements['y'].value);
    var out = document.getElementById('z-output');
    if (isNaN(x) || isNaN(y) || x === 0 || y === 0) {
        if (out) out.textContent = 'Введите корректные X и Y (не нули)';
        return false;
    }
    var z = 1 / (x * y);
    if (out) out.textContent = 'Z = ' + z;
    var sendForm = document.getElementById('algo-send');
    if (!sendForm) return false;
    if (sendForm.elements['x']) sendForm.elements['x'].value = String(x);
    if (sendForm.elements['y']) sendForm.elements['y'].value = String(y);
    if (sendForm.elements['z']) sendForm.elements['z'].value = String(z);
    sendForm.submit();
    return false;
}

function extractPassportData() {
    try {
        var val = document.getElementsByTagName('p')[2].childNodes[1].innerText;
        var target = document.getElementById('dom-read-result');
        if (target) target.textContent = val;
    } catch (e) {
    }
}

function latinizePassportOnClick() {
    var btn = document.getElementById('latinize');
    if (!btn) return;
    var container = document.getElementById('passport-template');
    if (!container) return;
    var fields = container.querySelectorAll('.p-field');
    var toTranslate = [];
    for (var i = 0; i < fields.length; i++) {
        var el = fields[i];
        if (!el.getAttribute('data-original')) {
            el.setAttribute('data-original', el.textContent);
        }
        toTranslate.push(el);
    }

    var map = {
        'А': 'A',
        'Б': 'B',
        'В': 'V',
        'Г': 'G',
        'Д': 'D',
        'Е': 'E',
        'Ё': 'Yo',
        'Ж': 'Zh',
        'З': 'Z',
        'И': 'I',
        'Й': 'Y',
        'К': 'K',
        'Л': 'L',
        'М': 'M',
        'Н': 'N',
        'О': 'O',
        'П': 'P',
        'Р': 'R',
        'С': 'S',
        'Т': 'T',
        'У': 'U',
        'Ф': 'F',
        'Х': 'Kh',
        'Ц': 'Ts',
        'Ч': 'Ch',
        'Ш': 'Sh',
        'Щ': 'Shch',
        'Ъ': '',
        'Ы': 'Y',
        'Ь': '',
        'Э': 'E',
        'Ю': 'Yu',
        'Я': 'Ya',
        'а': 'a',
        'б': 'b',
        'в': 'v',
        'г': 'g',
        'д': 'd',
        'е': 'e',
        'ё': 'yo',
        'ж': 'zh',
        'з': 'z',
        'и': 'i',
        'й': 'y',
        'к': 'k',
        'л': 'l',
        'м': 'm',
        'н': 'n',
        'о': 'o',
        'п': 'p',
        'р': 'r',
        'с': 's',
        'т': 't',
        'у': 'u',
        'ф': 'f',
        'х': 'kh',
        'ц': 'ts',
        'ч': 'ch',
        'ш': 'sh',
        'щ': 'shch',
        'ъ': '',
        'ы': 'y',
        'ь': '',
        'э': 'e',
        'ю': 'yu',
        'я': 'ya'
    };

    function translit(str) {
        var out = '';
        for (var j = 0; j < str.length; j++) {
            var ch = str[j];
            out += (map[ch] !== undefined) ? map[ch] : ch;
        }
        return out;
    }

    btn.addEventListener('click', function () {
        var isLatin = btn.getAttribute('data-latin') === '1';
        if (!isLatin) {
            for (var k = 0; k < toTranslate.length; k++) {
                var node = toTranslate[k];
                var orig = node.getAttribute('data-original') || '';
                node.textContent = translit(orig);
            }
            btn.setAttribute('data-latin', '1');
            btn.textContent = 'Кириллица';
        } else {
            for (var m = 0; m < toTranslate.length; m++) {
                var node2 = toTranslate[m];
                var orig2 = node2.getAttribute('data-original') || '';
                node2.textContent = orig2;
            }
            btn.setAttribute('data-latin', '0');
            btn.textContent = 'Латиница';
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    setCurrentNav();
    extractPassportData();
    latinizePassportOnClick();
});
