// Selecionando o formulário:
const form = document.getElementById("form");
const mensagem = document.getElementById("mensagem");

// Adicionando evento de envio:
form.addEventListener('click', function(event){
    event.preventDefault(); // Evitando a página de ser recerregada.
    mensagem.textContent = "Formulário Enviado com Sucesso!" // Mensagem apresentada

});
