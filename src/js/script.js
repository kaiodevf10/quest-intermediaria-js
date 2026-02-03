const campos = document.querySelectorAll(".campo")
const btn = document.querySelector(".botao")


campos.forEach(function (campo){
    btn.addEventListener('click', function(){
        const mensagem = campo.nextElementSibling;

        if(campo.value === "") {
            campo.style.border = " 2px solid red"
            mensagem.textContent = "Campo obrigatório";
        }else {
            campo.style.border = " 2px solid green"
            mensagem.textContent = "";
        }
    })
})