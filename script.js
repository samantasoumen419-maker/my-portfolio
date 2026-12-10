function showMessage(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("output").textContent =
        "Thanks, " + name + "! I will reply soon.";

}
