let display = document.getElementById('display');

// Append a number to the display
function appendNumber(num) {
    // Prevent multiple leading zeros
    if (display.value === '0' && num === '0') return;
    
    // Prevent multiple decimal points
    if (num === '.' && display.value.includes('.')) return;
    
    // Replace leading zero with the new number
    if (display.value === '0' && num !== '.') {
        display.value = num;
    } else {
        display.value += num;
    }
}

// Append an operator to the display
function appendOperator(operator) {
    // If display is empty, don't add operator
    if (display.value === '') return;
    
    // Replace operator if the last character is already an operator
    let lastChar = display.value[display.value.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

// Clear the display
function clearDisplay() {
    display.value = '';
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        // Check if the display ends with an operator
        if (['+', '-', '*', '/'].includes(display.value[display.value.length - 1])) {
            return;
        }
        
        // Validate that there's something to calculate
        if (display.value === '') return;
        
        // Use Function constructor instead of eval for safety (though eval is common in calculators)
        let result = Function('"use strict"; return (' + display.value + ')')();
        
        // Handle infinity and NaN
        if (!isFinite(result)) {
            display.value = 'Error';
            return;
        }
        
        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;
        
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

// Handle keyboard input
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    // Numbers and decimal
    if (/[0-9.]/.test(key)) {
        e.preventDefault();
        appendNumber(key);
    }
    
    // Operators
    if (key === '+' || key === '-' || key === '*' || key === '/') {
        e.preventDefault();
        appendOperator(key);
    }
    
    // Enter for calculation
    if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    }
    
    // Backspace for delete
    if (key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    }
    
    // Escape for clear
    if (key === 'Escape') {
        e.preventDefault();
        clearDisplay();
    }
});

// Focus on display when page loads
window.addEventListener('load', () => {
    display.focus();
});
