function verificar() {
    const clave = document.getElementById("clave").value;
    const error = document.getElementById("error");
    const musica = document.getElementById("musica");

    if (clave === "22/06/2023") {
        document.getElementById("candado").style.display = "none";
        document.getElementById("contenido").style.display = "flex";

        musica.play(); // 🎵 MÚSICA AQUÍ
        iniciarCorazones();
    } else {
        error.textContent = "Esa no es nuestra fecha 💔";
    }
}

/* FORMATO AUTOMÁTICO DE FECHA */
document.getElementById("clave").addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    if (valor.length >= 3 && valor.length <= 4) {
        valor = valor.slice(0, 2) + "/" + valor.slice(2);
    } else if (valor.length >= 5) {
        valor = valor.slice(0, 2) + "/" + valor.slice(2, 4) + "/" + valor.slice(4, 8);
    }

    e.target.value = valor;
});

/* TEXTO AMOR CON FRASES */
function mostrarTeAmo() {
    const frases = [
        "LO AMO MUCHOOOOTOTOTOTOTOTTE",
        "NUNCA OLVIDE QUE ESTA NIÑA LO AMO Y LO AMA",
        "ESTOY MUY ORGULLOSA DE USTED",
        "MI BEBE",
        "MI AMOR HASTA NUNCA"
    ];

    let fraseIndex = 0;
    let letraIndex = 0;
    const salida = document.getElementById("teamo");

    salida.textContent = "";
    salida.classList.add("activo");

    setInterval(() => {
        if (letraIndex < frases[fraseIndex].length) {
            salida.textContent += frases[fraseIndex][letraIndex];
            letraIndex++;
        } else {
            setTimeout(() => {
                salida.textContent = "";
                letraIndex = 0;
                fraseIndex = (fraseIndex + 1) % frases.length;
            }, 1800);
        }
    }, 120);
}


/* CORAZONES */
function iniciarCorazones() {
    setInterval(() => {
        const corazon = document.createElement("div");
        corazon.textContent = "🤎";
        corazon.style.position = "fixed";
        corazon.style.top = "-20px";
        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.fontSize = "20px";
        corazon.style.animation = "caer 6s linear forwards";
        document.body.appendChild(corazon);

        setTimeout(() => corazon.remove(), 6000);
    }, 300);
}

/* ANIMACIÓN */
const style = document.createElement("style");
style.innerHTML = `
@keyframes caer {
    to {
        transform: translateY(110vh);
        opacity: 0;
    }
}`;
document.head.appendChild(style);
