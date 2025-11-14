document.getElementById("calculate").addEventListener("click", function () {
  let num1 = document.querySelector(".operand1").value;
  let num2 = document.querySelector(".operand2").value;
  let result = document.querySelector(".result");
  let operator = document.getElementById("operations").value;

  switch (operator) {
    case "add":
      result.innerHTML = Number(num1) + Number(num2);
      break;
    case "subtract":
      result.innerHTML = Number(num1) - Number(num2);
      break;
    case "divide":
      result.innerHTML = Number(num1) / Number(num2);
      break;
    case "multiply":
      result.innerHTML = Number(num1) * Number(num2);
  }
});
