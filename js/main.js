// main.js
import * as state from './state.js';
import * as service from './service.js';
import * as ui from './ui.js';
import * as util from './util.js';

// 1. Load initial state from localStorage
const storedTransactions = service.loadTransactionsFromStorage();
state.setTransactions(storedTransactions);

// 2. Render initial UI
ui.renderTransactions(state.getTransactions(), 'transactions', handleDelete);
ui.renderBalances(state.getTransactions());

// 3. Fetch and display a random quote
async function loadQuote() {
  const quoteTextEl = document.getElementById("quote-text");
  const quoteAuthorEl = document.getElementById('quote-author');

  quoteTextEl.innerText = "Loading...";
  quoteTextEl.className = "loading";
  quoteAuthorEl.innerText = "Loading...";
  quoteAuthorEl.className = "loading";

  try {
    const data = await service.fetchRandomQuote();
    quoteTextEl.innerText = data.quote;
    quoteTextEl.className = "";
    quoteAuthorEl.innerText = data.author;
    quoteAuthorEl.className = "";
  } catch {
    quoteTextEl.innerText = "Failed to load quote.";
    quoteTextEl.className = "error";
    quoteAuthorEl.innerText = "";
  }
}
loadQuote();

// 4. Form submission handler
const formEl = document.querySelector("form");
formEl.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);

  const errors = util.validateForm(data);
  ui.renderErrors(errors, "formErrorsList");
  if (errors.length > 0) return;

  data.id = crypto.randomUUID();
  state.addTransaction(data);
  service.saveTransactionsToStorage(state.getTransactions());

  ui.renderTransactions(state.getTransactions(), 'transactions', handleDelete);
  ui.renderBalances(state.getTransactions());

  formEl.reset();
  ui.toggleForm();
});

// 5. Delete transaction handler
function handleDelete(id) {
  state.deleteTransactionById(id);
  service.saveTransactionsToStorage(state.getTransactions());
  ui.renderTransactions(state.getTransactions(), 'transactions', handleDelete);
  ui.renderBalances(state.getTransactions());
}

// 6. Search with debounce
const searchEl = document.querySelector("#search");
const debouncedSearch = util.createDebouncedFunction((e) => {
  const term = e.target.value.toLowerCase();
  const filtered = state.getTransactions().filter(t =>
    t.title.toLowerCase().includes(term)
  );
  ui.renderTransactions(filtered, 'transactions', handleDelete);
}, 300);
searchEl.addEventListener('input', debouncedSearch);

// 7. Toggle form button
const toggleBtn = document.getElementById("formToggleButton");
if (toggleBtn) {
  toggleBtn.addEventListener('click', ui.toggleForm);
}