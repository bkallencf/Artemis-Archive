const questionsFAQ = document.querySelectorAll(".FAQ-question");
const answersFAQ = document.querySelectorAll(".FAQ-answer");

questionsFAQ.forEach(function (question) {
  question.addEventListener("click", function () {

    answersFAQ.forEach(function (answer) {
      answer.style.display = "none";
    });

    const answerFAQ = question.nextElementSibling;
    answerFAQ.style.display = "block";
  });
});