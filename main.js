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

// 고양이 카드 (이름, 사진, 설명을 같은 순서로 적기)
const names = ["코리안 숏헤어", "러시안 블루", "페르시안"];
const images = ["korean.png", "russian.png", "persian.png"];
const infos = [
  "우리나라에서 가장 자주 만나는 고양이예요. 털색과 무늬가 아주 다양해요.",
  "푸른빛이 도는 회색 털과 초록색 눈이 특징이에요. 목소리가 작은 편이에요.",
  "길고 풍성한 털과 납작한 얼굴이 특징이에요. 털이 엉키지 않게 자주 빗어 줘요."
];
const list = document.querySelector("#list");
for (let i = 0; i < names.length; i++) {
  list.innerHTML +=
    "<li><img src='images/" + images[i] + "' alt='" + names[i] + " 사진'>" +
    "<h3>" + names[i] + "</h3><p>" + infos[i] + "</p></li>";
}

// 저장한 별명으로 인사하기
const saved = localStorage.getItem("userName");
if (saved) {
  document.querySelector("#greeting").textContent = saved + "님, 환영합니다!";
}
