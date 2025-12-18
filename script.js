const resetBtn = document.getElementById("reset");
let ehniiCard = null;
let hoyrDhCard = null;
let lock = false;
let point = 0;
const too = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
for (let i = too.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [too[i], too[j]] = [too[j], too[i]];
}
const spans = document.querySelectorAll(".card .val");
spans.forEach((span, index) => {
  span.textContent = too[index];
});
const cards = document.querySelectorAll(".card");
const onoo = document.getElementById("points");
const shalgah = () => {
  const v1 = ehniiCard.querySelector(".val").textContent;
  const v2 = hoyrDhCard.querySelector(".val").textContent;
  if (v1 === v2) {
    point++;
    onoo.textContent = point;
    butsah();
  } else {
    setTimeout(() => {
      ehniiCard.querySelector(".val").style.display = "none";
      hoyrDhCard.querySelector(".val").style.display = "none";
      butsah();
    }, 500);
  }
};
const butsah = () => {
  ehniiCard = null;
  hoyrDhCard = null;
  lock = false;
};
cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (lock) return;
    if (card === ehniiCard) return;
    const val = card.querySelector(".val");
    val.style.display = "block";
    if (!ehniiCard) {
      ehniiCard = card;
      return;
    }
    hoyrDhCard = card;
    lock = true;
    shalgah();
  });
});
resetBtn.addEventListener("click", () => {
  point = 0;
  onoo.textContent = point;
  spans.forEach((span) => (span.style.display = "none"));
  shuffle(too);
  spans.forEach((span, i) => (span.textContent = values[i]));
  ehniiCard = null;
  hoyrDhCard = null;
  lock = false;
});
