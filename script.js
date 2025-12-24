let a = '';
let b = '';
let op = '';

function btnclick(e) {
       document.getElementById('output-screen').value += e;
    }
    
    function clearScreen() {
        document.getElementById('output-screen').value = '';
        a = '';
        b = '';
        op = '';  
    }

    function onClickOperator(e) {
       a= document.getElementById('output-screen').value;
       op = e;
       document.getElementById('output-screen').value = '';
    }
    
    function calculate() {
        let p = document.getElementById('output-screen').value;
        let q = eval(a + op + p);
        document.getElementById('output-screen').value = q;

    }