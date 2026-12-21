// selecting the btns and display
const keypad = document.querySelector('.keypad');
const display = document.querySelector('.display');

// state variables
let val1 = '';
let val2 = '';
let operand = null;

keypad.addEventListener('click', (event) => {
    // 1. Ignore clicks on the grid gaps
    if (!event.target.matches('button')) return;

    // 2. Clean the text content of the button
    const btncontent = event.target.textContent.trim();

    calculation(btncontent);
});

function displayUpdate(value) {
    display.textContent = value;
}

function calculation(value) {
    // Check if the clicked button is a number digit (0-9)
    if (value >= '0' && value <= '9') {
        if (operand === null) {
            val1 += value;
            displayUpdate(val1);
        } else {
            val2 += value;
            displayUpdate(val2);
        }
    } 
    // Handle Decimal Point (.)
    else if (value === '.') {
        if (operand === null) {
            // Building val1 decimal
            if (!val1.includes('.')) {
                val1 = val1 === '' ? '0.' : val1 + '.';
                displayUpdate(val1);
            }
        } else {
            // Building val2 decimal
            if (!val2.includes('.')) {
                val2 = val2 === '' ? '0.' : val2 + '.';
                displayUpdate(val2);
            }
        }
    }
    // Handle Equals
    else if (value === '=') {
        if (val1 !== '' && val2 !== '' && operand !== null) {
            const result = findResult();
            displayUpdate(result);
            
            // Prepare state for the next calculation
            val1 = String(result);
            val2 = '';
            operand = null;
        }
    } 
    // Handle Clear (AC)
    else if (value === 'AC') {
        val1 = '';
        val2 = '';
        operand = null;
        displayUpdate('0');
    } 
    // Handle Operators (+, -, ×, ÷, %)
    else {
        if (val1 !== '') {
            operand = value;
        }
    }
}

function findResult() {
    // Convert string values to floating point numbers for math operations
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    switch (operand) {
        case '+':
            return num1 + num2;
        case '-':
        case '−':
            return num1 - num2;
        case '×':
        case '*':
            return num1 * num2;
        case '÷':
        case '/':
            return num2 !== 0 ? num1 / num2 : 'Error'; // Prevents division by zero!
        case '%':
            return num1 % num2;
        default:
            return 0;
    }
}