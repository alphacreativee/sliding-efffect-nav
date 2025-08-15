document.addEventListener("DOMContentLoaded", () => {
  initNavigation("menu");
});
function initNavigation(navId) {
  const nav = document.getElementById(navId);
  const navItems = nav.querySelectorAll("li a");
  const indicator = nav.querySelector(".nav-indicator");
  function initIndicator() {
    indicator.style.width = "0px";
    indicator.style.opacity = "0";
  }
  navItems.forEach((item, index) => {
    item.addEventListener("mouseenter", () => {
      const itemWidth = item.offsetWidth;
      const itemLeft = item.offsetLeft;

      // Hiển thị và di chuyển indicator
      indicator.style.width = itemWidth + "px";
      indicator.style.left = itemLeft + "px";
      indicator.style.opacity = "1";
    });

    // Click effect
    item.addEventListener("click", (e) => {
      e.preventDefault();

      // Add active class
      navItems.forEach((navItem) => navItem.classList.remove("active"));
      item.classList.add("active");

      // Pulse effect
      item.style.transform = "scale(0.95)";
      setTimeout(() => {
        item.style.transform = "translateY(-2px)";
      }, 100);

      // Simulate page navigation
      console.log(`Navigating to: ${item.textContent}`);
    });
  });
  nav.addEventListener("mouseleave", () => {
    indicator.style.width = "0px";
    indicator.style.opacity = "0";
  });
  initIndicator();
  window.addEventListener("resize", () => {
    setTimeout(initIndicator, 100);
  });
}
