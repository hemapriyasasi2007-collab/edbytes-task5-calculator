function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

document.getElementById("operations").onclick = (e) => {
  const op = e.target.dataset.op;

  if (!op) return;

  const a = document.getElementById("a").value;
  const b = document.getElementById("b").value;

  const result = document.getElementById("result");

  // Check blank inputs
  if (a.trim() === "" || b.trim() === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  // Convert inputs into numbers
  const num1 = Number(a);
  const num2 = Number(b);

  // Check valid numbers
  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  let answer;

  // Perform selected operation
  switch (op) {
    case "+":
      answer = add(num1, num2);
      break;

    case "-":
      answer = subtract(num1, num2);
      break;

    case "*":
      answer = multiply(num1, num2);
      break;

    case "/":
      if (num2 === 0) {
        result.textContent = "Cannot divide by zero!";
        return;
      }
      answer = divide(num1, num2);
      break;

    default:
      result.textContent = "Invalid operation.";
      return;
  }

  result.textContent = "Result: " + answer;
};
