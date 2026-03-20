let lossStreak = 0;
let lastGameId = "";

chrome.storage.local.get(["lossStreak"], (data) => {
    if (typeof data.lossStreak === "number") {
        lossStreak = data.lossStreak;
    }
});

function setLossStreak(value) {
    lossStreak = value;
    chrome.storage.local.set({ lossStreak });
}

function checkChessComGameResult() {
    const currentUrl = window.location.href;
    const resultPopup = document.querySelector("header-title-component") || document.querySelector(".header-title-component");
    if (!resultPopup || resultPopup.offsetParent === null || currentUrl === lastGameId) {
        return;
    }
    // find who won white or black?  
    const resultText = resultPopup.innerText.trim();
    // find your color
    const board = document.querySelector('wc-chess-board');

    const isBlack = board.classList.contains('flipped');
    const whiteWon = resultText.includes("White Won");
    const blackWon = resultText.includes("Black Won");
    const isDraw = resultText.includes("Draw");



    // check if you won or not

    if (isBlack){
        if (isDraw || blackWon){
            setLossStreak(0);
        }
        else {
            setLossStreak(lossStreak + 1);
        }
    }
    else{
        if (isDraw || whiteWon){
            setLossStreak(0);
        }
        else{
            setLossStreak(lossStreak + 1);
        }
    }

    if (lossStreak > 2){
        alert("Hey there! Seems like you're playing on tilt. Consider taking a break.");
        setLossStreak(0);
    }
    lastGameId = currentUrl;
    
}

let processed = false;

function checkLichessGameResult(){
    const board = document.querySelector('.cg-wrap');
    if (!board) return;
    const resultElement = document.querySelector('.result-wrap .status');
    const scoreText =
        document.querySelector('.result-wrap .result')?.innerText.trim() || "";

    // reset when new game starts
    if (!scoreText) {
        processed = false;
        return;
    }

    if (!resultElement) return;
    if (processed) return;

    const resultText = resultElement.innerText.trim();

    if (!scoreText || !resultText) {
        return;
    }

    processed = true;

    const isBlack = board.classList.contains('orientation-black');

    const whiteWon =
        scoreText === "1-0" ||
        resultText.includes("White is victorious") ||
        resultText.includes("Black resigned");

    const blackWon =
        scoreText === "0-1" ||
        resultText.includes("Black is victorious") ||
        resultText.includes("White resigned");

    console.log({
        isBlack,
        scoreText,
        resultText,
        whiteWon,
        blackWon,
        lossStreak_before: lossStreak
    });

    if (isBlack){
        if (whiteWon) setLossStreak(lossStreak + 1);
        else setLossStreak(0);
    } else {
        if (blackWon) setLossStreak(lossStreak + 1);
        else setLossStreak(0);
    }

    console.log("AFTER:", lossStreak);

    if (lossStreak > 2){
        alert("Tilt detected. Take a break.");
        setLossStreak(0);
    }
}

if (window.location.hostname.includes('chess.com')){
    setInterval(checkChessComGameResult, 5000);
}
else if (window.location.hostname.includes('lichess.org')){
    setInterval(checkLichessGameResult, 5000);
}