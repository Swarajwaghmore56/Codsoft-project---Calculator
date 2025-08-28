const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clearBtn = document.getElementById('clear');
const equalBtn = document.getElementById('equal');

let input = "";

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');
    if (value) {
      input += value;
      display.value = input;
    }
  });
});

clearBtn.addEventListener('click', () => {
  input = "";
  display.value = "";
});

equalBtn.addEventListener('click', () => {
  try {
    input = eval(input).toString();
    display.value = input;
  } catch (err) {
    display.value = "Error";
    input = "";
  }
});
