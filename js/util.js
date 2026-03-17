// util.js
export function validateForm(data) {
  const errors = [];

  if (data.title.length < 3) {
    errors.push("Title: must be at least 3 characters");
  } else if (data.title.length > 50) {
    errors.push("Title: must be at most 50 characters");
  }

  if (data.amount < 0) {
    errors.push("Amount: Only positive value allowed");
  }

  if (data.transactionType !== "expense" && data.transactionType !== "income") {
    errors.push("Transaction type: must be either expense or income");
  }

  if (data.description.length < 3) {
    errors.push("Description: must be at least 3 characters");
  } else if (data.description.length > 200) {
    errors.push("Description: must be at most 200 characters");
  }

  return errors;
}

export function createDebouncedFunction(func, timeout) {
  let timer;
  return function (...params) {
    clearTimeout(timer);
    timer = setTimeout(() => func(...params), timeout);
  };
}