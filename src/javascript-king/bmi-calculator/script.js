const btn = document.getElementById("btn");
const bmiResult = document.getElementById("bmi-result");
const weightCondition = document.getElementById("weight-condition")

function calculateBMI() {
    const heightValue = document.getElementById("height").value / 100;
    const weightValue = document.getElementById("weight").value;

    const bmiValue = weightValue / (heightValue * heightValue);

    bmiResult.value = bmiValue;

    if (bmiValue < 9.9) {
        weightCondition.innerHTML = "☠️";
    }
    else if (bmiValue >= 10 && bmiValue <= 18.4) {
        weightCondition.innerHTML = "under Weight";
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        weightCondition.innerHTML = "Normal Weight";
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
        weightCondition.innerHTML = "Overweight";
    } else if (bmiValue >= 30 && bmiValue <= 100) {
        weightCondition.innerHTML = "Obesity";
    } else {
        weightCondition.innerHTML = "☠️";
    }
}

btn.addEventListener("click", calculateBMI)