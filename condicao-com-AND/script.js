let idade = Number(prompt("Digite sua idade:"));
let temCNH = prompt("possui CNH? (sim ou nao)");

if (idade >= 18 && temCNH === "sim") {
    alert ("Pode Dirigir");
} else {
    alert ("Não pode dirigir");
}