const { Client } = require('pg');

async function getAndSaveData() {
  // Connexion automatique grâce à ta variable DATABASE_URL
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log("Connecté à Postgres !");
    
    // Récupération des taux sur Paradex
    const response = await fetch('https://api.paradex.trade/v1/funding_rates');
    const data = await response.json();

    for (const item of data.results) {
      const apr = (parseFloat(item.funding_rate) * 24 * 365 * 100).toFixed(2);
      
      // Enregistrement dans ta table funding_history
      const query = 'INSERT INTO funding_history (symbol, apr_value) VALUES ($1, $2)';
      await client.query(query, [item.symbol, apr]);
    }

    console.log("Succès : Les données sont dans la base !");
  } catch (err) {
    console.error("Erreur :", err);
  } finally {
    await client.end();
  }
}

getAndSaveData();
