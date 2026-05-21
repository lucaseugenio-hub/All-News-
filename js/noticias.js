const campoPesquisa = document.getElementById("pesquisa");

campoPesquisa.addEventListener("keyup", function() {

    let texto = campoPesquisa.value.toLowerCase();

    let noticias = document.querySelectorAll("article");

    noticias.forEach(function(noticia) {

        let titulo = noticia.querySelector("h3").textContent.toLowerCase();

        if(titulo.includes(texto)) {
            noticia.style.display = "block";
        } else {
            noticia.style.display = "none";
        }

    });

});