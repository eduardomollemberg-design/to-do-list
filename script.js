const tarefa =  document.getElementById("tarefa");
const btnAdicionar =  document.getElementById("btnAdicionar");
const listaTarefas =  document.getElementById("listaTarefas");
//console.log("JavaScript conectado!");

function adicionarTarefa() {
    //console.log("Botão clicado");

    const textoTarefa = tarefa.value.trim();

     if (textoTarefa === ""){
        alert ("Digite uma tarefa antes de adicionar.")
    } else {
    
        
    const novaTarefa = document.createElement("li");
    
    const texto = document.createElement("span");
    texto.textContent = textoTarefa;


    const divBotoes = document.createElement("div");

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
      botaoExcluir.classList.add("btn-excluir");

    const botaoConcluido = document.createElement("button");
    botaoConcluido.textContent = "Concluído";
    botaoConcluido.classList.add("btn-concluido");

    botaoConcluido.addEventListener("click", function() {
        novaTarefa.classList.toggle("concluido");
    });

    botaoExcluir.addEventListener("click", function() {
        novaTarefa.remove();
     });
     
     novaTarefa.appendChild(texto);
    divBotoes.appendChild(botaoConcluido);
    divBotoes.appendChild(botaoExcluir);
     novaTarefa.appendChild(divBotoes);
    listaTarefas.appendChild(novaTarefa);

    tarefa.value = "";
    tarefa.focus();
    }
}

btnAdicionar.addEventListener("click", adicionarTarefa);
tarefa.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});
