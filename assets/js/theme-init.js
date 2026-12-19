/* Initialisation commune du thème Erlen.
   Les pages conservent leurs commandes et fonctions de bascule propres. */
(() => {
  try {
    if (localStorage.getItem("erlen-theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch (error) {
    // Le site reste utilisable si le stockage local est indisponible.
  }
})();