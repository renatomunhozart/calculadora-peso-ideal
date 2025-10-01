function toNumber(v){return v===''?null:parseFloat(v)}
function fmt(n, d=1){return (n===null||isNaN(n))?'—':Number(n).toFixed(d)}

// Calculations
function calcBMI(weight, heightCm){ if(!weight) return null; const h = heightCm/100; return weight/(h*h) }
function weightRangeFromBMI(heightCm){ const h = heightCm/100; return {min:18.5*h*h, max:24.9*h*h} }
function inchesOverFiveFeet(hCm){ return (hCm - 152.4)/2.54 }
function devineIBW(hCm, sex){ const inOver = inchesOverFiveFeet(hCm); return (sex==='male') ? (50 + 2.3*inOver) : (45.5 + 2.3*inOver) }
function ibwBMI22(hCm){ const h = hCm/100; return 22*h*h }

document.getElementById('calcBtn').addEventListener('click', () => {
  const height = toNumber(document.getElementById('altura').value);
  const weight = toNumber(document.getElementById('peso').value);
  const sex = document.getElementById('sex').value;
  const out = document.getElementById('results');

  if(!height){ out.innerHTML = 'Informe a altura (cm).'; return; }

  const bmi = calcBMI(weight, height);
  const bmiCat = (bmi===null)?'Peso não informado':(bmi<18.5?'Magreza (<18.5)':(bmi<25?'Normal (18.5–24.9)':(bmi<30?'Sobrepeso (25–29.9)':'Obesidade (≥30)')));

  const range = weightRangeFromBMI(height);
  const devine = devineIBW(height, sex);
  const b22 = ibwBMI22(height);

  out.innerHTML = `
    <strong>IMC:</strong> ${fmt(bmi,1)} — ${bmiCat} <br>
    <strong>Intervalo normal (BMI 18.5–24.9):</strong> ${fmt(range.min,1)} kg — ${fmt(range.max,1)} kg<br><br>
    <strong>Pesos estimados:</strong><br>
    • Devine: ${fmt(devine,1)} kg<br>
    • IBW (BMI=22): ${fmt(b22,1)} kg
  `;
});
