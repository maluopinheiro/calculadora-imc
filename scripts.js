function calcularIMC() {
    // Entrada
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado");

    // Processamento
    const imc = peso / (altura * altura);
    let classicacaoTexto = "";

    if (imc < 18.5) {
        classificacaoTexto = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacaoTexto = "Peso normal";
    } else if (imc < 29.9) {
        classificacaoTexto = "Sobrepeso";
    } else if (imc < 34.9) {
        classificacaoTexto = "Obesidade grau 1";
    } else if (imc < 39.9) {
        classificacaoTexto = "Obesidade grau 2";
    } else {
        classificacaoTexto = "Obesidade grau 3";
    }

    // Saída
    resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} (${classificacaoTexto})`;
}
