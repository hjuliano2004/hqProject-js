import { animacao, formaListaImg } from "../animacao.js";
import { novo, renderRoot } from "../index.js";

/**
 * Renderiza a seção principal para criar uma nova obra,
 * incluindo o formulário e exibindo-o na raiz da aplicação.
 */
export function renderNovo(){
    let section = document.createElement("section");
    section.id = "novaObra"

    section.appendChild(formulario());

    renderRoot(section);
}

/**
 * Adiciona o evento de clique ao botão "novo",
 * que dispara a renderização da seção de nova obra.
 */
export function novoBtn(){
    novo.addEventListener("click", ()=>{
        renderNovo();
    })
}

/**
 * Cria e retorna o formulário principal para cadastro da obra,
 * incluindo capa, pré-visualização e botão para adicionar quadros.
 */
function formulario(){
    let form = document.createElement("form");
    let divCapa = document.createElement("div");
    let dados = addFigure();
	let figure = dados.figure; // retorna div com h1 e figure
    let pCapa = document.createElement("label");
    let capa = scaner();
    let quadros = [];
    let btnGif = document.createElement("button");
    let imgCapa = null;
    let sequencia = {s: 0}

    btnGif.innerText = "novo quadro";
    btnGif.id = "novo-quadro";
    form.id = "form-obras";

    pCapa.innerText = "Adicione a imagem de capa: ";
    capa.id = "capa";
	capa.style.display = "none";

	figure.addEventListener("click", ()=>{
		capa.click();
	})



    divCapa.appendChild(pCapa);
    divCapa.appendChild(capa);

    form.appendChild(divCapa);
    form.appendChild(dados.div);

    

    form.appendChild(btnGif);

	imgCapaCompleta(capa, dados.figure, imgCapa);
    addQuadro(btnGif, form, quadros, sequencia);

    return form;
}

/**
 * Configura o botão para adicionar novos quadros ao formulário.
 */
function addQuadro(btn, form, quadros, sequencia){

    btn.addEventListener("click", (e)=>{
        e.preventDefault();
        secQuadro(form, quadros, sequencia);
    })
}

/**
 * Cria uma nova seção de quadro dentro do formulário,
 * permitindo adicionar frames, configurar FPS e excluir o quadro.
 */
function secQuadro(form, quadros, sequencia){
    sequencia.s++;

    let section = document.createElement("section");
    let excluir = document.createElement("button");
    let limpar = document.createElement("button");
    let h1 = document.createElement("h1");
    let div = document.createElement("div");
    let selVElocidade = document.createElement("input");
    let labVelocidade = document.createElement("label");
    let divVelocidade = document.createElement("div");
    let divAcao = document.createElement("div");
    let teste = document.createElement("button");
    let lista = [];

    divVelocidade.appendChild(labVelocidade);
    divVelocidade.appendChild(selVElocidade);
    selVElocidade.type = "number";
    labVelocidade.innerText = "FPS: ";
    excluir.innerText = "excluir quadro";
    limpar.innerText = "limpar quadro";
    teste.innerHTML = "testar";
    excluir.id = `ex-${sequencia.s}`;

    divAcao.classList = "div-acao";
    section.id = "gera-quadro";
    h1.innerText = "Crie gifs selecionando várias imagens ou selecione uma única imagem se quiser um quadro estático";

    // cria objeto do quadro e adiciona ao array
    let quadro = { id: excluir.id, lista: lista };
    quadros.push(quadro);

    let rLista = novoQuadro(div, quadro); // passa o objeto do quadro

    excluir.addEventListener("click", (e)=>{
        e.preventDefault();
        form.removeChild(section);
        removeQuadro(excluir.id, quadros);
    })

    teste.addEventListener("click", (e)=>{
        e.preventDefault();
        testeAnimação(selVElocidade.value, lista)

        console.log(lista)
        console.log(quadros)
    })

    limpar.addEventListener("click", (e)=>{
        e.preventDefault();
        lista.length = 0;
        rLista.innerHTML = "";
        console.log(lista)
    })

    divAcao.appendChild(excluir);
    divAcao.appendChild(limpar)
    divAcao.appendChild(divVelocidade);
    divAcao.appendChild(teste);
    
    section.appendChild(h1);
    section.appendChild(div);
    section.appendChild(divAcao);

    form.appendChild(section);
    form.appendChild(document.getElementById("novo-quadro"));
}

