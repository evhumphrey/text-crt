document.addEventListener("DOMContentLoaded", () => {
  const [foreground, background] = document.querySelectorAll(".content");
  console.log(background.textContent);
  const input = document.querySelector("input");

  window.addEventListener("keydown", ({ key }) => {
    console.log(key);
    if (isBackspace(key)) {
      backspace(foreground, background);
      return;
    }

    let character;

    // Ignore non letter keys (except space)
    if (key.length !== 1) return;

    if (key === " ") {
      character = " ";
    } else {
      character = key;
    }

    foreground.textContent += character;
    background.textContent += character;
  });
  // requestAnimationFrame(rotate(contentNode));
});

function backspace(...elements) {
  elements.forEach((element) => {
    if (element.innerText) {
      element.innerText = element.innerText.slice(0, -1);
    }
  });
}

function isBackspace(key) {
  return key === "Delete" || key === "Backspace";
}

const SPEED = 1;
const RADIUS = 1.2;

function rotate(element) {
  let start, previousTimeStamp;
  return function step(timestamp) {
    if (start === undefined) {
      start = timestamp;
    }
    const elapsed = timestamp - start;

    if (previousTimeStamp !== timestamp) {
      const angle = (SPEED * elapsed) % 360;
      const [x, y] = mapValueToCircle(angle);
      element.style.transform = `translate(${x}px, ${y}px)`;
    }

    previousTimeStamp = timestamp;
    window.requestAnimationFrame(step);
  };
}

// 0 - 359
// sine = x
// cosine = y
function mapValueToCircle(degrees) {
  const radians = degreesToRadians(degrees);
  const [x, y] = [getCircleX(radians), getCircleY(radians)];
  if (Math.round(degrees) % 90 === 0) {
    console.log("DEGREE", degrees, x, y);
  }
  return [x, y];
}

function getCircleY(radians, radius = RADIUS) {
  return Math.sin(radians) * radius;
}

function getCircleX(radians, radius = RADIUS) {
  return Math.cos(radians) * radius;
}

function radiansToDegrees(radians) {
  return radians * (180.0 / Math.PI);
}

function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180.0);
}
