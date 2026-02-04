const simbolos = ["🍒", "🍋", "🔔", "⭐", "💎"];

function girar() {
    const r1 = document.getElementById("s1");
    const r2 = document.getElementById("s2");
    const r3 = document.getElementById("s3");
    const resultado = document.getElementById("resultado");

    resultado.textContent = "";
    let giros = 20;
    let contador = 0;

    const animacao = setInterval(() => {
        r1.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        r2.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        r3.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

        contador++;

        if (contador >= giros) {
            clearInterval(animacao);

            if (
                r1.textContent === r2.textContent &&
                r2.textContent === r3.textContent
            ) {
                resultado.textContent = "🎉 VOCÊ GANHOU!";
            } else {
                resultado.textContent = "😢 Tente novamente!";
            }
        }
    }, 100);
}