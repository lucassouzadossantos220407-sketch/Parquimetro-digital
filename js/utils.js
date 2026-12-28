// Funções puras: recebem dados e devolvem um resultado, sem mexer na tela

export const encontrarTarifa = (tarifas, valor) =>
    [...tarifas].reverse().find((tarifa) => valor >= tarifa.preco);

export const maiorTempo = (tarifas) =>
    tarifas.reduce((maior, tarifa) => Math.max(maior, tarifa.minutos), 0);

export const formatarMoeda = (valor) =>
    "R$ " + valor.toFixed(2).replace(".", ",");

export const valorValido = (valor, minimo) =>
    !Number.isNaN(valor) && valor >= minimo;
