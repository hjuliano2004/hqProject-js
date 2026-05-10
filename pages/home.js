import { home, renderRoot } from "../index.js";
import { listaObras } from "../main.js";
import { renderPagina } from "./pagina.js";

export function renderHome(){

	document.title = "home";

	let paginacao = document.createElement("section");
	paginacao.id = "paginacao";
		

	for(let i=0;i<listaObras.length;i++){

		let div = renderObra(listaObras[i]);
		paginacao.appendChild(div);
	}

		renderRoot(paginacao);
}

export function homeBtn(){

	home.addEventListener("click", ()=>{
		renderHome();
	})
};


let id = 0;
export function estrutura(){//função de improviso
	id++;
	return{
		id: id,
		img: "https://th.bing.com/th/id/R.fbd4440897248987078e4dd2a43b2112?rik=jZd2YtOUBDqHkw&pid=ImgRaw&r=0",
		autor: "Nekki",
		titulo: `Shadow figth 2: ato ${id}`,
		historia: []
	}
}
/*
function renderObra(capa){

	let div = document.createElement("div");
	div.className = "capa";

	let figure = document.createElement("figure");
	div.appendChild(figure);

	let img = document.createElement("img");
	img.src = capa.img;
	figure.appendChild(img);

	return div;
}*/

function renderObra(capa) { //apenas a capa da obra 
  let div = document.createElement("div");
  div.classList.add("capa");
  div.id = capa.id;

  let figure = document.createElement("figure");
  div.appendChild(figure);

  let img = document.createElement("img");
  img.src = capa.img;
  img.alt = capa.titulo || "Capa da obra";
  figure.appendChild(img);

  let figcaption = document.createElement("figcaption");

  let h3 = document.createElement("h3");
  h3.innerText = capa.titulo;

  let pAutor = document.createElement("p");
  pAutor.innerText = capa.autor;


  figcaption.appendChild(h3);
  figcaption.appendChild(pAutor);



  figure.appendChild(figcaption);

  div.addEventListener("click", ()=>{
	renderPagina(capa);
  })

  return div;
}