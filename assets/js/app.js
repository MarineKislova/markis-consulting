import * as commonFunctions from "./modules/functions.js";
import { initAccordionFAQ } from "./modules/accordeonFAQ.js";
import { initPrices } from "./modules/price.js";

commonFunctions.isWebp();

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  //price
  initPrices();

  // Универсальная функция выпадающих меню (ТОЛЬКО ПО КЛИКУ)
  function initDropdown(parentSelector, buttonSelector, submenuSelector) {
    const menuItems = document.querySelectorAll(parentSelector);

    if (!menuItems.length) return;

    const closeMenu = (item) => {
      const btn = item.querySelector(buttonSelector);
      const submenu = item.querySelector(submenuSelector);

      if (btn && submenu) {
        btn.setAttribute("aria-expanded", "false");
        submenu.setAttribute("hidden", "");
      }
    };

    const openMenu = (item) => {
      const btn = item.querySelector(buttonSelector);
      const submenu = item.querySelector(submenuSelector);

      if (btn && submenu) {
        btn.setAttribute("aria-expanded", "true");
        submenu.removeAttribute("hidden");
      }
    };

    menuItems.forEach((item) => {
      const btn = item.querySelector(buttonSelector);

      if (!btn) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();

        const isOpen = btn.getAttribute("aria-expanded") === "true";

        // Закрываем остальные меню этой группы
        menuItems.forEach((otherItem) => {
          if (otherItem !== item) {
            closeMenu(otherItem);
          }
        });

        if (isOpen) {
          closeMenu(item);
        } else {
          openMenu(item);
        }
      });
    });

    // Клик вне меню
    document.addEventListener("click", (e) => {
      menuItems.forEach((item) => {
        if (!item.contains(e.target)) {
          closeMenu(item);
        }
      });
    });

    // ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        menuItems.forEach(closeMenu);
      }
    });
  }

  // ==========================
  // Выпадающие меню
  // ==========================

  // Десктопное меню
  initDropdown(".header__menu-link.link-has-child", ".header__menu-dropdown", ".header__submenu");

  // Языки
  initDropdown(".header__lang-panel", ".header__lang-toggle", ".header__lang-list");

  const langLink = document.querySelector(".header__lang-list a");

  if (!langLink) return;

  const currentPath = window.location.pathname;
  const targetLang = langLink.getAttribute("hreflang");

  let targetPath;

  if (targetLang === "uk") {
    // RU → UA
    targetPath = currentPath.replace(/^\/ru(?=\/|$)/, "");

    if (targetPath === "" || targetPath === "/index.html") {
      targetPath = "/";
    }
  } else {
    // UA → RU
    targetPath = currentPath === "/" || currentPath === "/index.html" ? "/ru/" : "/ru" + currentPath;
  }

  langLink.href = targetPath + window.location.search + window.location.hash;

  // Мобильное меню
  initDropdown(".mobile-menu__nav-link.link-has-child", ".mobile-menu__nav-dropdown", ".mobile-menu__submenu-links");

  // ==========================
  // Бургер
  // ==========================

  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (burger && mobileMenu) {
    const mobileMenuLinks = mobileMenu.querySelectorAll('a[href*="#"]');
    const mobileDropdowns = mobileMenu.querySelectorAll(".mobile-menu__nav-link.link-has-child");

    function closeMobileMenu() {
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");

      mobileMenu.hidden = true;
      document.body.classList.remove("menu-open");

      // Закрываем все подменю
      mobileDropdowns.forEach((item) => {
        const btn = item.querySelector(".mobile-menu__nav-dropdown");
        const submenu = item.querySelector(".mobile-menu__submenu-links");

        if (btn && submenu) {
          btn.setAttribute("aria-expanded", "false");
          submenu.setAttribute("hidden", "");
        }
      });
    }

    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMobileMenu();
      } else {
        burger.classList.add("active");
        burger.setAttribute("aria-expanded", "true");

        mobileMenu.hidden = false;
        document.body.classList.add("menu-open");
      }
    });

    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // Запуск
  initAccordionFAQ();

  //скролл кнопка
  const scrollTopBtn = document.getElementById("scrollTop");

  if (document.getElementById("scrollTop")) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add("_active");
      } else {
        scrollTopBtn.classList.remove("_active");
      }
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  //кнопка позвонить
  const callWidget = document.getElementById("callWidget");
  const callBtn = document.getElementById("callBtn");
  const copyBtn = document.getElementById("copyPhone");
  const phoneText = "+380991234567";

  // Проверка на мобильное устройство (по ширине экрана и поддержке touch)
  const isMobile = () => window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  callBtn.addEventListener("click", (e) => {
    // Если мобильное устройство — не мешаем стандартному переходу по href="tel:..."
    if (isMobile()) {
      return;
    }

    // Если десктоп — отменяем звонок и показываем/скрываем плашку с номером
    e.preventDefault();
    callWidget.classList.toggle("is-open");
  });

  // Закрытие плашки при клике вне виджета
  document.addEventListener("click", (e) => {
    if (!callWidget.contains(e.target)) {
      callWidget.classList.remove("is-open");
    }
  });

  // Копирование номера в буфер обмена (бонус для десктопа)
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(phoneText).then(() => {
      const originalHTML = copyBtn.innerHTML;
      copyBtn.innerHTML = "✓";
      copyBtn.style.color = "#28a745";
      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
        copyBtn.style.color = "";
      }, 1500);
    });
  });

  //дата в футере
  document.getElementById("footerYear").textContent = new Date().getFullYear();
});
