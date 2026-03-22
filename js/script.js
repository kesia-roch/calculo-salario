// Simulador de Folha de Pagamento 2026//
// INSS progressivo + IRRF com isenção até R$ 5.000,00//

/**
 * Calcula o INSS de forma progressiva por faixas (2026).
 * Teto máximo de desconto: R$ 988,09
 */
function calcularINSS(salarioBruto) {
  const TETO_INSS = 988.09;

  const faixas = [
    { limite: 1621.00,   aliquota: 0.075 },
    { limite: 2902.84,   aliquota: 0.09  },
    { limite: 4354.27,   aliquota: 0.12  },
    { limite: Infinity,  aliquota: 0.14  },
  ];

  let inss = 0;
  let base = salarioBruto;
  let limiteAnterior = 0;

  for (const faixa of faixas) {
    if (base <= 0) break;

    const valorNaFaixa = Math.min(base, faixa.limite - limiteAnterior);

    if (valorNaFaixa <= 0) {
      limiteAnterior = faixa.limite;
      continue;
    }

    inss += valorNaFaixa * faixa.aliquota;
    base -= valorNaFaixa;
    limiteAnterior = faixa.limite;
  }

  return Math.min(inss, TETO_INSS);
}

/**
 * Calcula o IRRF com isenção total até base de R$ 5.000,00.
 * Acima disso, é aplicado 27,5% SOMENTE sobre o excedente.
 */
function calcularIRRF(baseCalculo) {
  const LIMITE_ISENCAO = 5000.0;
  const ALIQUOTA = 0.275;

  if (baseCalculo <= LIMITE_ISENCAO) {
    return 0;
  }

  return (baseCalculo - LIMITE_ISENCAO) * ALIQUOTA;
}

/**
 * Formata um número como moeda brasileira*/

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Funções de interação com a interface// 

function calcular() {
  const inputSalario = document.getElementById("salarioBruto");
  const salarioBruto = parseFloat(inputSalario.value);

  if (isNaN(salarioBruto) || salarioBruto <= 0) {
    alert("Por favor, informe um salário bruto válido.");
    inputSalario.focus();
    return;
  }

  const inss = calcularINSS(salarioBruto);
  const baseCalculo = salarioBruto - inss;
  const irrf = calcularIRRF(baseCalculo);
  const liquido = salarioBruto - inss - irrf;

  document.getElementById("inss").value = formatarMoeda(inss);
  document.getElementById("irrf").value = formatarMoeda(irrf);

  //feedback de isenção//
  const feedbackEl = document.getElementById("feedbackIsencao");
  if (irrf === 0) {
    feedbackEl.classList.remove("hidden");
  } else {
    feedbackEl.classList.add("hidden");
  }

  const resultadoEl = document.getElementById("resultado");
  document.getElementById("liquido").textContent = formatarMoeda(liquido);
  resultadoEl.classList.remove("hidden");
}

function limpar() {
  document.getElementById("salarioBruto").value = "";
  document.getElementById("inss").value = "";
  document.getElementById("irrf").value = "";
  document.getElementById("resultado").classList.add("hidden");
  document.getElementById("feedbackIsencao").classList.add("hidden");
  document.getElementById("salarioBruto").focus();
}

//calcula ao pressionar Enter//
document.getElementById("salarioBruto").addEventListener("keydown", function (e) {
  if (e.key === "Enter") calcular();
});