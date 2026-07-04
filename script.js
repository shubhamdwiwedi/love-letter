const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

const heart = document.getElementById("heart");

const loveYes = document.getElementById("loveYes");
const loveNo = document.getElementById("loveNo");

const marryYes = document.getElementById("marryYes");
const marryNo = document.getElementById("marryNo");

const letterText = document.getElementById("letterText");
const gallery = document.getElementById("gallery");

const letter = `dear my shona,

First of all let me tell you that you are very beautiful.

I love the way you smile, your eyes makes me fall in love every time i see them, I know you also love me a lot and ther eis no dobubt that's why you have reached to this page other wise you could have clicke dthe no button.

I know we have gone through a tough time nowadays , but belive me i love you very much and I want to marry you,

I know you also love me a lot but because of what i have done in my past you dont trust me blindly like before.

but belive me shona I will gain your trust again. And please forgive me for what i use to talk with my friends thats what boys talk is you wont understand,

Beacuse you are a beautiful girl, With such a nice pure soul so forgive me and love me...

NOTE: i will update this message section whenever i want to send you a special letter. 

With all my love,
kesu rani badi sayani ❤️`;

const photos = [
  {
    src: "images/photo1.jpeg",
    caption: "My favourite smile ❤️"
  },
  {
    src: "images/photo2.jpeg",
    caption: "Your Hotest Picture"
  },
  {
    src: "images/photo3.jpeg",
    caption: "Forever us"
  },
  {
    src: "images/photo4.jpeg",
    caption: "You and me"
  }
];

function showScreen(current, next) {
  gsap.killTweensOf(current);
  gsap.killTweensOf(next);

  gsap.to(current, {
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    ease: "power2.inOut",
    onComplete: () => {
      current.classList.remove("active");
      current.style.opacity = "";
      current.style.transform = "";

      next.classList.add("active");

      gsap.fromTo(
        next,
        {
          opacity: 0,
          scale: 0.85
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }
  });
}

function moveButton(button) {
  const padding = 20;
  const btnWidth = button.offsetWidth;
  const btnHeight = button.offsetHeight;

  const maxX = window.innerWidth - btnWidth - padding;
  const maxY = window.innerHeight - btnHeight - padding;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  button.style.position = "fixed";
  button.style.left = `${randomX}px`;
  button.style.top = `${randomY}px`;
  button.style.zIndex = "100";

  gsap.fromTo(
    button,
    { scale: 0.8 },
    {
      scale: 1,
      duration: 0.3,
      ease: "back.out(2)"
    }
  );
}

[loveNo, marryNo].forEach((button) => {
  button.addEventListener("mouseover", () => moveButton(button));
  button.addEventListener("click", () => moveButton(button));
  button.addEventListener("touchstart", () => moveButton(button));
});

loveYes.addEventListener("click", () => {
  gsap.to(heart, {
    scale: 1.8,
    rotate: 20,
    opacity: 0,
    duration: 0.7,
    ease: "power2.inOut",
    onComplete: () => {
      showScreen(screen1, screen2);
    }
  });
});

marryYes.addEventListener("click", () => {
  showScreen(screen2, screen3);

  setTimeout(() => {
    typeLetter();
  }, 700);

  setTimeout(() => {
    createGallery();
  }, 4500);
});

function typeLetter() {
  let index = 0;
  letterText.innerHTML = "";

  const interval = setInterval(() => {
    letterText.innerHTML += letter.charAt(index);
    index++;

    if (index >= letter.length) {
      clearInterval(interval);
    }
  }, 35);
}

function createGallery() {
  gallery.innerHTML = "";

  photos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.classList.add("polaroid");

    const rotation = index % 2 === 0 ? "-5deg" : "5deg";
    card.style.setProperty("--rotate", rotation);

    card.innerHTML = `
      <img src="${photo.src}" alt="memory photo">
      <p>${photo.caption}</p>
    `;

    gallery.appendChild(card);
  });

  gsap.from(".polaroid", {
    opacity: 0,
    y: 80,
    scale: 0.7,
    stagger: 0.2,
    duration: 0.8,
    ease: "back.out(1.7)",
    clearProps: "all"
  });
}

function createFloatingHearts() {
  const bg = document.querySelector(".bg-hearts");

  setInterval(() => {
    const floatingHeart = document.createElement("span");
    floatingHeart.innerHTML = "❤️";

    floatingHeart.style.left = Math.random() * 100 + "vw";
    floatingHeart.style.animationDuration = Math.random() * 3 + 4 + "s";
    floatingHeart.style.fontSize = Math.random() * 20 + 18 + "px";

    bg.appendChild(floatingHeart);

    setTimeout(() => {
      floatingHeart.remove();
    }, 7000);
  }, 500);
}

createFloatingHearts();

gsap.from("#screen1 h1", {
  y: 40,
  opacity: 0,
  duration: 1,
  clearProps: "all"
});

gsap.from("#screen1 .btn", {
  y: 30,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8,
  delay: 0.5,
  clearProps: "all"
});