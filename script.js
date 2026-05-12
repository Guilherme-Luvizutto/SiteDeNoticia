const botao = document.getElementById("trocarParaEscuro");

botao.addEventListener("click", function(){
    document.body.classList.toggle("modo-escuro");
})