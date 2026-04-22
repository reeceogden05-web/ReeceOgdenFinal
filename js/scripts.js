/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
window.addEventListener("DOMContentLoaded", () => {
  const projectMapModal = document.getElementById("projectMapModal");
  const projectMapModalImage = document.getElementById("projectMapModalImage");

  if (projectMapModal && projectMapModalImage) {
    projectMapModal.addEventListener("show.bs.modal", (event) => {
      const trigger = event.relatedTarget;
      if (!trigger) return;

      const mapSrc = trigger.getAttribute("data-map-src");
      const mapAlt = trigger.getAttribute("data-map-alt") || "Expanded resort trail map";

      projectMapModalImage.src = mapSrc || "";
      projectMapModalImage.alt = mapAlt;
    });

    projectMapModal.addEventListener("hidden.bs.modal", () => {
      projectMapModalImage.src = "";
      projectMapModalImage.alt = "";
    });
  }

});
