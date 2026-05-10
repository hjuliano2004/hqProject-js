import { cadastro, renderRoot } from "../index.js";
import { renderHome } from "./home.js";




export function cadastrar(){ //novo usuario
	document.title = "cadastro";

		let lacunas = [
		input("Nome: ", "text", "nome"),
		input("Nome de usuario: ", "text", "nomeUsuario"),
		input("Data de nascimento: ", "date", "dataNascimento"),
		input("Senha: ", "password", "password"),
		input("confirma senha: ", "password", "cPassword")
	];

	let form = document.createElement("form");

	for(let i=0;i<lacunas.length;i++){
		form.appendChild(lacunas[i]);
	}

	let btn = document.createElement("button");
	btn.innerText = "Enviar";

	form.appendChild(btn);

	form.addEventListener("submit", handleSubmit);

	let section = document.createElement("section");
	section.id = "cadastroForm";

	section.appendChild(form);

	renderRoot(section);
}

function handleSubmit(e){
	e.preventDefault();

	let nome = buscaInput("nome");
	let nomeUsuario = buscaInput("nomeUsuario");
	let dataNascimento = buscaInput("dataNascimento");
	let senha = buscaInput("password");
	let cSenha = buscaInput("cPassword");

	

	if(!validaNome(nome)){return}
	if(!validaNome(nomeUsuario)){return}
	if(!validaData(dataNascimento)){return}
	if(!validaSenhas(senha, cSenha)){return}


	window.alert("sucesso!")



	renderHome();
}

function validaNome(nome) {
  if (!nome.value) {
    nome.setCustomValidity("Preenchimento obrigatório!");
    nome.reportValidity();

	return false;
  } else if (nome.value.startsWith(" ")) {
    // remove espaços iniciais
    nome.value = nome.value.trimStart();
    nome.setCustomValidity(""); // limpa mensagem
  } else {
    nome.setCustomValidity(""); // válido
  }

  return true;
}


function validaData(data){

	let quebrado = data.value.split("-");
	let hoje = new Date();
	
	if((quebrado[0] - 0) > hoje.getFullYear()-18){

		data.setCustomValidity("somente maiores de 18");
		data.reportValidity();
		return false;
	}

	return true;
}


function validaSenhas(senha, senha2){

	if(senha.value.length < 6){
		senha.setCustomValidity("use pelo menos 6 digitos");
		senha.reportValidity();
		return false;
	}

	if((senha.value != senha2.value)){
		senha2.setCustomValidity("as senhas não combinam '_'");
		senha2.reportValidity();
		return false;
	}

	return true;
}




function input(labelText, type = "text", id = null) {

	if(!id){console.alert("id vazio")}
  // Cria o label
  const label = document.createElement("label");
  label.innerText = labelText;
  label.htmlForfor = id;

  // Cria o input
  const field = document.createElement("input");
  field.type = type;
  field.id = id;

  insertDate(field);

  insertValidity(field);

  // Cria o container
  const div = document.createElement("div");
  div.appendChild(label);
  div.appendChild(field);

  return div;
}

function insertDate(input){

	if(input.type == "date"){
		let data = new Date();

		data.setFullYear(data.getFullYear()-18)

		input.value = data.toISOString().split("T")[0];
	}
}

export function btnCadastro(){
	cadastro.addEventListener("click", ()=>{
		cadastrar();
	})
}

function limpaInput(e){
	e.target.setCustomValidity("");
}

function insertValidity(input){
	if(input.type == "text" || input.type == "password"){
		input.addEventListener("input", limpaInput);
	}
}

function buscaInput(id){
	return document.getElementById(id);
}