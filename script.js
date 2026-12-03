
// PASSWORD SYSTEM

const correctPassword = "20october";

const lockScreen = document.getElementById("lockScreen");
const mainWebsite = document.getElementById("mainWebsite");
const passwordInput = document.getElementById("secretPassword");
const unlockBtn = document.getElementById("unlockBtn");
const errorMessage = document.getElementById("errorMessage");

function unlockWebsite() {
  const password = passwordInput.value.trim().toLowerCase();

  if (password === correctPassword) {
    lockScreen.style.display = "none";
    mainWebsite.style.display = "block";
    document.body.style.overflow = "auto";
  } else {
    errorMessage.innerText =
      "Oops! Madam Ji, birthday yaad nahi? 🥺🌻";

    passwordInput.value = "";
  }
}

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});

// START BUTTON

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth"
  });
});

// FORGIVE BUTTON

document.getElementById("forgiveBtn").addEventListener("click", () => {
  document.getElementById("response").innerText =
    "YAYYY! 🥹💛 Thank you Divya Madam Ji! Stay happy always! 🌻";

  createFlowers();
});

// TIME BUTTON

document.getElementById("laterBtn").addEventListener("click", () => {
  document.getElementById("response").innerText =
    "Koi baat nahi Madam Ji ❤️ Aap apna time lo. Jab mann ho tab baat kar lena. 🌻";
});

// FLOWER ANIMATION

function createPetal() {
  const petal = document.createElement("div");

  petal.className = "petal";
  petal.innerText = Math.random() > 0.5 ? "🌼" : "💛";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 15) + "px";
  petal.style.animationDuration = (4 + Math.random() * 5) + "s";

  document.getElementById("petals").appendChild(petal);

  setTimeout(() => petal.remove(), 9500);
}

function createFlowers() {
  for (let i = 0; i < 35; i++) {
    setTimeout(createPetal, i * 100);
  }
}

setInterval(createPetal, 1200);
