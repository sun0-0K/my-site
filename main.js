// 다크 모드
const modeBtn = document.querySelector("#modeBtn");
modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    modeBtn.textContent = "밝게";
  } else {
    modeBtn.textContent = "어둡게";
  }
});

// 좋아요 카운터
let likes = 0;
const likeBtn = document.querySelector("#likeBtn");
likeBtn.addEventListener("click", () => {
  likes++;
  document.querySelector("#count").textContent = likes;
});

// 품종 목록
const items = ["코리안 숏헤어", "러시안 블루", "페르시안"];
const list = document.querySelector("#list");
for (let i = 0; i < items.length; i++) {
  list.innerHTML += "<li>" + items[i] + "</li>";
}

// 저장한 별명으로 인사하기
const saved = localStorage.getItem("userName");
if (saved) {
  document.querySelector("#greeting").textContent = saved + "님, 환영합니다!";
}
