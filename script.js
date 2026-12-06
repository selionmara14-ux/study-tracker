const goals = document.querySelectorAll(".goal");
const button = document.querySelector("#check-btn");
const result = document.querySelector("#result");

button.addEventListener("click", function () {
  let done = 0;

  for (const goal of goals) {
    if (goal.checked) {
      done++;
    }
  }

  if (done === goals.length) {
    result.textContent = `All ${done} goals done. Great job!`;
  } else {
    result.textContent = `You finished ${done} of ${goals.length} goals.`;
  }
});

