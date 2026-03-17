function toggleForm () {
    let form = document.querySelector("form");
    form.classList.toggle("is-open");
    let formOpen = form.classList.contains('is-open');

    let formToggleButton = document.getElementById("formToggleButton");
    if (formOpen) {
        formToggleButton.innerText = "Cancel";
    } else {
        formToggleButton.innerText = "Add";
    }
}

// form eventlistener on submission
let form = document.querySelector("form");
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const errors = validateForm(data);
    if (errors.length > 0) {
        formErrorEl = document.getElementById("formErrorsList");
        let formError = ""
        for (let i = 0; i < errors.length; i++) {
            formError = formError + (errors[i]) + "\n";
        }
        formErrorEl.innerText = formError;
        return errors;
    }
    data.id = crypto.randomUUID();
    console.log(data);
    toggleForm();
})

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
        errors.push("Description: Length must be at least 3 characters")
    } else if (data.description.length > 200) {
        errors.push("Description: lenght must be at most 200 characters");
    }

    return errors;
}

const transactions = localStorage.getItem('transactions');
    console.log(transactions) || [];
