import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css';

const btnEvaluar = document.getElementById('btn_evaluar');
const expresion = document.getElementById('expresion');
const texto = document.getElementById('texto');

const evaluacion = (expresion, texto) => {
    if (texto.match(new RegExp(`${expresion}`))){
        return 'Hay concidencia, el texto cumple con la expresion';
    }else{
        return 'No hay concidencia, el texto no cumple con la expresion';
    }
}

btnEvaluar.addEventListener('click', () => {
    const exp = expresion.value;
    const txt = texto.value;
    if (exp === '' || txt === ''){
        return document.getElementById('resultado').value = 'Los campos no pueden ir vacios';
    }
    document.getElementById('resultado').value = evaluacion(exp, txt);
});