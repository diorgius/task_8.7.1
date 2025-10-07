const orderNumberField = document.querySelector('#orderNumberField');
const answerField = document.querySelector('#answerField');
const minValueField = document.querySelector('#minValue');
const maxValueField = document.querySelector('#maxValue');
let phraseRandom;
let answerPhrase;
let orderNumber;
let answerNumber;
let gameRun = false;
orderNumberField.innerText = '';
answerField.innerText = '';

let hundred = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
let tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
let teens = ['десять', 'одинадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
let units = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];

function numberToText() {
    let number = parseInt(answerNumber);
    let text = '';

    if (number === 0) {
        text = 0;
    }
    if (number < 0) {
        text = 'минус ';
        number = Math.abs(number);
    }
    let numberHundreds = Math.floor(number / 100);
    let numberTens = Math.floor((number % 100) / 10) ;
    let numberUnits = Math.floor(number % 10);
    if (numberHundreds > 0) {
        text += hundred[(numberHundreds)];
    }
    if (numberTens === 1) {
        text += ' ' + teens[(numberUnits)];
    } else {
        text += ' ' + tens[(numberTens)];
        if (numberUnits > 0) {
            text += ' ' + units[(numberUnits)];
        }
    }
    return text;
}

function gameLaunch(phaseGame) {
    if (phaseGame === 'begin') {
        document.querySelector('#btnBegin').disabled = true;
    } else if (phaseGame === 'retry') {
        minValueField.value = '';
        maxValueField.value = '';
        document.querySelector('#btnBegin').disabled = false;
    }
    orderNumber = 1;
    gameRun = true;
    minValue = parseInt(minValueField.value);
    maxValue = parseInt(maxValueField.value);
    minValue = (minValue <= -999) ? minValue = -999 : (minValue >= 999) ? minValue = 999 : minValue;
    maxValue = (maxValue >= 999) ? maxValue = 999 : (maxValue <= -999) ? maxValue = -999 : maxValue;
    if (Number.isNaN(maxValue) || Number.isNaN(minValue)) {
        minValue = -999;
        maxValue = 999;
    }
    if (maxValue < minValue) {
        [maxValue, minValue] = [minValue, maxValue];
    }
    minValueField.value = minValue;
    maxValueField.value = maxValue;
    answerNumber = Math.floor((minValue + maxValue) / 2);
    orderNumberField.innerText = orderNumber;
    answerField.innerText = numberToText().length < 20 ? `${phraseGenerator('game')} ${numberToText()}?` : `${phraseGenerator('game')} ${answerNumber}?`
}

function phraseGenerator(resGame) {
    phraseRandom = Math.round(Math.random() * 3);
    switch (phraseRandom) {
        case 0:
            if (resGame === 'loose') {
                answerPhrase = `Вы загадали неправильное число!\n\u{1F928}`
            } else if (resGame === 'game') {
                answerPhrase = `Вы загадали число  `
            } else if (resGame === 'win') {
                answerPhrase = `Я всегда угадываю\n\u{1F60E}`
            }
            break;
        case 1:
            if (resGame === 'loose') {
                answerPhrase = `Не может быть!\n\u{1F914}`
            } else if (resGame === 'game') {
                answerPhrase = `Это число  `
            } else if (resGame === 'win') {
                answerPhrase = `О да!!!\n\u{1F973}`
            }
            break;
        case 2:
            if (resGame === 'loose') {
                answerPhrase = `Вы забыли число?\n\u{1F620}`
            } else if (resGame === 'game') {
                answerPhrase = `Возможно это число `
            } else if (resGame === 'win') {
                answerPhrase = `Я выиграл!\n\u{1F929}`
            }
            break;
        case 3:
            if (resGame === 'loose') {
                answerPhrase = `Я сдаюсь..\n\u{1F92F}`
            } else if (resGame === 'game') {
                answerPhrase = `Я думаю это число `
            } else if (resGame === 'win') {
                answerPhrase = `Я знаю все!\n\u{1F61C}`
            }
            break;
    }
    return answerPhrase;
}

function gameProccess(clickedBtn) {
    if (gameRun) {
        if (clickedBtn === 'over') {
            minValue = answerNumber + 1;
        } else if (clickedBtn === 'less') {
            maxValue = answerNumber - 1;
        }
        if (maxValue === answerNumber || minValue === answerNumber) {
            answerField.innerText = phraseGenerator('loose');
            gameRun = false;
        } else {
            answerNumber = Math.floor((minValue + maxValue) / 2);
            orderNumber++;
            orderNumberField.innerText = orderNumber;
            minValueField.value = minValue;
            maxValueField.value = maxValue;
            answerField.innerText = numberToText().length < 20 ? `${phraseGenerator('game')} ${numberToText()}?` : `${phraseGenerator('game')} ${answerNumber}?`
        }
    }
}

document.querySelector('#btnBegin').addEventListener('click', () => {gameLaunch('begin')});

document.querySelector('#btnRetry').addEventListener('click', () => {gameLaunch('retry')});

document.querySelector('#btnOver').addEventListener('click', () => {gameProccess('over')});

document.querySelector('#btnLess').addEventListener('click', () => {gameProccess('less')});

document.querySelector('#btnEqual').addEventListener('click', () => {
    if (gameRun) {
        answerField.innerText = phraseGenerator('win');
    }
});