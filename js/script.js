document.getElementById("botaoEnviar").addEventListener("click", function (event) {
  event.preventDefault();
  validaFormulario();
});

function validaFormulario() {
  if (
    document.getElementById("nome").value !== "" &&
    document.getElementById("email").value !== "" &&
    document.getElementById("telefone").value !== ""
  ) {
    alert("Prontinho! Você receberá as novidades por email.");
  } else {
    alert("Por favor, preencha todos os campos.");
  }
}
