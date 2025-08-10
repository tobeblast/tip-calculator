const billEl = document.getElementById("bill");
const tipEl = document.getElementById("tip");
const calculateButtonEl = document.getElementById("calculate");
const totalEl = document.getElementById("total");

function calculateTotal() {
  const billValue = billEl.value;
  const tipValue = tipEl.value;
  const totalBillValue = billValue * (1 + tipValue / 100);
  totalEl.innerText = totalBillValue.toFixed(2);
}

calculateButtonEl.addEventListener("click", calculateTotal);
