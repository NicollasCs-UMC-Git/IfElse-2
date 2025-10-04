function loguin () {

    var user = document.getElementById("nome").value;
    var senha = document.getElementById("senha").value;

     if (user == "Nicollas" && senha == "Cavalcante123") {
        window.location.href = "aprovado.html"
    }

    else {
        resultado.innerHTML = "Credenciais invalidas";
    }
}
