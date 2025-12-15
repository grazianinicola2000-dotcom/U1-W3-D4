const tableSection = document.querySelector("#tableSection");

const generateCell = () => {
  for (let i = 0; i < 90; i++) {
    const cell = document.createElement("div");
    const cellNumber = document.createElement("h3");
    cellNumber.textContent = i + 1;
    cell.classList.add("cell");
    cell.appendChild(cellNumber);
    tableSection.appendChild(cell);
  }
};

generateCell();

const cells = document.getElementsByClassName("cell");
const numbers = [];

const randomNumberSelector = () => {
  const number = Math.ceil(Math.random() * 90);
  if (numbers.includes(number)) {
    randomNumberSelector();
  } else numbers.push(number);
  console.log(numbers);
  return number;
};

const randomCellChooser = () => {
  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    const cellNumber = parseInt(cell.querySelector("h3").textContent);
    if (numbers.includes(cellNumber)) {
      cell.classList.add("pickedNumber");
    }
  }
};

const randomBtn = document.querySelector("#randomBtn");
randomBtn.addEventListener("click", randomNumberSelector);
randomBtn.addEventListener("click", randomCellChooser);

const numberOfTables = parseInt(window.prompt("Quante tabelline vuoi selezionare?"));

const addTables = (numberOfTables) => {
  for (let i = 0; i < numberOfTables; i++) {
    const tablesSection = document.createElement("section");
    tablesSection.appendChild("#tableSection");
    for (let i = 0; i < 24; i++) {
      const cell = document.createElement("div");
      const cellNumber = document.createElement("h3");
      cellNumber.textContent = i + 1;
      cell.classList.add("cell");
      cell.appendChild(cellNumber);
      tablesSection.appendChild(cell);
    }
  }
};

addTables();
