const currencyFirst = document.getElementById("currency-first");
const worthFirst = document.getElementById("worth-first");

const currencySecond = document.getElementById("currency-second");
const worthSecond = document.getElementById("worth-second");

const exchangeRate = document.getElementById("exchange-rate");

function updateRate(){
fetch(`https://v6.exchangerate-api.com/v6/10b38cfe47238c1f4375ebe3/latest/${currencyFirst.value}`).then((res) =>res.json()).then((data)=>{
    const rate = data.conversion_rates[currencySecond.value];
    exchangeRate.innerHTML = `1 ${currencyFirst.value} = ${rate} ${currencyFirst.value}`;

    worthSecond.value = (worthFirst.value * rate).toFixed(2);
});
}

currencyFirst.addEventListener("change", updateRate);

currencySecond.addEventListener("change", updateRate);

worthFirst.addEventListener("input", updateRate)

updateRate();