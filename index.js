let root = document.getElementById("root");
export let home = document.getElementById("home");
export let edicao = document.getElementById("edicao");
export let novo = document.getElementById("novo");
export let cadastro = document.getElementById("cadastro");

export function renderRoot(conteudo){
	root.innerText = "";
	root.appendChild(conteudo);
}