//import { animacao } from "./animacao.js";
//import { pagina} from "./index.js";
import { btnCadastro, cadastrar } from "./pages/cadastro.js";
import { estrutura, homeBtn, renderHome } from "./pages/home.js";
import { novoBtn, renderNovo } from "./pages/novo.js";
import { renderPagina } from "./pages/pagina.js";
import { framesPersonagem } from "./sonic/sonic.js";

export let listaObras = [];


listaObras.push(estrutura());

listaObras.push(estrutura());

listaObras.push(estrutura());

renderHome();
homeBtn();
btnCadastro();
novoBtn();
renderNovo()
//cadastrar()



//   setInterval(()=>{ console.log(listaGifs) }, 2000)