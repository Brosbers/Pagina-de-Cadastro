const nomeCliente = document.getElementById("nome");
const cepCliente = document.getElementById("cep");
const estadoCliente = document.getElementById("estado");
const cidadeCliente = document.getElementById("cidade");
const bairroCliente = document.getElementById("bairro");
const ruaCliente = document.getElementById("rua");
const form = document.getElementById("formCadastro");

cepCliente.addEventListener("blur", () => {
//quando o usuario sair do campo "cep" o evento dispara e as ações acontecem

    const cep = cepCliente.value;

    if (cep.length !==8) {
        alert("CEP inválido");
        return;
    }


    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            
            if(!data.erro) {
                estadoCliente.value = data.uf;
                cidadeCliente.value = data.localidade;
                bairroCliente.value = data.bairro;
                ruaCliente.value = data.logradouro;
            } 
            else {
                alert("CEP não encontrado!");
            }
        })

    .catch(() => {
        
        alert("Erro ao buscar o CEP");
    });
});

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const dados = {
        nome: nomeCliente.value,
        cep: cepCliente.value,
        estado: estadoCliente.value,
        cidade: cidadeCliente.value,
        bairro: bairroCliente.value,
        rua: ruaCliente.value,
    };

    localStorage.setItem("usuario", JSON.stringify(dados));
   
    alert("Salvo com sucesso!");

    });

    window.addEventListener("load", () => {

        const dadosSalvos = localStorage.getItem("usuario");

        if (dadosSalvos) {
            
            const dados = JSON.parse(dadosSalvos);
            
            nomeCliente.value = dados.nome;
            cepCliente.value = dados.cep;
            estadoCliente.value = dados.estado;
            cidadeCliente.value = dados.cidade;
            bairroCliente.value = dados.bairro;
            ruaCliente.value = dados.rua;
        }
    });  
const botaoTema = document.getElementById("toggleTema");

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")){
        localStorage.setItem("tema", "dark");
        botaoTema.textContent = "☀️ Modo Claro";
    }
    else {
        localStorage.setItem("tema", "light");
        botaoTema.textContent = "🌙 Modo Escuro"
    }
})

window.addEventListener("load", () => {

    const temaSalvo = localStorage.getItem("tema");
    if (temaSalvo === "dark") {
        document.body.classList.add("dark");
        botaoTema.textContent = "☀️ Modo Claro";
    }
    else {
        botaoTema.textContent = "🌙 Modo Escuro";
    }
});
