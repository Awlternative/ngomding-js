const input = document.getElementById("input");
const error = document.getElementById("error");
const result = document.getElementById("result");
const typeResult = document.getElementById("type-result");
const typeInput = document.getElementById("type-input");
const typeUnit = document.getElementById("type-unit");

let errorTime;
let resultTime;

function fromKilogram(value, toType) {
    switch (toType) {
        case "Pounds": return value * 2.20462;
        case "Gram": return value * 1000;
        case "Miligram": return value * 1e6;
        case "Kilogram": return value;
        default: return NaN;
    }
}

function toKilogram(value, toType) {
    switch (toType) {
        case "Pounds": return value / 2.20462;
        case "Gram": return value / 1000;
        case "Miligram": return value / 1e6;
        case "Kilogram": return value;
        default: return NaN;
    }
}

// mapping singkatan
function getUnitAbbrev(type) {
    switch (type) {
        case "Pounds": return "lb";
        case "Kilogram": return "kg";
        case "Gram": return "g";
        case "Miligram": return "mg";
        default: return "";
    }
}

function updateResult() {
    const val = parseFloat(input.value);
    const fromType = typeInput.options[typeInput.selectedIndex].text;
    const toType = typeResult.options[typeResult.selectedIndex].text;

    if (val <= 0 || isNaN(val)) {
        error.innerHTML = "Please enter a valid number!";
        clearTimeout(errorTime);
        errorTime = setTimeout(() => {
            error.innerHTML = "";
            val = ""
        }, 2000)
        return;
    }

    const inKg = toKilogram(val, fromType);
    const converted = fromKilogram(inKg, toType);

    if (isNaN(converted)) {
        error.textContent = " Invalid conversion type!";
        return;
    }

    const unit = getUnitAbbrev(toType);
    result.textContent = converted.toFixed(4);
    typeUnit.textContent = unit;
    error.textContent = "";


    clearTimeout(resultTime);
    resultTime = setTimeout(() => {
        result.textContent = "0";
        input.value = "";
    }, 30000);
}


input.addEventListener("input", updateResult);
typeInput.addEventListener("change", updateResult);
typeResult.addEventListener("change", updateResult);