const welcomeButton = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeBtn");

welcomeButton.addEventListener("click", () => {
  welcomeMessage.textContent = "أهلاً بك! نتمنى لك قراءة ممتعة ومفيدة 🌟";
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const darkModeEnabled = document.body.classList.contains("dark-mode");
  themeButton.textContent = darkModeEnabled
    ? "العودة إلى المظهر الفاتح"
    : "تغيير مظهر الصفحة";
});
