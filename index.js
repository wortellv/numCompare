const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultText = document.getElementById("result");
const compareBtn = document.getElementById("compareBtn");

compareBtn.addEventListener("click", () => {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (isNaN(num1) || isNaN(num2)) {
    resultText.textContent = "?";
    return;
  }

  if (num1 > num2) {
    resultText.textContent = ">";
  } else if (num1 < num2) {
    resultText.textContent = "<";
  } else {
    resultText.textContent = "=";
  }
});
