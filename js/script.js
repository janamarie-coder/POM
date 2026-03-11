// ============================================================
// PART 1: FALLING PETALS
// ============================================================

// This function creates ONE petal and drops it down the screen
function createPetal() {

  // Step 1: Create a new empty HTML element (a <div>)
  const petal = document.createElement("div");

  // Step 2: Add the CSS class "petal" to it so we can style it later
  petal.classList.add("petal");

  // Step 3: Make a list of symbols we want to use as petals
  const symbols = ["🌸", "🌺", "🌷", "💗", "🩷", "✿"];

  // Step 4: Pick a random symbol from the list
  // Math.random() gives a number between 0 and 1 (example: 0.63)
  // Multiply by 6 (the length of our list) gives 0 to 5.99
  // Math.floor() rounds it DOWN to a whole number → 0, 1, 2, 3, 4, or 5
  // We use that number to pick an item from the list
  const randomIndex = Math.floor(Math.random() * symbols.length);
  petal.textContent = symbols[randomIndex];

  // Step 5: Give the petal a random horizontal starting position
  // Math.random() * 100 gives a number between 0 and 100
  // We add "vw" so it becomes a % of the screen width (0vw to 100vw)
  petal.style.left = Math.random() * 100 + "vw";

  // Step 6: Give the petal a random font size between 10px and 28px
  const size = Math.random() * 18 + 10;
  petal.style.fontSize = size + "px";

  // Step 7: Give the petal a random fall speed between 3 and 7 seconds
  const duration = Math.random() * 4 + 3;
  petal.style.animationDuration = duration + "s";

  // Step 8: Give the petal a random sideways drift while falling
  // Math.random() - 0.5 gives a number between -0.5 and 0.5 (left or right)
  // Multiply by 120 gives between -60px and +60px
  const drift = (Math.random() - 0.5) * 120;
  // We save this as a CSS custom property so the animation can use it
  petal.style.setProperty("--drift", drift + "px");

  // Step 9: Give the petal a random delay so they don't all start at the same time
  petal.style.animationDelay = Math.random() * 3 + "s";

  // Step 10: Add the petal to the page so it actually shows up
  document.body.appendChild(petal);

  // Step 11: When the animation is done, remove the petal from the page
  // This keeps the page clean and avoids hundreds of hidden elements piling up
  petal.addEventListener("animationend", function () {
    petal.remove();
  });
}

// Step 12: Call createPetal() every 600 milliseconds (0.6 seconds)
// This creates a constant stream of falling petals
setInterval(createPetal, 600);


// Step 13: Create a <style> element and write our petal CSS inside it
// We do this in JS because the petal elements are also created in JS
const petalStyle = document.createElement("style");

petalStyle.textContent = `

  /* The petal starts above the top of the screen (top: -40px)       */
  /* position: fixed means it stays relative to the browser window   */
  /* pointer-events: none means you cannot accidentally click petals  */
  .petal {
    position: fixed;
    top: -40px;
    pointer-events: none;
    z-index: 9999;
    animation: fallDown linear forwards;
    user-select: none;
  }

  /* This is the falling animation                                          */
  /* It moves the petal from the top of the screen all the way to the bottom */
  /* It also drifts sideways using --drift, and spins 360 degrees           */
  @keyframes fallDown {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg);
      opacity: 1;
    }
    80% {
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) translateX(var(--drift)) rotate(360deg);
      opacity: 0;
    }
  }
`;

// Step 14: Add the style element to the <head> so the CSS is active on the page
document.head.appendChild(petalStyle);


// ============================================================
// PART 2: LIVE CLOCKS (New York + Hamburg)
// ============================================================

// Step 1: Find the <header> element that already exists on the page
const header = document.querySelector("header");

// Step 2: Create a new <div> that will hold both clocks
const clockWidget = document.createElement("div");

// Step 3: Give it an id so we can find and style it
clockWidget.id = "clock-widget";

// Step 4: Write the HTML structure inside the clock widget
// This creates two clock boxes side by side — one for NY, one for Hamburg
clockWidget.innerHTML = `
  <div class="clock-container">
    <div class="clock-box">
      <div class="clock-city">🗽 New York</div>
      <div class="clock-time" id="clock-ny">--:--:--</div>
    </div>
    <div class="clock-divider">✿</div>
    <div class="clock-box">
      <div class="clock-city">🇩🇪 Hamburg</div>
      <div class="clock-time" id="clock-hh">--:--:--</div>
    </div>
  </div>
`;

// Step 5: Add the clock widget inside the <header> on the page
header.appendChild(clockWidget);


// Step 6: Create and add the CSS styles for the clock
const clockStyle = document.createElement("style");

clockStyle.textContent = `

  /* The whole clock widget fades in after 1.4 seconds */
  #clock-widget {
    margin-top: 0.5rem;
    animation: clockFadeIn 1s ease forwards;
    opacity: 0;
    animation-delay: 1.4s;
  }

  /* The inner box that holds both clocks next to each other */
  .clock-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding: 0.6rem 1.2rem;
    background: rgba(255, 255, 255, 0.45);
    border-radius: 50px;
    width: fit-content;
    margin: 0 auto;
    backdrop-filter: blur(6px);
    border: 1px solid rgba(239, 187, 204, 0.5);
  }

  /* Each single clock box (city label + time underneath) */
  .clock-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  /* The city name label above the time */
  .clock-city {
    font-family: Montserrat, sans-serif;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 2px;
    color: #c47a95;
    text-transform: uppercase;
  }

  /* The actual live time number */
  .clock-time {
    font-family: 'Imperial Script', cursive;
    font-size: 1.6rem;
    color: #efbbcc;
    letter-spacing: 1px;
  }

  /* The little flower symbol sitting between the two clocks */
  .clock-divider {
    font-size: 1.2rem;
    color: #efbbcc;
    opacity: 0.6;
  }

  /* Simple fade-in + slide-up animation for when the widget appears */
  @keyframes clockFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

document.head.appendChild(clockStyle);


// Step 7: This function reads the current time and updates both clocks on the page
function updateClocks() {

  // Get the exact current date and time right now
  const now = new Date();

  // Format the time for New York (America/New_York handles EST and EDT automatically)
  // toLocaleTimeString() turns the time into a readable string like "14:30:05"
  // "de-DE" means 24-hour clock format (no AM/PM)
  const nyTime = now.toLocaleTimeString("de-DE", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Same thing but for Hamburg (Europe/Berlin handles CET and CEST automatically)
  const hhTime = now.toLocaleTimeString("de-DE", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Find the NY clock element by its id and replace its text with the new time
  document.getElementById("clock-ny").textContent = nyTime;

  // Find the Hamburg clock element by its id and replace its text with the new time
  document.getElementById("clock-hh").textContent = hhTime;
}

// Step 8: Run the function once RIGHT AWAY so the clocks show immediately
// Without this line the clocks would show "--:--:--" for the first whole second
updateClocks();

// Step 9: Run the function again every 1000 milliseconds (= every 1 second)
// This keeps both clocks ticking in real time
setInterval(updateClocks, 1000);