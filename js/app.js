import { Parquimetro, TARIFAS } from "./classes.js";
import { formatarMoeda, maiorTempo, valorValido } from "./utils.js";

const formulario = document.querySelector("#formulario");
const campoValor = document.querySelector("#valor");
const campoTroco = document.querySelector("#troco");
const campoTempo = document.querySelector("#tempo");
const tempoMaximo = document.querySelector("#tempo-maximo");
const listaTarifas = document.querySelector("#lista-tarifas");

function criarLinhaTarifa({ preco, minutos }) {
    const linha = document.createElement("div");
    linha.className = "tarifa";

    const valor = document.createElement("span");
    valor.textContent = formatarMoeda(preco);

    const tempo = document.createElement("strong");
    tempo.textContent = `${minutos} minutos`;

    linha.append(valor, tempo);
    return linha;
}

function mostrarResultado(tempo, troco) {
    campoTempo.textContent = tempo;
    campoTroco.textContent = formatarMoeda(troco);
}

function calcular(evento) {
    evento.preventDefault();

    const valor = parseFloat(campoValor.value);

    if (!valorValido(valor, TARIFAS[0].preco)) {
        mostrarResultado("Digite um valor válido!", 0);
        return;
    }

    const parquimetro = new Parquimetro(valor);
    mostrarResultado(parquimetro.calcularTempo(), parquimetro.calcularTroco());
    campoValor.value = "";
}

listaTarifas.append(...TARIFAS.map(criarLinhaTarifa));
tempoMaximo.textContent = `Tempo máximo: ${maiorTempo(TARIFAS)} minutos`;
formulario.addEventListener("submit", calcular);
