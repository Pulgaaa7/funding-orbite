// Script de récupération automatique
async function fetchParadexFunding() {
  try {
    const response = await fetch('https://api.paradex.trade/v1/funding_rates');
    const data = await response.json();
    
    // On calcule l'APR moyen pour l'afficher sur ton site
    const rates = data.results.map(item => ({
      symbol: item.symbol,
      apr: (parseFloat(item.funding_rate) * 24 * 365 * 100).toFixed(2)
    }));

    console.log("Mise à jour réussie :", rates);
  } catch (error) {
    console.error("Erreur API :", error);
  }
}

// Le script se lance tout seul
fetchParadexFunding();
