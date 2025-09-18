let count = 0;
const countEl = document.getElementById('count-el');
const saveEl = document.getElementById("save-el");

function increment() {
  count += 1;
  countEl.textContent = count;
}

function save(){
  // This will store the value before reset
  let countStr = count + " - ";
  saveEl.textContent += countStr;
  
  // After saving, reset count to zero
  count = 0;
  countEl.textContent = count;
}
