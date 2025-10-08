import "./styles.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("texto");
  const boton = document.getElementById("verificar");

  boton.addEventListener("click", () => {
    const textoOriginal = input.value.trim();

    if (textoOriginal === "") {
      alert("Por favor ingresa una palabra o frase.");
      return;
    }

    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/;
    if (!soloLetras.test(textoOriginal)) {
      alert(" No es un palíndromo, intenta de nuevo (solo se permiten letras).");
      return;
    }

    
    const textoLimpio = textoOriginal
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z]/g, ""); 

    const textoInvertido = textoLimpio.split("").reverse().join("");

    if (textoLimpio === textoInvertido) {
      alert("Es un palíndromo");
    } else {
      alert(" No es un palíndromo, intenta de nuevo");
    }
  });
});

