let button = document.getElementById("submitButton");
let results = document.getElementById("displayMessages");

// Update this path if bratzMain4.jpg is inside a subfolder (e.g. "images/bratzMain4.jpg")
const RESULT_IMAGE = "bratzMain4.jpg";

button.addEventListener("click", function () {
  checkAnswers();
});

function checkAnswers() {
  let score = 0;

  let ans1 = document.querySelector('input[name="question1"]:checked')?.value || "";
  if (ans1 === "True") {
    score++;
  }

  let ans2 = document.querySelector('input[name="question2"]:checked')?.value || "";
  if (ans2 === "False") {
    score++;
  }

  let ans3 = document.querySelector('input[name="question3"]:checked')?.value || "";
  if (ans3 === "Yasmin") {
    score++;
  }

  let ans4 = document.querySelector('input[name="question4"]:checked')?.value || "";
  if (ans4 === "MGA Entertainment") {
    score++;
  }

  let ans5 = (document.getElementById("bratzColor")?.value || "").toLowerCase();
  if (ans5 >= "#8db600") {
    score++;
  }

  let ans6 = (document.getElementById("writtenAnswer")?.value || "").trim().toLowerCase();
  if (ans6 === "sasha") {
    score++;
  }

  let ans7 = (document.getElementById("mathAnswer")?.value || "").trim();
  if (ans7 !== "" && Number(ans7) === 15) {
    score++;
  }

  let feedback = "Time for a Bratz marathon!";
  if (score === 7) {
    feedback = "You're a true bratz expert!";
  } else if (score >= 5) {
    feedback = "You're definitely a Bratz fan!";
  } else if (score >= 3) {
    feedback = "You're learning your bratz history!";
  }

  results.innerHTML = `
    <h2>your bratz quiz results</h2>
    <h4>you scored ${score} out of 7</h4>
    <p>${feedback}</p>
    <img class="mainFour" src="${RESULT_IMAGE}" alt="Four Bratz characters" />
    <br>
    <button type="button" id="tryAgainButton">Try Again</button>
  `;

  const resultImg = results.querySelector("img.mainFour");
  if (resultImg) {
    resultImg.addEventListener("error", function () {
      console.error("Could not load image at path:", RESULT_IMAGE);
    });
  }

  let tryAgainButton = document.getElementById("tryAgainButton");
  if (tryAgainButton) {
    tryAgainButton.addEventListener("click", function () {
      location.reload();
    });
  }
}