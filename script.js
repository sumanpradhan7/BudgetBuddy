const balance = document.getElementById("balance");
const totalCredit = document.getElementById("total-credit");
const totalDebit = document.getElementById("total-debit");
const list = document.getElementById("list");
const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const creditBtn = document.getElementById("creditBtn");
const debitBtn = document.getElementById("debitBtn");

let transactions = [];

function updateUI() {
  let credit = 0, debit = 0;

  list.innerHTML = "";
  transactions.forEach(trx => {
    const li = document.createElement("li");
    li.classList.add(trx.type);
    li.innerHTML = `
      <span>${trx.desc}</span>
      <span>${trx.type === "credit" ? "+" : "-"}₹${trx.amount}</span>
    `;
    list.appendChild(li);

    if (trx.type === "credit") credit += trx.amount;
    else debit += trx.amount;
  });

  totalCredit.textContent = "₹" + credit;
  totalDebit.textContent = "₹" + debit;
  balance.textContent = "₹" + (credit - debit);
}

function addTransaction(type) {
  if (desc.value.trim() === "" || amount.value.trim() === "") {
    alert("Please enter description and amount!");
    return;
  }
  transactions.push({
    desc: desc.value,
    amount: +amount.value,
    type: type
  });
  desc.value = "";
  amount.value = "";
  updateUI();
}

creditBtn.addEventListener("click", () => addTransaction("credit"));
debitBtn.addEventListener("click", () => addTransaction("debit"));

updateUI();
