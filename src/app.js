import data from "./data.json";

const page = document.body.dataset.page;
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const navigationToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".primary-nav");

if (navigationToggle && navigation) {
  const setNavigationOpen = (open) => {
    navigationToggle.setAttribute("aria-expanded", String(open));
    navigationToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
    navigationToggle.querySelector("img").src = assetUrl(
      open ? "assets/shared/icon-close.svg" : "assets/shared/icon-hamburger.svg",
    );
    navigation.classList.toggle("is-open", open);
  };

  navigationToggle.addEventListener("click", () => {
    setNavigationOpen(navigationToggle.getAttribute("aria-expanded") !== "true");
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavigationOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigationToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      navigationToggle.focus();
    }
  });
}

function createTabs({ menu, panel, items, label, nameFor, ariaName, onSelect }) {
  if (!menu || !panel || !items?.length) return;

  let activeIndex = 0;
  const buttons = items.map((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `${label}-tab-${index}`;
    button.className = `${label}-tab`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-selected", String(index === activeIndex));
    button.tabIndex = index === activeIndex ? 0 : -1;
    button.textContent = nameFor(item, index);
    if (ariaName) button.setAttribute("aria-label", ariaName(item, index));
    button.addEventListener("click", () => select(index, true));
    menu.append(button);
    return button;
  });

  function select(index, moveFocus = false) {
    if (index < 0 || index >= items.length) return;
    activeIndex = index;
    buttons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === activeIndex;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", buttons[index].id);
    onSelect(items[index], index);
    if (moveFocus) buttons[index].focus();
  }

  menu.addEventListener("keydown", (event) => {
    let nextIndex = activeIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (activeIndex + 1) % items.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    select(nextIndex, true);
  });

  select(activeIndex);
}

if (page === "destination") {
  const image = document.getElementById("destination-image");
  const name = document.getElementById("destination-name");
  const description = document.getElementById("destination-description");
  const distance = document.getElementById("destination-distance");
  const travel = document.getElementById("destination-travel");

  createTabs({
    menu: document.getElementById("destination-menu"),
    panel: document.getElementById("destination-panel"),
    items: data.destinations,
    label: "destination",
    nameFor: (destination) => destination.name,
    onSelect: (destination) => {
      image.src = assetUrl(destination.image);
      image.alt = destination.name === "Moon" ? "The Moon" : destination.name;
      name.textContent = destination.name;
      description.textContent = destination.description;
      distance.textContent = destination.distance;
      travel.textContent = destination.travel;
    },
  });
}

if (page === "crew") {
  const image = document.getElementById("crew-image");
  const role = document.getElementById("crew-role");
  const name = document.getElementById("crew-name");
  const description = document.getElementById("crew-description");

  createTabs({
    menu: document.getElementById("crew-menu"),
    panel: document.getElementById("crew-panel"),
    items: data.crew,
    label: "crew",
    nameFor: () => "",
    ariaName: (member) => member.name,
    onSelect: (member) => {
      image.src = assetUrl(member.image);
      image.alt = member.alt;
      role.textContent = member.role;
      name.textContent = member.name;
      description.textContent = member.description;
    },
  });
}

if (page === "technology") {
  const image = document.getElementById("technology-image");
  const mobileImage = document.getElementById("technology-image-mobile");
  const name = document.getElementById("technology-name");
  const description = document.getElementById("technology-description");

  createTabs({
    menu: document.getElementById("technology-menu"),
    panel: document.getElementById("technology-panel"),
    items: data.technology,
    label: "technology",
    nameFor: (_technology, index) => String(index + 1),
    onSelect: (technology) => {
      image.src = assetUrl(technology.image);
      image.alt = technology.alt;
      mobileImage.srcset = assetUrl(technology.mobileImage);
      name.textContent = technology.title;
      description.textContent = technology.description;
    },
  });
}
