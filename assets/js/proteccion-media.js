/* NEXUS FEST - Proteccion basica de imagenes y videos */

(function () {
    "use strict";

    // Evitar el menu contextual sobre imagenes y videos.
    document.addEventListener("contextmenu", function (event) {
        if (event.target.closest("img, video")) {
            event.preventDefault();
        }
    }, true);

    // Evitar arrastrar imagenes y videos.
    document.addEventListener("dragstart", function (event) {
        if (event.target.closest("img, video")) {
            event.preventDefault();
        }
    }, true);

    // Aplicar restricciones a los videos actuales y futuros.
    function protegerVideos(contenedor) {
        contenedor.querySelectorAll("video").forEach(function (video) {
            video.setAttribute("controlsList", "nodownload noplaybackrate");
            video.setAttribute("disablePictureInPicture", "");
            video.setAttribute("disableRemotePlayback", "");
        });

        if (contenedor.matches && contenedor.matches("video")) {
            contenedor.setAttribute("controlsList", "nodownload noplaybackrate");
            contenedor.setAttribute("disablePictureInPicture", "");
            contenedor.setAttribute("disableRemotePlayback", "");
        }
    }

    protegerVideos(document);

    // Detectar videos agregados dinamicamente.
    const observador = new MutationObserver(function (cambios) {
        cambios.forEach(function (cambio) {
            cambio.addedNodes.forEach(function (nodo) {
                if (nodo.nodeType === 1) {
                    protegerVideos(nodo);
                }
            });
        });
    });

    observador.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

})();
