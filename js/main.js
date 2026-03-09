function handleContactSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const name = form.name.value.trim();

    alert(`¡Gracias, ${name || "por tu mensaje"}! Este formulario es solo de demostración. Personaliza la lógica en js/main.js.`);

    form.reset();
}

(function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
})();
