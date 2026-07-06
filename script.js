/*Logica Calculadora*/

const display = document.getElementById('display');
function appendToDisplay(input) {
    display.value += input;
}
/*aqui van los signos o acciones a hacer suma resta mul o div*/

function clearDisplay() {
    display.value = '';
}
/*limpiar la pantalla*/

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}   
/*aqui el try es para evitar errores y que el programa no ciga al calcular errores imposibles o infinitos... errores*/


/* alternador de themas */


document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const toggleBtn = document.getElementById("theme-toggle");

    // Tema inicial
    body.classList.add("theme-neon");

    toggleBtn.addEventListener("click", () => {
        if (body.classList.contains("theme-neon")) {
            body.classList.remove("theme-neon");
            body.classList.add("theme-electric");
            toggleBtn.textContent = "Cambiar a Verde/Magenta/Cyan";
        } else {
            body.classList.remove("theme-electric");
            body.classList.add("theme-neon");
            toggleBtn.textContent = "Cambiar a Azul/Rosa Neón";
        }
    });
});








