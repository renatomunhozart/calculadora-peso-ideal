function calcular() {
    const altura = parseFloat(document.getElementById('altura').value) / 100;
    const peso = parseFloat(document.getElementById('peso').value);
    const resultado = document.getElementById('resultado');

    if (!altura || !peso) {
        resultado.innerHTML = "Por favor, preencha todos os campos.";
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    const pesoIdeal = (22 * altura * altura).toFixed(1);

    resultado.innerHTML = `
        Seu IMC é <b>${imc.toFixed(1)}</b> (${classificacao}).<br>
        Peso ideal estimado: <b>${pesoIdeal} kg</b>.
    `;
}