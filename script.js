// animação de aparição suave ao rolar
document.addEventListener("scroll", () => {
  const imgs = document.querySelectorAll(".scene-img");
  imgs.forEach((img) => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      img.style.opacity = "1";
      img.style.transform = "translateY(0)";
    } else {
      img.style.opacity = "0";
      img.style.transform = "translateY(40px)";
    }
  });
});
