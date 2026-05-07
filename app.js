const btnGenerate = document.querySelector('button');
const stsResults = document.querySelectorAll('.states_result');
const stsArrays = document.querySelectorAll('.states_array');

let stsInformation = {};

function addStates() {
    let keysArray = [];
    let valuesArray = [];

    Object.entries(stsInformation).forEach(([key, value]) => {
        keysArray.push(key)
        valuesArray.push(value.join(' + '))
    })

    stsResults.forEach((div, index) => {
        if(index < keysArray.length) {
            div.textContent = keysArray[index];
        }
    })

    stsArrays.forEach((div, index) => {
        if(index < valuesArray.length) {
            div.textContent = valuesArray[index];
        }
    })
}

function generateStates() {
    for(let i = 0; i < 7; i++) {
        let numbers = [];
        let sum = 0;

        for(let n = 0; n < 4; n++) {
            let rand = Math.floor(1 + Math.random() * 6);
            numbers.push(rand)
        }

        let minIndex = numbers.indexOf(Math.min(...numbers))

        if(minIndex !== -1) {
            numbers.splice(minIndex, 1);
        }

        numbers.forEach(num => sum += num);

        stsInformation[sum] = numbers;
    }

    addStates();
}

btnGenerate.addEventListener('click', generateStates)