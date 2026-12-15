
function numberToWords(input) {
    if (typeof input !== 'string' || !/^-?\d+$/.test(input)) {
        throw new Error('Введите целое число в виде строки');
    }

    const number = BigInt(input);

    if (number === 0n) return 'ноль';

    const units = ['', 'один', 'два', 'три', 'четыре',
        'пять', 'шесть', 'семь', 'восемь', 'девять'];

    const femaleUnits = ['', 'одна', 'две', 'три', 'четыре',
        'пять', 'шесть', 'семь', 'восемь', 'девять'];

    const teens = ['десять', 'одиннадцать', 'двенадцать',
        'тринадцать', 'четырнадцать', 'пятнадцать',
        'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];

    const tens = ['', '', 'двадцать', 'тридцать', 'сорок',
        'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];

    const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста',
        'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

    const scales = [
        null,
        ['тысяча', 'тысячи', 'тысяч'],
        ['миллион', 'миллиона', 'миллионов'],
        ['миллиард', 'миллиарда', 'миллиардов'],
        ['триллион', 'триллиона', 'триллионов'],
        ['квадриллион', 'квадриллиона', 'квадриллионов']
    ];

    function ending(n, forms) {
        if (n % 100 >= 11 && n % 100 <= 14) return forms[2];
        if (n % 10 === 1) return forms[0];
        if (n % 10 >= 2 && n % 10 <= 4) return forms[1];
        return forms[2];
    }

    function convertGroup(n, female) {
        const result = [];
        const h = Math.floor(n / 100);
        const t = Math.floor((n % 100) / 10);
        const u = n % 10;

        if (h) result.push(hundreds[h]);

        if (t === 1) {
            result.push(teens[u]);
        } else {
            if (t) result.push(tens[t]);
            if (u) result.push(female ? femaleUnits[u] : units[u]);
        }

        return result.join(' ');
    }

    const negative = number < 0n;
    let value = negative ? -number : number;
    const result = [];
    let index = 0;

    while (value > 0n) {
        const group = Number(value % 1000n);

        if (group > 0) {
            if (index >= scales.length) {
                throw new Error('Число слишком большое');
            }

            let words = convertGroup(group, index === 1);

            if (index > 0) {
                words += ' ' + ending(group, scales[index]);
            }

            result.unshift(words);
        }

        value /= 1000n;
        index++;
    }

    return (negative ? 'минус ' : '') + result.join(' ');
}

module.exports = numberToWords;
