

import data from "./data.json";

// Get all destinations and set the starting destination to index 0 (Moon)
const destinations = data.destinations || [];
let activeDestinationIndex = 0;


// Get HTML elements we need to update

const destinationMenu = document.getElementById("destination-menu");
const destinationName = document.getElementById("destination-name");
const destinationDescription = document.getElementById(
  "destination-description",
);
const destinationDistance = document.getElementById("destination-distance");
const destinationTravelTime = document.getElementById("destination-travel");
const destinationImage = document.getElementById("destination-image");



// Display a destination's information
function displayDestination(destinationIndex) {
  // Get the destination object at this index
  const destination = destinations[destinationIndex];
  if (!destination) return; // Exit if destination doesn't exist

  // Update all the text content
  if (destinationName) 
   destinationName.textContent = destination.name;
  if(destinationDescription)
    destinationDescription.textContent = destination.description;
  if(destinationDistance)
   destinationDistance.textContent = destination.distance;
  if(destinationTravelTime)
   destinationTravelTime.textContent = destination.travel;
  
  if(destinationImage)
    destinationImage.src = destination.image;
    destinationImage.alt = destination.name;
  

  updateMenuButtons(destinationIndex);
}


// Highlight the active menu buttons
function updateMenuButtons(activeIndex) {
  const buttons = destinationMenu.querySelectorAll("button");

  buttons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === activeIndex;
    
    button.classList.toggle("text-white", isActive);
    button.classList.toggle("border-white", isActive)


    button.classList.toggle("text-slate-400", !isActive);
    button.classList.toggle("border-transparent", !isActive)

    // Add/remove styling classes
    button.setAttribute("aria-current", isActive? "page" : "false")
    
  });
}

// Create menu buttons for each destination
function createMenu() {
  if (!destinationMenu) return;

  destinationMenu.innerHTML = ""; // Clear any existing buttons

  // Create a button for each destination
  destinations.forEach((destination, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = destination.name;
     const baseClasses = "uppercase tracking-[2.7px] text-sm font-medium pb-3 transition-all duration-200 cursor-pointer border-b-2";
    if(index === activeDestinationIndex){
     button.className = `${baseClasses} text-white border-white` 
    }else {
      button.className = `${baseClasses} text-gray-300 border-transparent hover:border-white/50`
      button.setAttribute("arial-current", "false");
      
    } 
  
    // When clicked, update the active destination and display it
    button.addEventListener("click", () => {
      activeDestinationIndex = index;
      displayDestination(index);
    });

    destinationMenu.appendChild(button);
  });
}

// Initialize the page
createMenu(); // Create all the menu buttons
displayDestination(activeDestinationIndex); // Show the first destination (Moon)
