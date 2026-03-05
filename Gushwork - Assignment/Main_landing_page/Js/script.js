const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    faqItems.forEach(el => {
      if(el !== item){
        el.classList.remove("active");
      }
    });

    item.classList.toggle("active");

  });

});

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Form Submitted Successfully!");
});