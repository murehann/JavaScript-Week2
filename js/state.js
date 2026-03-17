// state.js
let transactions = [];

export function getTransactions() {
  return transactions;
}

export function setTransactions(newTransactions) {
  transactions = newTransactions;
}

export function addTransaction(transaction) {
  transactions.push(transaction);
}

export function deleteTransactionById(id) {
  transactions = transactions.filter(t => t.id !== id);
}