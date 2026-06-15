"use strict";
let operation = '+';
document.getElementById('p').onclick = () => operation = '+';
document.getElementById('m').onclick = () => operation = '-';
document.getElementById('y').onclick = () => operation = '*';
document.getElementById('but').onclick = () => {
    const a = Number(document.getElementById('n1').value);
    const b = Number(document.getElementById('n2').value);
    let result;
    switch (operation) {
        case '+':
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        default:
            result = 0;
    }
    document.getElementById('res').textContent = `Результат: ${result}`;
};