function testeAnimação(fps, lista){

    let section = document.getElementById("novaObra");
    let form = document.getElementById("form-obras");
    let teste = document.createElement("section");
    let button = document.createElement("button");
    let figure = animacao(formaListaImg(lista), {width: null, height: null}, fps)
    let h1 = document.createElement("h1");

    h1.innerText = "Clique na imagem para rodar a animação"

    if(lista.length == 1){
        h1.innerHTML = "Não usamos IA pra criar animações, sua imagem continua estática";
    }

    button.type = "button";
    form.style.display = "none";
    teste.id = "teste";
    button.innerHTML = "OK";




    teste.appendChild(h1)
    teste.appendChild(figure);
    teste.appendChild(button)
    section.appendChild(teste);

    button.addEventListener("click", (e)=>{
        section.removeChild(teste);
        form.style.display = "block";
    })
}


/**
 * Remove um quadro específico do array de quadros.
 */
function removeQuadro(id, quadros){

	for(let i=0;i<quadros.length;i++){

		if(quadros[i].id == id){
			quadros.splice( i, 1);
		}

	}
  
}

/**
 * Cria a estrutura para adicionar frames dentro de um quadro
 * e insere no array de quadros.
 */
function novoQuadro(div, quadros, id){//id é necessario pra deletar a posicao correta
    let btn = document.createElement("button");

    let rLista = document.createElement("div"); // renderiza lista de frames

    btn.innerText = "add frame";

    let execussao = (e)=>{if(e){e.preventDefault();}
        let input = formaLista(btn, rLista, quadros);

        div.appendChild(rLista);
        input.click();
    }

    btn.addEventListener("click",execussao);
    div.appendChild(btn);
    execussao();

    return rLista;
}

/**
 * Cria o input para seleção de imagens e renderiza
 * a lista de frames adicionados ao quadro.
 */
function formaLista(btn , div, quadro){
    div.classList.add("lista-selecao");
    let input = scaner();

    input.addEventListener("change", (e)=>{
        const file = e.target.files[0];
        if(file && file.type.startsWith("image/")){
            let img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            img.alt = file.name;

            div.appendChild(img);
            quadro.lista.push(file); // cresce apenas a lista

            btn.style.display = "block";
        }else{
            window.alert("Este arquivo não é uma imagem compatível");
        }
    })
    return input;
}



/**
 * Atualiza a imagem de capa da obra,
 * exibindo a pré-visualização no elemento figure.
 */
function imgCapaCompleta(input, figure, refImagem){
    input.addEventListener("change", (e)=>{
        const file = e.target.files[0]; 
        if(file && file.type.startsWith("image/")){
            refImagem = file;
            let img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            img.alt = file.name;

            figure.innerHTML = "";
            figure.appendChild(img);
        }else{
            window.alert("Este arquivo não é uma imagem compatível");
        }
    })
}

/**
 * Cria um input do tipo file para seleção de imagens.
 */
function scaner(){
    let input = document.createElement("input");
    input.classList = "scanner";
    input.type = "file";
    input.accept="image/*";
    input.style.padding = "10px"
    return input;
}

/**
 * Cria a estrutura de pré-visualização da capa,
 * retornando a div e o elemento figure.
 */
function addFigure(){
    let div = document.createElement("div");

    div.id = "capa-preview"

    let h1 = document.createElement("h1");
    h1.innerText = "pré visualização"

    let figure = document.createElement("figure");
    figure.style.backgroundImage = "url('../icones/image.svg')";

    div.appendChild(h1);
    div.appendChild(figure);

    let dados = {
        div: div,
        figure: figure
    }
    return dados;
}
