const technologies = [
  {
    title: "Launch vehicle",
    description:
      "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth’s surface into space. The vehicle is often the most expensive part of a launch system and must withstand extreme forces during liftoff.",
    image: "/assets/technology/image-launch-vehicle-portrait.jpg",
    alt: "Launch vehicle",
  },
  {
    title: "Spaceport",
    description:
      "A spaceport is a site for launching space vehicles. Modern spaceports support the infrastructure for launch operations, spacecraft preparation, and mission control needed for crewed and uncrewed missions.",
    image: "/assets/technology/image-spaceport-portrait.jpg",
    alt: "Spaceport",
  },
  {
    title: "Space capsule",
    description:
      "A space capsule is a crewed spacecraft that carries astronauts from Earth to orbit and back again. It is designed to survive atmospheric reentry and protect its passengers during descent.",
    image: "/assets/technology/image-space-capsule-portrait.jpg",
    alt: "Space capsule",
  },
];

const technologyMenu = document.getElementById("technology-menu");
const technologyName = document.getElementById("technology-name");
const technologyDescription = document.getElementById("technology-description");
const technologyImage = document.getElementById("technology-image");

let activeTechnologyIndex = 0;

function updateTechnologyDisplay(index) {
  const technology = technologies[index];
  if (!technology) return;

  if (technologyName) {
    technologyName.textContent = technology.title;
  }

  if (technologyDescription) {
    technologyDescription.textContent = technology.description;
  }

  if (technologyImage) {
    technologyImage.src = technology.image;
    technologyImage.alt = technology.alt;
  }

  if (!technologyMenu) return;

  const buttons = technologyMenu.querySelectorAll("button");

  buttons.forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle("bg-white", active);
    button.classList.toggle("bg-white/30", !active);
    button.setAttribute("aria-current", active ? "true" : "false");
  });
}

function createTechnologyMenu() {
  if (!technologyMenu) return;

  technologyMenu.innerHTML = "";
  technologies.forEach((technology, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      " w-12 h-12 rounded-full border border-white/20 text-white text-lg font-bold transition duration-200 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer";
    button.textContent = index + 1;
    button.setAttribute("aria-label", technology.title);
    button.setAttribute(
      "aria-current",
      index === activeTechnologyIndex ? "true" : "false",
    );
    button.addEventListener("click", () => {
      activeTechnologyIndex = index;
      updateTechnologyDisplay(index);
    });

    technologyMenu.appendChild(button);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    createTechnologyMenu();
    updateTechnologyDisplay(activeTechnologyIndex);
  });
} else {
  createTechnologyMenu();
  updateTechnologyDisplay(activeTechnologyIndex);
}
