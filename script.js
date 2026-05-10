// ATV 1:
const ul = document.getElementById("listaNomes");

function renderizarLista(arrayExibicao = nomes) {
    ul.innerHTML = ""; 
    
    arrayExibicao.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        ul.appendChild(li);
    });
    
    contarNomesLongos(); 
}

// ATV 2:
function adicionarAoFinal() {
    const novoNome = document.getElementById("inputNome").value;
    if (novoNome) {
        nomes.push(novoNome);
        renderizarLista();
    }
}

function adicionarNoInicio() {
    const novoNome = document.getElementById("inputNome").value;
    if (novoNome) {
        nomes.unshift(novoNome);
        renderizarLista();
    }
}

function removerUltimo() {
    nomes.pop();
    renderizarLista();
}

function removerPrimeiro() {
    nomes.shift();
    renderizarLista();
}

// ATV 3 e 4: 
function contarNomesLongos() {
    let contador = 0;
    
    nomes.forEach(nome => {
        if (nome.length > 5) {
            contador++;
        }
        console.log(nome.toUpperCase());
    });

    document.getElementById("contador").textContent = `Nomes com mais de 5 letras: ${contador}`;
}

function filtrarLongos() {
    const filtrados = nomes.filter(nome => nome.length > 5);
    renderizarLista(filtrados);
}

function transformarMaiusculo() {
    const emMaiusculo = nomes.map(nome => nome.toUpperCase());
    renderizarLista(emMaiusculo);
}

renderizarLista();