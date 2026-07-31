// Função chamada pelos botões "Ler mais" no HTML
function exibirMensagem() {
    alert("Opa, Kauã aqui! Este post completo estará disponível em breve. Estou configurando o banco de dados do blog!");
}

// Evento que roda automaticamente quando a página termina de carregar
document.addEventListener("DOMContentLoaded", () => {
    console.log("Blog do Kauã carregado com sucesso!");
    
    // Saudação automática baseada no horário do visitante
    const hora = new Date().getHours();
    let saudacao = "";

    if (hora >= 5 && hora < 12) {
        saudacao = "Bom dia!";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde!";
    } else {
        saudacao = "Boa noite!";
    }

    // Exibe a saudação no console do navegador como um easter egg
    console.log(`${saudacao} Bem-vindo ao meu código.`);
});
