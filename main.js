const musicBtn = document.querySelector(".music-btn");

const music = document.getElementById("weddingMusic");

musicBtn.onclick = () => {

    if(music.paused){

        music.play();

        musicBtn.innerHTML = "❚❚";

    }else{

        music.pause();

        musicBtn.innerHTML = "♫";

    }

};

const sections = document.querySelectorAll(".hero-section");

sections.forEach(section => {

    const slider = section.querySelector(".slider");

    const img = slider.querySelector("img");

    const moveAmount =
    img.clientWidth +
    parseInt(getComputedStyle(slider).gap);

    section.querySelector(".right").onclick = () => {

        slider.scrollTo({
            left: slider.scrollLeft + moveAmount,
            behavior: "smooth"
        });

    };

    section.querySelector(".left").onclick = () => {

        slider.scrollTo({
            left: slider.scrollLeft - moveAmount,
            behavior: "smooth"
        });

    };

});



const targetDate = new Date("2026-09-01 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const months = Math.floor(distance / (1000 * 60 * 60 * 24 * 30));
  const weeks = Math.floor(distance / (1000 * 60 * 60 * 24 * 7));
  const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("months").innerText = months;
  document.getElementById("weeks").innerText = weeks;
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();




const reveals = document.querySelectorAll(".reveal");

function showOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll();

