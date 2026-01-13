const buttons = document.getElementsByClassName("same");
const boxes = document.getElementsByClassName("content");
let currentActiveTab = 0;

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", () => {
    // remove active from previous
    buttons[currentActiveTab].classList.remove("active");
    boxes[currentActiveTab].classList.remove("active");

    // add active to current
    buttons[i].classList.add("active");
    boxes[i].classList.add("active");

    // update tracker
    currentActiveTab = i;
  });
}
