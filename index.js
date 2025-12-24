const { Client } = require('pg');

async function getAndSaveData() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log("Connecté à Postgres !");
    
    const response = await fetch('https://api.paradex.trade/v1/funding_rates');
    const data = await response.json();

    for (const item of data.results) {
      const apr = (parseFloat(item.funding_rate) * 24 * 365 * 100).toFixed(2);
      
      // C'EST ICI QU'ON UTILISE LE NOM AVEC LE TIRET
      const query = 'INSERT INTO "funding-history" (symbol, apr_value) VALUES ($1, $2)';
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
