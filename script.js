function toggleForm () {
    let formEl = document.querySelector("form");
    formEl.classList.toggle("is-open");
    let formOpen = formEl.classList.contains('is-open');

    let formToggleButton = document.getElementById("formToggleButton");
    if (formOpen) {
        formToggleButton.innerText = "Cancel";
    } else {
        formToggleButton.innerText = "Add";
    }
}

// validate form 
function validateForm(data) {
    const errors = [];
    
    if (data.title.length < 3) {
        errors.push("Title: must be atleast 3 characters");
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
        errors.push("Description: must be at least 3 characters")
    } else if (data.description.length > 200) {
        errors.push("Description: must be at most 200 characters");
    }

    return errors;
}

function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    renderTransactions(transactions, "transactions");
    renderBalances();
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function renderTransactions(transactions, element) {
    let transactionsEl = document.querySelector("." + element)
    transactionsEl.innerHTML = ''
    
    transactions.forEach(transaction => {
        const li = document.createElement('li');
        li.id = transaction.id;
        li.className = `budget-entry ${transaction.transactionType}`;
        li.innerHTML = `
                    <p class="entry-summary">
                        <span>${transaction.title}</span>
                        <span>$ ${transaction.amount}</span>
                    </p>
                    <div class="entry-details">
                        <p>${transaction.description}</p>
                        <button onclick="deleteTransaction('${transaction.id}')">delete</button>
                    </div>
        `
        transactionsEl.appendChild(li);
    });
}

function renderBalances () {
    let totalBalanceEl = document.getElementById("total-balance");
    let expenseBalanceEl = document.getElementById("expense-balance");
    let incomeBalanceEl = document.getElementById("income-balance");

    let totalBalance = 0;
    let incomeBalance = 0;
    let expenseBalance = 0;

    transactions.forEach((transaction) => {

        let transactionAmount = Number(transaction.amount)
        if (transaction.transactionType === "income") {
            totalBalance += transactionAmount;
            incomeBalance += transactionAmount;
        } else {
            totalBalance -= transactionAmount;
            expenseBalance += transactionAmount;
        }
    })

    if (totalBalance < 0) {
        totalBalanceEl.style.color = "red";
    } else {
        totalBalanceEl.style.color = "green";
    }
    totalBalanceEl.style.fontWeight = "bold";

    totalBalanceEl.innerText = `$ ${totalBalance}`
    incomeBalanceEl.innerText = `$ ${incomeBalance}`
    expenseBalanceEl.innerText = `$ ${expenseBalance}`
}

//show errors
function renderErrors (errors, element) {
    let formErrorEl = document.getElementById(element); 
    if (errors.length > 0) {
        formErrorEl.innerText = errors.join('\n');
    } else {
        formErrorEl.innerText = "";
    }
}

function createDebouncedFunction(func, timeout) {
    let timer;
    return function (...params) {
        clearTimeout(timer);
        timer = setTimeout(() => func(...params), timeout)
    }
}

function search(e) {
    let filteredTransactions = transactions.filter((transaction) => transaction.title.toLowerCase().includes(e.target.value.toLowerCase()));

    renderTransactions(filteredTransactions, 'transactions');
}

async function getQuote() {
    const quoteTextEl = document.getElementById("quote-text");
    const quoteAuthorEl = document.getElementById('quote-author');

    quoteTextEl.innerText = "Loading...";
    quoteTextEl.className = "loading";

    quoteAuthorEl.innerText = "Loading...";
    quoteAuthorEl.className = "loading"

    try {
        let res = await fetch("https://dummyjson.com/quotes/random");
        let data = await res.json();
        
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

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
renderTransactions(transactions, "transactions");
renderBalances();
getQuote();

// form eventlistener on submission
let formEl = document.querySelector("form");
formEl.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const errors = validateForm(data);
    renderErrors(errors, "formErrorsList");
    if (errors.length > 0) return;
    
    data.id = crypto.randomUUID();
    transactions.push(data);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    renderTransactions(transactions, "transactions");
    renderBalances();
    
    formEl.reset();
    toggleForm();
})

const debouncedSearch = createDebouncedFunction(search, 300)
const searchEl = document.querySelector("#search");
searchEl.addEventListener('input', debouncedSearch);