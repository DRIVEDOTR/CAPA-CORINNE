(() => {
  'use strict';
  const form = document.getElementById('dilution-form');
  const output = document.getElementById('dilution-result');
  const format = value => new Intl.NumberFormat('fr-FR', { maximumSignificantDigits: 6 }).format(value);
  form.addEventListener('input', () => { output.textContent = 'Validez les nouvelles valeurs pour refaire le calcul.'; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const { total, percent, oil, carrier } = CapaDilution.calculate(form.elements.volume.value, form.elements.concentration.value);
      output.textContent = `${format(oil)} mL d’huile essentielle + ${format(carrier)} mL de support pour ${format(total)} mL au total à ${format(percent)} % v/v. Valeurs arrondies ; mesure volumétrique nécessaire. Ce résultat ne valide ni la concentration ni l’usage.`;
    } catch (error) { output.textContent = error.message; }
  });
  document.getElementById('print-sheet').addEventListener('click', () => window.print());
})();
