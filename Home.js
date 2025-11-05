  const elements = document.querySelectorAll('.fade-scroll');
  
  function showOnScroll() {
    elements.forEach(el => {
      const position = el.getBoundingClientRect().top;
      if (position < window.innerHeight - 100) {
        el.classList.add('show');
      }
    });
  }

  window.addEventListener('scroll', showOnScroll);
  showOnScroll();

  const cards = document.querySelectorAll("[data-animate]");

function showCards() {
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect().top;
    if (rect < window.innerHeight - 70) {
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showCards);
showCards();
document.querySelector(".learn-more-btn").addEventListener("click", function(e) {
  e.preventDefault();
  document.querySelector("#why").scrollIntoView({
    behavior: "smooth"
  });
});

let popup = document.getElementById("popup");
let openBtn = document.getElementById("openPopupBtn");
let closeBtn = document.getElementById("closePopupBtn");
let closeBtn2 = document.getElementById("closePopupBtn2");

openBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
});

closeBtn2.addEventListener("click", () => {
  popup.classList.add("hidden");
});

let stars = document.querySelectorAll(".star");
let rating = 0;

stars.forEach(star => {
  star.addEventListener("click", function() {
    rating = this.getAttribute("data-value");
    stars.forEach(s => s.classList.remove("selected"));
    for(let i = 0; i < rating; i++) stars[i].classList.add("selected");
  });
});
{
const form = document.getElementById("feedbackForm");
const popup = document.getElementById("thankPopup");
const closePopup = document.getElementById("closePopup");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  popup.classList.remove("hidden"); // Show popup
  form.reset();
  stars.forEach(s => s.classList.remove("selected"));
  rating = 0;
});

closePopup.addEventListener("click", () => {
  popup.classList.add("hidden"); // Hide popup
});
}
document.getElementById("signInBtn").addEventListener("click", function () {
  window.location.href = "SignUp.html";  // yahan apna actual login page ka naam likho
});
