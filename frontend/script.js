console.log("SCRIPT CARGADO ✔");

const currencyOne = document.getElementById("currency-one");
const amountOne = document.getElementById("amount-one");
const currencyTwo = document.getElementById("currency-two");
const amountTwo = document.getElementById("amount-two");
const rateText = document.getElementById("rate");
const swapBtn = document.getElementById("swap");

// Función principal
async function calculate() {
    const base = currencyOne.value;
    const target = currencyTwo.value;
    const amount = amountOne.value;

    // Llamada a tu backend proxy
    const respuesta = await fetch(`http://localhost:4000/convert?base=${base}&target=${target}`);
    const datos = await respuesta.json();

    const rate = datos.rate;

    rateText.innerText = `1 ${base} = ${rate} ${target}`;

    amountTwo.value = (amount * rate).toFixed(2);
}

// Evento para intercambiar monedas
swapBtn.addEventListener("click", () => {
    const temp = currencyOne.value;
    currencyOne.value = currencyTwo.value;
    currencyTwo.value = temp;

    calculate();
});

// Eventos
currencyOne.addEventListener("change", calculate);
amountOne.addEventListener("input", calculate);
currencyTwo.addEventListener("change", calculate);

// Primera ejecución al cargar la página
calculate();
