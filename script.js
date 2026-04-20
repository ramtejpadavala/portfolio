// Typing Effect
const text = ["Web Developer", "CSE Student", "Problem Solver"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
  current = text[i];

  if (!isDeleting) {
    document.getElementById("typing").textContent =
      current.substring(0, j++);
  } else {
    document.getElementById("typing").textContent =
      current.substring(0, j--);
  }

  if (j == current.length) isDeleting = true;
  if (j == 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Dark mode
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
};