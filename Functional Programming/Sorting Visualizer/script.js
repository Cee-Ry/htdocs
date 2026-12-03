const startingArray = document.getElementById("starting-array");
const arrayContainer = document.getElementById("array-container");
const generateBtn = document.getElementById("generate-btn");
const sortBtn = document.getElementById("sort-btn");

const generateElement = () => Math.floor(Math.random() * 100) + 1;

const generateArray = () => Array.from({ length: 5 }, () => generateElement());

const generateContainer = () => document.createElement("div");

const fillArrContainer = (element, array) => {
  element.innerHTML = "";

  array.forEach((num) => {
    const span = document.createElement("span");
    span.textContent = num;
    element.appendChild(span);
  });
};

const isOrdered = (a, b) => a <= b;

const swapElements = (array, index) => {
  if (!isOrdered(array[index], array[index + 1])) {
    [array[index], array[index + 1]] = [array[index + 1], array[index]];
  }
};

const highlightCurrentEls = (element, index) => {
  const children = element.children;

  [children[index], children[index + 1]].forEach((child) => {
    if (child) child.style.border = "2px dashed red";
  });
};

generateBtn.addEventListener("click", () => {
  // Remove every step div except the starting array
  Array.from(arrayContainer.children).forEach((child) => {
    if (child !== startingArray) child.remove();
  });

  fillArrContainer(startingArray, generateArray());
});

sortBtn.addEventListener("click", () => {
  // Remove any steps from a previous sort
  Array.from(arrayContainer.children).forEach((child) => {
    if (child !== startingArray) child.remove();
  });

  const array = Array.from(startingArray.children).map((span) =>
    parseInt(span.textContent)
  );

  if (array.length < 2) return;

  highlightCurrentEls(startingArray, 0);

  let swapped;

  do {
    swapped = false;

    for (let i = 0; i < array.length - 1; i++) {
      const before = array[i];
      swapElements(array, i);
      if (array[i] !== before) swapped = true;

      const step = generateContainer();
      fillArrContainer(step, array);

      if (i < array.length - 2) {
        highlightCurrentEls(step, i + 1);
      } else if (swapped) {
        highlightCurrentEls(step, 0); // another pass will follow
      }

      arrayContainer.appendChild(step);
    }
  } while (swapped);
});
