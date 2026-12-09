(() => {
  if (window.hopeNavigationInitialized) return;
  window.hopeNavigationInitialized = true;

  const closeMenu = (button, navigation) => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const dropdownButton = target?.closest(".hope-nav-dropdown-toggle");
    if (dropdownButton) {
      const dropdown = dropdownButton.closest(".hope-nav-dropdown");
      const isOpen = dropdownButton.getAttribute("aria-expanded") === "true";
      dropdownButton.setAttribute("aria-expanded", String(!isOpen));
      dropdown?.classList.toggle("is-open", !isOpen);
      return;
    }

    const button = target?.closest(".hope-menu-button");
    if (button) {
      const navigation = document.getElementById(
        button.getAttribute("aria-controls"),
      );
      if (!navigation) return;
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      button.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation",
      );
      navigation.classList.toggle("is-open", !isOpen);
      return;
    }

    if (target?.closest(".hope-primary-nav a")) {
      document
        .querySelectorAll(".hope-nav-dropdown.is-open")
        .forEach((dropdown) => {
          dropdown.classList.remove("is-open");
          dropdown
            .querySelector(".hope-nav-dropdown-toggle")
            ?.setAttribute("aria-expanded", "false");
        });
      const menuButton = document.querySelector(".hope-menu-button");
      const navigation = document.getElementById(
        menuButton?.getAttribute("aria-controls"),
      );
      if (menuButton && navigation) closeMenu(menuButton, navigation);
    }

    document
      .querySelectorAll(".hope-nav-dropdown.is-open")
      .forEach((dropdown) => {
        if (!dropdown.contains(target)) {
          dropdown.classList.remove("is-open");
          dropdown
            .querySelector(".hope-nav-dropdown-toggle")
            ?.setAttribute("aria-expanded", "false");
        }
      });
  });

  document.addEventListener("focusout", (event) => {
    const dropdown =
      event.target instanceof Element
        ? event.target.closest(".hope-nav-dropdown")
        : null;
    if (!dropdown || dropdown.contains(event.relatedTarget)) return;
    dropdown.classList.remove("is-open");
    dropdown
      .querySelector(".hope-nav-dropdown-toggle")
      ?.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openDropdown = document.querySelector(".hope-nav-dropdown.is-open");
    if (openDropdown) {
      openDropdown.classList.remove("is-open");
      const toggle = openDropdown.querySelector(".hope-nav-dropdown-toggle");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.focus();
      return;
    }
    const button = document.querySelector(
      ".hope-menu-button[aria-expanded='true']",
    );
    const navigation = document.getElementById(
      button?.getAttribute("aria-controls"),
    );
    if (button && navigation) {
      closeMenu(button, navigation);
      button.focus();
    }
  });
})();
