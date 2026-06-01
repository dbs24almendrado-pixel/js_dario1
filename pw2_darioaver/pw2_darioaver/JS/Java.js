
document.addEventListener("DOMContentLoaded", () => {

    // --- NOTIFICACIÓN DÍA ---
    const noti = document.getElementById("notificacion-dia");
    if (noti) {
        const hora = new Date().getHours();
        let mensaje = "";

        if (hora >= 6 && hora < 12) {
            mensaje = "🌅 ¡Buenos días! ¿Listo para aprender sobre dinosaurios?";
        } else if (hora >= 12 && hora < 18) {
            mensaje = "🌞 ¡Buenas tardes! DINOWIKI te acompaña en tu aventura prehistórica.";
        } else {
            mensaje = "🌙 ¡Buenas noches! Explora DINOWIKI antes de descansar.";
        }

        noti.textContent = mensaje;

        setTimeout(() => noti.classList.add("mostrar"), 500);
        setTimeout(() => noti.classList.remove("mostrar"), 6500);
    }


    // --- RELOJ ---
    function actualizarReloj() {
        const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
        const meses = ['enero','febrero','marzo','abril','mayo','junio',
                       'julio','agosto','septiembre','octubre','noviembre','diciembre'];
        const ahora = new Date();
        const h = String(ahora.getHours()).padStart(2, '0');
        const m = String(ahora.getMinutes()).padStart(2, '0');
        const s = String(ahora.getSeconds()).padStart(2, '0');

        const hh = document.getElementById('hh');
        const mm = document.getElementById('mm');
        const ss = document.getElementById('ss');
        const fecha = document.getElementById('clock-date');

        if (hh) hh.textContent = h;
        if (mm) mm.textContent = m;
        if (ss) ss.textContent = s;
        if (fecha) fecha.textContent =
            `${dias[ahora.getDay()]}, ${ahora.getDate()} de ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}`;
    }

    actualizarReloj();
    setInterval(actualizarReloj, 1000);


    // --- CARRUSEL ---
    const imgEl = document.getElementById("imagen-carrusel");
    if (imgEl) {
        const imagenes = [
            "imagenes/ptera1.jpg",
            "imagenes/rex.jpg",
            "imagenes/trike.jpg",
            "imagenes/sauro.jpg"
        ];

        let indice = 0;

        function pasarImagenes() {
            indice = (indice + 1) % imagenes.length;
            imgEl.src = imagenes[indice];
            setTimeout(pasarImagenes, 1000);
        }

        setTimeout(pasarImagenes, 1000);
    }


    // --- CONTADOR DE VISITAS ---
    const contador = document.getElementById("contador-visitas");
    if (contador) {
        let visitas = parseInt(localStorage.getItem("visitas_dinowiki")) || 0;
        visitas++;
        localStorage.setItem("visitas_dinowiki", visitas);
        contador.textContent = "Has visitado esta página " + visitas + " veces.";
    }

});

// --- FORMULARIO DE REGISTRO ---
const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
    formRegistro.addEventListener("submit", function(e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const pass = document.getElementById("password").value;
        const pass2 = document.getElementById("password2").value;
        const errorMsg = document.getElementById("error-msg");

        if (nombre === "") {
            errorMsg.textContent = "Por favor, introduce tu nombre.";
            errorMsg.style.display = "block";
            return;
        }

        if (pass.length < 6) {
            errorMsg.textContent = "La contraseña debe tener al menos 6 caracteres.";
            errorMsg.style.display = "block";
            return;
        }

        if (pass !== pass2) {
            errorMsg.textContent = "Las contraseñas no coinciden.";
            errorMsg.style.display = "block";
            return;
        }

        // Todo correcto → redirigir
        window.location.href = "dentro_de.html";
    });
}
