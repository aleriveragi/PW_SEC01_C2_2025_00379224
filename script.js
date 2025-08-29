document.addEventListener("DOMContentLoaded", () => {

  const btnLayout = document.getElementById("btn-layout");
  const btnTitle = document.getElementById("btn-title");
  const btnDesc = document.getElementById("btn-desc");
  const btnImg = document.getElementById("btn-img");


  const contenidoLibro = document.getElementById("contenido-libro");
  const pageTitle = document.getElementById("page-title");
  const subtituloDesc = document.getElementById("subtitulo-descripcion");
  const bloqueDesc = document.querySelector(".description-book");
  const datosLibro = document.getElementById("datos-libro");


  btnLayout.addEventListener("click", () => {

    const actual = contenidoLibro.style.columnCount || getComputedStyle(contenidoLibro).columnCount;
    const nuevo = Number(actual) > 1 ? 1 : 2;
    contenidoLibro.style.columnCount = String(nuevo);
  });


  btnTitle.addEventListener("click", () => {
    const a = "HTML & CSS: Curso practico";
    const b = "HTML & CSS: Curso práctico avanzado";
    pageTitle.textContent = pageTitle.textContent.trim() === b ? a : b;
  });


  btnDesc.addEventListener("click", () => {

    const usandoTemaA = bloqueDesc.dataset.tema === "a";
    if (usandoTemaA) {

      subtituloDesc.style.color = "black";
      bloqueDesc.style.color = "black";
      bloqueDesc.dataset.tema = "b";
    } else {

      subtituloDesc.style.color = "orange";
      bloqueDesc.style.color = "orange";
      bloqueDesc.dataset.tema = "a";
    }
  });


  btnImg.addEventListener("click", () => {

    const imgExistente = datosLibro.querySelector("img[data-auto='true']");

    if (!imgExistente) {
      const figure = document.createElement("figure");
      figure.style.marginTop = "16px";
      figure.style.display = "flex";
      figure.style.justifyContent = "center";

      const img = document.createElement("img");
      img.src = "https://images.seeklogo.com/logo-png/3/1/club-deportivo-fas-logo-png_seeklogo-31986.png";
      img.alt = "Imagen del libro";
      img.width = 500;
      img.style.maxWidth = "100%";
      img.style.borderRadius = "8px";
      img.style.boxShadow = "0 4px 16px rgba(0,0,0,.15)";
      img.setAttribute("data-auto", "true");

      figure.appendChild(img);
      datosLibro.appendChild(figure);
    }
  });

});