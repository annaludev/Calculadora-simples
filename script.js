const display = document.getElementById('display');

function insertToDisplay(value) {
    
    display.value += value;
}


document.querySelector('.btn-clear').addEventListener('click', () => {
    display.value = '';
});

document.querySelector('.btn-result').addEventListener('click', () => {
    try {
        
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Erro";
    }
});

