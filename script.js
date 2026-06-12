function calculateMacros() {
    const weight = parseFloat(document.getElementById("weight").value);

    if (!weight || weight <= 0) {
        alert("Please enter a valid weight.");
        return;
    }

    const protein = weight;
    const calories = weight * 11;
    const fat = weight * 0.3;

    const proteinCalories = protein * 4;
    const fatCalories = fat * 9;

    const remainingCalories = calories - proteinCalories - fatCalories;
    const carbs = remainingCalories / 4;

    document.getElementById("calories").textContent =
        `${Math.round(calories)} calories`;

    document.getElementById("protein").textContent =
        `${Math.round(protein)}g`;

    document.getElementById("fat").textContent =
        `${Math.round(fat)}g`;

    document.getElementById("carbs").textContent =
        `${Math.round(carbs)}g`;

    document.getElementById("results").classList.remove("hidden");
    document.getElementById("foodPlan").classList.remove("hidden");
}

function resetCalculator() {
    document.getElementById("weight").value = "";

    document.getElementById("results").classList.add("hidden");
    document.getElementById("foodPlan").classList.add("hidden");
}