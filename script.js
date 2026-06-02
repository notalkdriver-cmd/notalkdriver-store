document.addEventListener("DOMContentLoaded", () => {
    
    // Captura todos os títulos das seções que serão clicáveis no mobile
    const sections = document.querySelectorAll(".store-section");

    sections.forEach(section => {
        const title = section.querySelector(".section-title");

        title.addEventListener("click", () => {
            // Verifica se o dispositivo está no modo mobile (largura menor ou igual a 768px)
            if (window.innerWidth <= 768) {
                
                // Opcional: Se quiser o efeito "Sanfona" onde abrir uma fecha a outra,
                // desabele o comentário das linhas abaixo:
                /*
                sections.forEach(s => {
                    if (s !== section) s.classList.remove("active");
                });
                */

                // Alterna a classe 'active' na seção clicada
                section.classList.toggle("active");
            }
        });
    });
});