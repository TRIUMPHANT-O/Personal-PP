
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".resume").style.opacity = "0";
  document.querySelector(".resume").style.transform = "translateY(20px)";

  setTimeout(() => {
    document.querySelector(".resume").style.transition = "0.8s ease";
    document.querySelector(".resume").style.opacity = "1";
    document.querySelector(".resume").style.transform = "translateY(0)";
  }, 200);
});
