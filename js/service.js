// service.js
const STORAGE_KEY = 'transactions';

export function loadTransactionsFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveTransactionsToStorage(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

export async function fetchRandomQuote() {
  const response = await fetch("https://dummyjson.com/quotes/random");
  if (!response.ok) throw new Error('Failed to fetch quote');
  return await response.json();
}