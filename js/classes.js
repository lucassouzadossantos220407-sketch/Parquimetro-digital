import { encontrarTarifa } from "./utils.js";

// Em ordem crescente de preço
export const TARIFAS = [
    { preco: 1, minutos: 30 },
    { preco: 1.75, minutos: 60 },
    { preco: 3, minutos: 120 }
];

export class Parquimetro {

    constructor(valorInserido, tarifas = TARIFAS) {
        this.valorInserido = valorInserido;
        this.tarifa = encontrarTarifa(tarifas, valorInserido);
    }

    calcularTempo() {
        return this.tarifa ? `${this.tarifa.minutos} minutos` : "Valor insuficiente!";
    }

    calcularTroco() {
        return this.tarifa ? this.valorInserido - this.tarifa.preco : 0;
    }
}
