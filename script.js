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