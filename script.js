const nomesInput = document.getElementById("nomesInput");
const sortearBtn = document.getElementById("sortearBtn");
const resultado = document.getElementById("resultado");

sortearBtn.addEventListener("click", () => {
    const nomes = nomesInput.value.split(",").map(nome => nome.trim()).filter(nome => nome !== "");
    
    if (nomes.length === 0) {
        alert("Digite pelo menos um item!");
        return;
    }

    resultado.textContent = "Sorteando...";
    
    let cont = 0;
    const intervalo = setInterval(() => {
        const nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)];
        resultado.textContent = nomeAleatorio;
        cont++;
    }, 100); 
    
    
    setTimeout(() => {
        clearInterval(intervalo);
        const sorteado = nomes[Math.floor(Math.random() * nomes.length)];
        resultado.textContent = `Parabéns! O escolhido foi: ${sorteado}!🎉`;
    }, 2000); 
});
