const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const cartStatus = document.querySelector("#cartStatus");
const toast = document.querySelector("#toast");

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "เปิดเมนู");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "ปิดเมนู" : "เปิดเมนู");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll(".add-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    cartStatus.textContent = `คุณสนใจ ${product} — สามารถติดต่อสอบถามรายละเอียดได้ที่ส่วนติดต่อเรา`;
    showToast(`เพิ่ม "${product}" ในรายการสินค้าที่สนใจแล้ว`);
  });
});

document.querySelector("#currentYear").textContent = new Date().getFullYear();
