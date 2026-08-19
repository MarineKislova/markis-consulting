export function initAccordionFAQ() {
  const items = document.querySelectorAll(".accordion-faq__item");

  items.forEach((item) => {
    const header = item.querySelector(".accordion-faq-toggle");
    const body = item.querySelector(".accordion-faq__item-body");
    const icon = item.querySelector(".accordion-faq-icon");

    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // 1. Закрываем все открытые элементы
      items.forEach((el) => {
        el.classList.remove("active");
        el.querySelector(".accordion-faq__item-body").style.display = "none";
        el.querySelector(".accordion-faq-icon").textContent = "+";
      });

      // 2. Если текущий не был открыт — открываем его
      if (!isOpen) {
        item.classList.add("active");
        body.style.display = "block";
        icon.textContent = "-";
      }
    });
  });
}
