// ui.js
export function toggleForm() {
  const formEl = document.querySelector("form");
  formEl.classList.toggle("is-open");
  const formOpen = formEl.classList.contains('is-open');

  const formToggleButton = document.getElementById("formToggleButton");
  formToggleButton.innerText = formOpen ? "Cancel" : "Add";
}

export function renderTransactions(transactions, className, onDelete) {
  const transactionsEl = document.querySelector("." + className);
  transactionsEl.innerHTML = '';

  transactions.forEach(transaction => {
    const li = document.createElement('li');
    li.id = transaction.id;
    li.className = `budget-entry ${transaction.transactionType}`;

    // Summary line
    const summaryP = document.createElement('p');
    summaryP.className = 'entry-summary';
    summaryP.innerHTML = `
      <span>${transaction.title}</span>
      <span>$ ${transaction.amount}</span>
    `;

    // Details
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'entry-details';
    const descP = document.createElement('p');
    descP.textContent = transaction.description;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'delete';
    deleteBtn.addEventListener('click', () => onDelete(transaction.id));

    detailsDiv.appendChild(descP);
    detailsDiv.appendChild(deleteBtn);

    li.appendChild(summaryP);
    li.appendChild(detailsDiv);

    transactionsEl.appendChild(li);
  });
}

export function renderBalances(transactions) {
  const totalBalanceEl = document.getElementById("total-balance");
  const expenseBalanceEl = document.getElementById("expense-balance");
  const incomeBalanceEl = document.getElementById("income-balance");

  let totalBalance = 0;
  let incomeBalance = 0;
  let expenseBalance = 0;

  transactions.forEach(transaction => {
    const amount = Number(transaction.amount);
    if (transaction.transactionType === "income") {
      totalBalance += amount;
      incomeBalance += amount;
    } else {
      totalBalance -= amount;
      expenseBalance += amount;
    }
  });

  totalBalanceEl.style.color = totalBalance < 0 ? "red" : "green";
  totalBalanceEl.style.fontWeight = "bold";
  totalBalanceEl.innerText = `$ ${totalBalance}`;
  incomeBalanceEl.innerText = `$ ${incomeBalance}`;
  expenseBalanceEl.innerText = `$ ${expenseBalance}`;
}

export function renderErrors(errors, elementId) {
  const formErrorEl = document.getElementById(elementId);
  formErrorEl.innerText = errors.length > 0 ? errors.join('\n') : "";
}