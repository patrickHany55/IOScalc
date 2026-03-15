let first='';
let sec='';
let oper = '';
const display = document.getElementById('display'); 

document.getElementById('AC').addEventListener('click', function() {
    display.textContent = '0';
    first='';
    sec='';
    oper='';
});

const buttons = document.querySelectorAll('.num');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        if (display.textContent === '0' && button.innerText !== '.') {

            display.textContent = button.innerText;
        } else if (button.innerText === '.') {
            if (!display.textContent.includes('.')) {
                display.textContent += '.';

            }

        } else {
            display.textContent += button.innerText;
        }
        }
)
}
); 

const ops = document.querySelectorAll('.operator')
ops.forEach(op => {

    op.addEventListener('click',function()
        {
            first= display.textContent;
            oper=op.textContent;
            display.textContent='0';
        }
)});


const equal = document.getElementById('equal');
equal.addEventListener('click', function()
            {   
                sec= display.textContent;

                let result=0;
                const num1= parseFloat(first);
                const num2= parseFloat(sec);

                switch(oper) {
                case '+':
                    result = num1 + num2;
                    break;


                case 'X':
                    result = num1 * num2;
                    break;


                case '-':
                    result = num1 - num2;
                    break;


                case '÷':
                    result = num1 / num2;
                    break;
                }

                display.textContent=result;
                first=result;
                sec='';
                oper='';
            }
)
