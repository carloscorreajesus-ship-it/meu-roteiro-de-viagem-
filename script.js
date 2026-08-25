const botaoMensagem = document.getElementById("botaoMensagem");

botaoMensagem.addEventListener("click", function () {
    alert(
        "✈️ Que incrível!\n\n" +
        "Seu roteiro começa no Vaticano e termina em Israel.\n" +
        "Prepare as malas e aproveite a viagem! 🌍"
    );
});


const links = document.querySelectorAll(".links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Você acessou: " + link.textContent);
    });
});


window.addEventListener("scroll", function () {
    const cabecalho = document.querySelector(".cabecalho");

    if (window.scrollY > 50) {
        cabecalho.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.12)";
    } else {
        cabecalho.style.boxShadow = "0 2px 15px rgba(0, 0, 0, 0.08)";
    }
});