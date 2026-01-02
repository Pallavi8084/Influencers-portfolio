/* =======================
   STATS COUNT ON HOVER
======================= */
document.querySelectorAll('.stat-item').forEach(item => {
    let started = false;

    item.addEventListener('mouseenter', () => {
        if (started) return;
        started = true;

        const countEl = item.querySelector('.count');
        const target = +item.dataset.target;
        let count = 0;

        const update = () => {
            if (count < target) {
                count += target / 100;
                countEl.textContent = Math.ceil(count);
                setTimeout(update, 20);
            } else {
                countEl.textContent = target;
            }
        };
        update();
    });
});
const track = document.querySelector(".carousel-track");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let scrollAmount = 0;
const cardWidth = 280;

nextBtn.addEventListener("click", () => {
  scrollAmount += cardWidth;
  track.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
});

prevBtn.addEventListener("click", () => {
  scrollAmount -= cardWidth;
  if (scrollAmount < 0) scrollAmount = 0;
  track.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});


const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const msg = form.message.value.trim();

  if (!name || !email || !msg) {
    message.style.color = "#ff4d4d";
    message.textContent = "Please fill in all fields.";
    return;
  }

  // Fake success (frontend only)
  message.style.color = "#4dff88";
  message.textContent = "Message sent successfully! 🚀";

  form.reset();
});

