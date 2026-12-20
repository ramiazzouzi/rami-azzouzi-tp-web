const categorySelect = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromUnitSelect = document.getElementById("from-unit");
const toUnitSelect = document.getElementById("to-unit");
const swapButton = document.getElementById("swap-button");
const resultElement = document.getElementById("result");
const resultDetail = document.getElementById("result-detail");
const errorMessage = document.getElementById("error-message");

// Les facteurs indiquent combien vaut une unité dans l'unité de base de sa catégorie.
const unitGroups = {
    length: {
        base: "m",
        units: [
            { value: "mm", label: "Millimètre (mm)", factor: 0.001 },
            { value: "cm", label: "Centimètre (cm)", factor: 0.01 },
            { value: "m", label: "Mètre (m)", factor: 1 },
            { value: "km", label: "Kilomètre (km)", factor: 1000 }
        ]
    },
    mass: {
        base: "kg",
        units: [
            { value: "g", label: "Gramme (g)", factor: 0.001 },
            { value: "kg", label: "Kilogramme (kg)", factor: 1 },
            { value: "t", label: "Tonne (t)", factor: 1000 }
        ]
    },
    temperature: {
        units: [
            { value: "c", label: "Celsius (°C)" },
            { value: "f", label: "Fahrenheit (°F)" },
            { value: "k", label: "Kelvin (K)" }
        ]
    }
};

function fillUnitLists() {
    const group = unitGroups[categorySelect.value];
    fromUnitSelect.textContent = "";
    toUnitSelect.textContent = "";

    group.units.forEach(function (unit) {
        const fromOption = document.createElement("option");
        fromOption.value = unit.value;
        fromOption.textContent = unit.label;
        fromUnitSelect.appendChild(fromOption);

        const toOption = document.createElement("option");
        toOption.value = unit.value;
        toOption.textContent = unit.label;
        toUnitSelect.appendChild(toOption);
    });

    // Sélectionne deux unités différentes par défaut.
    if (categorySelect.value === "length") {
        fromUnitSelect.selectedIndex = 2; // mètre
        toUnitSelect.selectedIndex = 3;   // kilomètre
    } else if (categorySelect.value === "mass") {
        fromUnitSelect.selectedIndex = 1; // kilogramme
        toUnitSelect.selectedIndex = 0;   // gramme
    } else {
        fromUnitSelect.selectedIndex = 0; // Celsius
        toUnitSelect.selectedIndex = 1;   // Fahrenheit
    }
    updateResult();
}

function convertTemperature(value, fromUnit, toUnit) {
    let celsius;

    if (fromUnit === "c") celsius = value;
    if (fromUnit === "f") celsius = (value - 32) * 5 / 9;
    if (fromUnit === "k") celsius = value - 273.15;

    if (toUnit === "c") return celsius;
    if (toUnit === "f") return (celsius * 9 / 5) + 32;
    return celsius + 273.15;
}

function convertValue(value, fromUnit, toUnit) {
    const group = unitGroups[categorySelect.value];

    if (categorySelect.value === "temperature") {
        return convertTemperature(value, fromUnit, toUnit);
    }

    const fromData = group.units.find(function (unit) { return unit.value === fromUnit; });
    const toData = group.units.find(function (unit) { return unit.value === toUnit; });
    const valueInBaseUnit = value * fromData.factor;
    return valueInBaseUnit / toData.factor;
}

function updateResult(showEmptyError = false) {
    errorMessage.textContent = "";
    const rawValue = valueInput.value.trim();

    if (rawValue === "") {
        resultElement.textContent = "—";
        resultDetail.textContent = "Le résultat apparaîtra ici.";
        if (showEmptyError) {
            errorMessage.textContent = "Entre une valeur numérique pour effectuer la conversion.";
        }
        return;
    }

    const numberValue = Number(rawValue);
    if (!Number.isFinite(numberValue)) {
        resultElement.textContent = "—";
        resultDetail.textContent = "";
        errorMessage.textContent = "Entre une valeur numérique valide.";
        return;
    }

    if (categorySelect.value === "temperature" && fromUnitSelect.value === "k" && numberValue < 0) {
        resultElement.textContent = "—";
        resultDetail.textContent = "";
        errorMessage.textContent = "La température en Kelvin ne peut pas être négative.";
        return;
    }

    const convertedValue = convertValue(numberValue, fromUnitSelect.value, toUnitSelect.value);
    if (!Number.isFinite(convertedValue) || (categorySelect.value === "temperature" && toUnitSelect.value === "k" && convertedValue < 0)) {
        resultElement.textContent = "—";
        errorMessage.textContent = "Cette conversion n'est pas possible.";
        return;
    }

    const formattedResult = new Intl.NumberFormat("fr-FR", {
        maximumFractionDigits: 4
    }).format(Number(convertedValue.toFixed(4)));

    resultElement.textContent = formattedResult + " " + getUnitSymbol(toUnitSelect.value);
    resultDetail.textContent = rawValue + " " + getUnitSymbol(fromUnitSelect.value) + " = " + formattedResult + " " + getUnitSymbol(toUnitSelect.value);
}

function getUnitSymbol(unit) {
    const symbols = { mm: "mm", cm: "cm", m: "m", km: "km", g: "g", kg: "kg", t: "t", c: "°C", f: "°F", k: "K" };
    return symbols[unit] || unit;
}

categorySelect.addEventListener("change", fillUnitLists);
valueInput.addEventListener("input", function () { updateResult(true); });
fromUnitSelect.addEventListener("change", updateResult);
toUnitSelect.addEventListener("change", updateResult);

swapButton.addEventListener("click", function () {
    const previousFrom = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = previousFrom;
    updateResult();
});

fillUnitLists();
