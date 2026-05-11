document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;
    let status = document.getElementById("status");

    if (nome === "" || email === "" || mensagem === "") {
        status.innerHTML = "⚠️ Preencha todos os campos!";
        status.style.color = "red";
    } else {
        status.innerHTML = "✔️ Mensagem enviada com sucesso (simulado)!";
        status.style.color = "green";

        document.getElementById("formContato").reset();
    }
});