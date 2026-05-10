import { animacao } from "../animacao.js";
import {novo, renderRoot} from "../index.js";
import { framesPersonagem } from "../sonic/sonic.js";


/*
export function renderPagina(){

pagina.addEventListener("click", ()=>{

	document.title = "página"

	let paginacao = document.createElement("section");

  for(let i=0;i<listaGifs.length;i++){
	paginacao.appendChild(animacao(listaGifs[i].lista, listaGifs[i].proporcoes));
  }

  renderRoot(paginacao);

});

}*/


export function renderPagina(pagina){
	document.title = pagina.titulo

	buscaHistoria(pagina)

		let paginacao = document.createElement("section");

	for(let i=0;i<pagina.historia.length;i++){
	paginacao.appendChild(animacao(pagina.historia[i].lista, pagina.historia[i].proporcoes));
  }

  renderRoot(paginacao);
}


function buscaHistoria(pagina){
	if(pagina.historia.length == 0){
		pagina.historia.push({lista: framesPersonagem(), proporcoes: {width: "100px", height: '100px'}});
		pagina.historia.push({lista: framesPersonagem(), proporcoes: {width: "200px", height: '200px'}});
	}else{
		console.log("desnecessario correção");
	}
}