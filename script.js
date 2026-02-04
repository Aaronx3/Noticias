const contenedor = document.getElementById("noticias");

const API_KEY = "205518bc477d22d9416ffd2cfd3d1f28";
const URL = `https://gnews.io/api/v4/top-headlines?lang=es&max=5&apikey=${API_KEY}`;

function cargarNoticias() {
    contenedor.innerHTML = "Cargando noticias...";

    fetch(URL)
        .then(respuesta => respuesta.json())
        .then(datos => {

            contenedor.innerHTML = "";

            if (datos.articles.length === 0) {
                contenedor.innerHTML = "No hay noticias disponibles.";
                return;
            }

            datos.articles.forEach(noticia => {
                const div = document.createElement("div");
                div.className = "noticia";

                div.innerHTML = `
                    <a href="${noticia.url}" target="_blank">
                        ${noticia.title}
                    </a>
                    <p>${noticia.description || "Sin descripción."}</p>
                `;

                contenedor.appendChild(div);
            });
        })
        .catch(error => {
            contenedor.innerHTML = "Error al cargar noticias.";
            console.error(error);
        });
}


cargarNoticias();