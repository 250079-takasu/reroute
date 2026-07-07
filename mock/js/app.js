// ==========================
// Reroute
// app.js
// ==========================

// 画面
const pages = document.querySelectorAll(".page");

// ナビゲーションボタン
const navButtons = document.querySelectorAll(".nav-btn");

// --------------------------
// 画面切り替え
// --------------------------

function changePage(pageId) {

    // 全画面を非表示
    pages.forEach(page => {

        page.classList.remove("active");

    });

    // 指定画面を表示
    document
        .getElementById(pageId)
        .classList.add("active");


    // ボタン色変更
    navButtons.forEach(button => {

        button.classList.remove("active");

    });

    document
        .querySelector(`[data-page="${pageId}"]`)
        .classList.add("active");

}


// --------------------------
// ボタンイベント
// --------------------------

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        const pageId = button.dataset.page;

        changePage(pageId);

    });

});


// --------------------------
// 初期表示
// --------------------------

changePage("homePage");


// --------------------------
// AIボタン
// --------------------------

const rerouteButton = document.querySelector(".ai-card button");

if (rerouteButton) {

    rerouteButton.addEventListener("click", () => {

        alert(
`AIがリルートを開始しました！

（現在はモック画面です）`
        );

    });

}