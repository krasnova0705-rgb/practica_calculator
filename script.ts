let operation = '+';

(document.getElementById('p') as HTMLElement).onclick = () => operation = '+';
(document.getElementById('m') as HTMLElement).onclick = () => operation = '-';
(document.getElementById('y') as HTMLElement).onclick = () => operation = '*';

(document.getElementById('but') as HTMLElement).onclick = () => {
    const a: number = Number(
        (document.getElementById('n1') as HTMLInputElement).value
    );
    const b: number= Number(
        (document.getElementById('n2') as HTMLInputElement).value
    );

    let result: number;

    switch(operation) {
        case '+':
            result = a+b;
            break;
        case "-":
            result = a-b;
            break;
        case '*':
            result = a*b;
            break;
        default:
            result = 0; 
    }

    (document.getElementById('res') as HTMLElement).textContent = `Результат: ${result}`;
};
    
           