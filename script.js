const questions = document.querySelectorAll(".faq-question");
  
  questions.forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;

      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
        btn.querySelector("span").textContent = "+";
      } else {
        document.querySelectorAll(".faq-answer").forEach(a => a.style.maxHeight = null);
        document.querySelectorAll(".faq-question span").forEach(s => s.textContent = "+");

        answer.style.maxHeight = answer.scrollHeight + "px";
        btn.querySelector("span").textContent = "×";
      }
    });
  });