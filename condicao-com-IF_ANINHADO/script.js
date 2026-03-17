let renda = Number(prompt0("Digite sua renda:"));

// ! simbolo de navegação 
// isNaN: is not number (verifica se NÂO é um numero)
if(!sNaN(renda)) {
    if (renda >= 3000){
        let nomeLimpo = prompt("Nome limpo? (sim ou nao)");

            if (nomeLimpo === "sim"){
                alert("Financiamento aprovado");
            } else {
                alert("Nome negativo");
            }
    } else {
        alert("Renda insuficiente");
    }
}