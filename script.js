const BASE_NUMBER = 10;
const startBtn = document.getElementById("startBtn");
const output = document.getElementById("output");

startBtn.addEventListener("click", () => {
  output.innerHTML = ""; 

  let name = prompt("Enter your name:");
  let userNum = parseInt(prompt("Enter a number:"));

  output.innerHTML += `
    <div class="task-card">
      <h3>🍓 Hello, ${name}!</h3>
      <p>🍍 BASE_NUMBER = ${BASE_NUMBER}</p>
      <p>🍌 Sum = ${BASE_NUMBER + userNum}</p>
      <p>🍎 Difference = ${BASE_NUMBER - userNum}</p>
      <p>🍉 Product = ${BASE_NUMBER * userNum}</p>
      <p>🍇 Quotient = ${(BASE_NUMBER / userNum).toFixed(2)}</p>
    </div>
  `;

  output.innerHTML += `<div class="divider">🍊🍊🍊</div>`;

  let sentence = prompt("Enter a short sentence:");
  output.innerHTML += `
    <div class="task-card">
      <h4>Strings & Methods</h4>
      <p>🔠 Uppercase: ${sentence.toUpperCase()}</p>
      <p>🔡 Lowercase: ${sentence.toLowerCase()}</p>
    </div>
  `;

  output.innerHTML += `<div class="divider">🍎🍎🍎</div>`;

  let ifCheck = (userNum >= 0) ? "Positive ✅" : "Negative ❌";
  output.innerHTML += `
    <div class="task-card">
      <h4>If & Ternary</h4>
      <p>📘 If statement check: ${userNum >= 0 ? "Positive ✅" : "Negative ❌"}</p>
      <p>📗 Ternary check: ${ifCheck}</p>
    </div>
  `;

  output.innerHTML += `<div class="divider">🍇🍇🍇</div>`;

  let forLoop = "";
  for (let i = 1; i <= userNum; i++) {
    forLoop += i + " ";
  }

  let whileLoop = "";
  let count = 5;
  while (count > 0) {
    whileLoop += count + " ";
    count--;
  }

  output.innerHTML += `
    <div class="task-card">
      <h4>Loops</h4>
      <p>🍒 For Loop: ${forLoop}</p>
      <p>🍑 While Loop (Countdown): ${whileLoop}</p>
    </div>
  `;

  output.innerHTML += `<div class="divider">🍓🍓🍓</div>`;

  function greetUser(userName) {
    return `🍓 Hello, ${userName}! 🍓`;
  }

  let fruits = [];
  for (let i = 0; i < 3; i++) {
    fruits.push(prompt(`Enter favorite fruit #${i + 1}:`));
  }

  output.innerHTML += `
    <div class="task-card">
      <h4>Functions & Arrays</h4>
      <p>${greetUser(name)}</p>
      <p>🍇 Your Favorite Fruits: ${fruits.join(", ")}</p>
    </div>
  `;
});
