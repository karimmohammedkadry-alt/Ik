(() => {
  const printButton = document.getElementById("cv-print-button");
  if (!printButton) return;
  printButton.addEventListener("click", () => window.print());
})();
