const crew = [
  {
    role: "Commander",
    name: "Douglas Hurley",
    description:
      "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot, and NASA astronaut. He commanded the first crewed flight of the SpaceX Crew Dragon to the International Space Station.",
    image: "/assets/crew/image-douglas-hurley.png",
    alt: "Douglas Hurley",
  },
  {
    role: "Mission Specialist",
    name: "Mark Shuttleworth",
    description:
      "Mark Shuttleworth is the founder of Canonical and the second self-funded space tourist. He became the first South African to travel to space.",
    image: "/assets/crew/image-mark-shuttleworth.png",
    alt: "Mark Shuttleworth",
  },
  {
    role: "Pilot",
    name: "Victor Glover",
    description:
      "Pilot on the first operational flight of the SpaceX Crew Dragon to the ISS. Victor Glover is a NASA astronaut and U.S. Navy pilot with extensive spaceflight experience.",
    image: "/assets/crew/image-victor-glover.png",
    alt: "Victor Glover",
  },
  {
    role: "Flight Engineer",
    name: "Anousheh Ansari",
    description:
      "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. She was the fourth self-funded space tourist and the first self-funded woman to fly to the ISS.",
    image: "/assets/crew/image-anousheh-ansari.png",
    alt: "Anousheh Ansari",
  },
];

const crewMenu = document.getElementById("crew-menu");
const crewRole = document.getElementById("crew-role");
const crewName = document.getElementById("crew-name");
const crewDescription = document.getElementById("crew-description");
const crewImage = document.getElementById("crew-image");

let activeCrewIndex = 0;

function updateCrewDisplay(index) {
  const member = crew[index];
  if (!member) return;
  if (crewRole) crewRole.textContent = member.role;
  if (crewName) crewName.textContent = member.name;
  if (crewDescription) crewDescription.textContent = member.description;
  if (crewImage) {
    crewImage.src = member.image;
    crewImage.alt = member.alt;

    const largerPortraits = [0, 3];
    const isLarge = largerPortraits.includes(index);
    crewImage.classList.toggle("scale-110", isLarge);
    crewImage.classList.toggle("max-h-[500px]", isLarge);
    crewImage.classList.toggle("max-h-[420px]", !isLarge);
  }

  const buttons = crewMenu ? crewMenu.querySelectorAll("button.crew-dot") : [];
  buttons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === index;
    button.classList.toggle("bg-white", isActive);
    button.classList.toggle("bg-white/40", !isActive);
    button.classList.toggle("scale-125", isActive);
    button.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function setupCrewMenu() {
  if (!crewMenu) return;

  const buttons = crewMenu.querySelectorAll("button.crew-dot");
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      activeCrewIndex = index;
      updateCrewDisplay(index);
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    setupCrewMenu();
    updateCrewDisplay(activeCrewIndex);
  });
} else {
  setupCrewMenu();
  updateCrewDisplay(activeCrewIndex);
}
