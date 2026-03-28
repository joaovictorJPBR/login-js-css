function cadastrar() {
    let user = document.getElementById("user").value;
    let senha = document.getElementById("senha").value;

    if(user === "" || senha === ""){
        alert("Preencha todos os campos");
        return;
    }
    // pega lista existente ou cria nova
    let usuarios = JSON.parse(localStorage.getItem("usuarios"))||[];

    // adiciona novo usuario
    usuarios.push({user: user, senha: senha});

    // salva de volta
    localStorage.setItem("usuarios",JSON.stringify(usuarios));

    alert ('usuario cadastrado');
}
function logar(){
    let user = document.getElementById("user").value;
    let senha = document.getElementById("senha").value;
    let msg = document.getElementById("msg");

    let usuarios = JSON.parse(localStorage.getItem("usuarios"))|| [];

    let encontrado = false;

    for(let i = 0;i< usuarios.length; i++){
        if(user === usuarios[i].user && senha === usuarios[i].senha){
            encontrado = true;
            break;
        }
    }

    if(encontrado){
        msg.innerText="login correto";
        msg.style.color = "green";
}   else{
        msg.innerText = "login errado";
        msg.style.color = "red";
}
}