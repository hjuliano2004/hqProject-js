
function tamanho(lista, proporcao){

  for(let i=0;i<lista.length;i++){
      lista[i].style.width = proporcao.width;
      lista[i].style.height = proporcao.height;
  }

  return lista

}

export function animacao(lista, proporcao, fps) {

  let vel = 1000 / fps;

  let i = 0;
  let figure = document.createElement("figure");
  let loop;

  lista = tamanho(lista, proporcao);


  figure.appendChild(lista[i]);

  if(lista.length == 1){
    return figure;
  }

  // inicia animação ao clicar no figure
  figure.addEventListener("click", () => {
	if (!loop) {
	  loop = setInterval(() => {
		figure.replaceChildren(lista[i]);
		i = (i + 1) % lista.length;

	  }, vel);
	}
  });

  // para animação ao clicar fora
document.addEventListener("click", (e) => {
  if (loop && !figure.contains(e.target)) {
    clearInterval(loop);
    loop = null;
  }
});

  return figure;
}



export function formaListaImg(imagens){//recebe lista de arquivos e retorna lista de elementos IMG

    let lista = [];

    for(let i=0;i<imagens.length;i++){

      let img = document.createElement("img");
            img.src = URL.createObjectURL(imagens[i]);
            img.alt = imagens[i].name;

            lista.push(img);
    }

    return lista;
}