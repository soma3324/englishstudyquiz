'use strict';

const startButton = document.getElementById('start-button');
const questionArea = document.getElementById('question-area');
const answerArea = document.getElementById('answer-area');
const answerInput = document.getElementById('answer-input');
const answerButton = document.getElementById('answer-button');
const resultArea = document.getElementById('result-area');

// 日本語の問題（30問）
const questionsJP = [
    '関数', '配列', 'オブジェクト', '変数', '定数', '戻り値', '引数', '条件分岐', '繰り返し',
    'ループ', 'クラス', 'インスタンス', 'メソッド', 'プロパティ', '例外', 'エラー',
    'イベント', '非同期処理', '同期処理', '文字列', '数値', '真偽値', '比較演算子',
    '論理演算子', '初期化', '宣言', '代入', '実行', '読み込み', '書き込み'
];

// 英語の答え（30問）
const answersEN = [
    'function', 'array', 'object', 'variable', 'constant', 'returnvalue', 'argument', 'conditional',
    'loop', 'loop', 'class', 'instance', 'method', 'property', 'exception', 'error',
    'event', 'asynchronous', 'synchronous', 'string', 'number', 'boolean', 'comparison',
    'logical', 'initialize', 'declare', 'assign', 'execute', 'read', 'write'
];

let questionIndexes = [];
let currentIndex = 0;
let score = 0;

// スタートボタン
startButton.addEventListener('click', () => {

    // スタートボタンを隠す
    document.getElementById('start-area').style.display = 'none';

    // スタートで解答欄を表示
    answerArea.style.display = 'block';

    // ランダムに10問選ぶ
    questionIndexes = [];
    for (let i = 0; i < 10; i++) {
        const randomIndex = Math.floor(Math.random() * questionsJP.length);
        questionIndexes.push(randomIndex);
    }

    currentIndex = 0;
    score = 0;

    resultArea.innerText = '';
    showQuestion();
});

// 回答ボタン
answerButton.addEventListener('click', () => {
    checkAnswer();
});

// Enterキーで回答
answerInput.addEventListener('keydown', (event) => {
    if (event.code === 'Enter') {
        checkAnswer();
    }
});

// 問題表示
function showQuestion() {
    const qIndex = questionIndexes[currentIndex];
    questionArea.innerText = `問題 ${currentIndex + 1} / 10： 「${questionsJP[qIndex]}」 の英語は？`;

    answerInput.value = '';
    answerInput.focus();
}

// 回答チェック
function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    if (userAnswer.length === 0) return;

    const qIndex = questionIndexes[currentIndex];
    const correct = answersEN[qIndex];

    resultArea.innerText = '';

    if (userAnswer.toLowerCase() === correct.toLowerCase()) {
        score++;
        resultArea.innerText = '正解！';
    } else {
        resultArea.innerText = `不正解… 正しい答え： ${correct}`;
    }

    const nextButton = document.createElement('button');

    if (currentIndex < 9) {
        nextButton.innerText = '次へ';
        nextButton.addEventListener('click', () => {
            currentIndex++;
            resultArea.innerText = '';
            showQuestion();
        });

    } else {
        nextButton.innerText = '結果を見る';
        nextButton.addEventListener('click', () => {
            showFinalResult();
        });
    }

    resultArea.appendChild(nextButton);
}

// 最終結果
function showFinalResult() {
    questionArea.innerText = '';
    resultArea.innerText = `終了！あなたの得点は ${score} / 10`;

    const retryButton = document.createElement('button');
    retryButton.innerText = 'もう一度';
    retryButton.addEventListener('click', () => {
        startButton.dispatchEvent(new Event('click'));
    });

    const homeButton = document.createElement('button');
    homeButton.innerText = 'ホームへ';
    homeButton.addEventListener('click', () => {
        questionArea.innerText = '';
        resultArea.innerText = '';

        // ホームに戻ったら解答欄を隠す
        answerArea.style.display = 'none';

        // スタートボタンを再表示
        document.getElementById('start-area').style.display = 'block';
    });

    resultArea.appendChild(document.createElement('br'));
    resultArea.appendChild(retryButton);
    resultArea.appendChild(homeButton);
}
