const box = document.getElementById("omikujiBox");
const startScreen = document.getElementById("startScreen");
const resultScreen = document.getElementById("resultScreen");
const resultArea = document.querySelector(".result-area");
const resultImage = document.getElementById("resultImage");
const resultTitle = document.getElementById("resultTitle");
const backButton = document.getElementById("backButton");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const flashOverlay = document.getElementById("flashOverlay");

const fortunes = [
    { image: "images/1.png", title: "きちがいおんな１" },
    { image: "images/2.png", title: "きちがいおんな２" },
    { image: "images/3.png", title: "きちがいおんな３" },
    { image: "images/4.png", title: "きちがいおんな４" },
    { image: "images/5.png", title: "きちがいおんな５" }
];

let isDrawing = false;
let lastIndex = -1;

// 画像を事前読み込み
fortunes.forEach((fortune) => {
    const img = new Image();
    img.src = fortune.image;
});

function pickRandomIndex() {
    if (fortunes.length <= 1) return 0;
    let index = Math.floor(Math.random() * fortunes.length);
    while (index === lastIndex) {
        index = Math.floor(Math.random() * fortunes.length);
    }
    lastIndex = index;
    return index;
}

function triggerFlash() {
    if (!flashOverlay) return;
    flashOverlay.classList.remove("active");
    void flashOverlay.offsetWidth;
    flashOverlay.classList.add("active");
}

function showResult(selectedFortune) {
    resultImage.src = selectedFortune.image;
    resultImage.alt = selectedFortune.title;
    resultTitle.textContent = selectedFortune.title;

    startScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    // 登場アニメを毎回再生
    resultArea.classList.remove("is-appearing");
    void resultArea.offsetWidth;
    resultArea.classList.add("is-appearing");

    isDrawing = false;
}

// おみくじを引く
function drawOmikuji() {
    if (isDrawing) return;

    isDrawing = true;
    box.classList.add("shake");

    const selectedFortune = fortunes[pickRandomIndex()];

    setTimeout(() => {
        const loader = new Image();
        loader.onload = () => {
            triggerFlash();
            setTimeout(() => {
                box.classList.remove("shake");
                showResult(selectedFortune);
            }, 180);
        };
        loader.onerror = () => {
            box.classList.remove("shake");
            alert("画像が読み込めません。imagesフォルダを確認してください。");
            isDrawing = false;
        };
        loader.src = selectedFortune.image;
    }, 2000);
}

// 最初の画面のどこをタッチしても抽選
startScreen.addEventListener("click", drawOmikuji);

// 結果画像をタップしたら画面いっぱいに表示
resultImage.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!resultImage.src) return;
    lightboxImage.src = resultImage.src;
    lightboxImage.alt = resultImage.alt;
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
});

// 全画面表示をどこでもタップして閉じる
lightbox.addEventListener("click", () => {
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
});

// もう一度引く
backButton.addEventListener("click", () => {
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    box.classList.remove("shake");
});
