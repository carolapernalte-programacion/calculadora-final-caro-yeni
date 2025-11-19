// ===========================================
// 1. CLASE Y FUNCIONES DE LA CALCULADORA
// ESTO CUMPLE EL REQUISITO DE LA UNIDAD III (USO DE FUNCIONES)
// ===========================================

class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    // FUNCIÓN: Reinicia todos los valores (botón AC)
    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
    }

    // FUNCIÓN: Borra el último dígito (botón DEL)
    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    // FUNCIÓN: Agrega un número a la pantalla actual
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return; 
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    // FUNCIÓN: Prepara la operación matemática
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute(); // Resuelve la operación anterior si existe
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // FUNCIÓN PRINCIPAL: Realiza el cálculo (La 'Función Pura' más importante)
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '÷':
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    // FUNCIÓN: Actualiza el texto en la pantalla del HTML
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.currentOperand;
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// ===========================================
// 2. CONEXIÓN DE ELEMENTOS Y EVENTOS
// ===========================================

const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-equal]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.getElementById('previous-operand');
const currentOperandTextElement = document.getElementById('current-operand');

// Inicializamos la calculadora con los elementos de pantalla
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// Eventos para los botones de números
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

// Eventos para los botones de operaciones
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

// Evento para el botón Igual
equalsButton.addEventListener('click', button => {
    calculator.compute();
    calculator.updateDisplay();
});

// Evento para el botón AC
allClearButton.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
});

// Evento para el botón DEL
deleteButton.addEventListener('click', button => {
    calculator.delete();
    calculator.updateDisplay();
});