// Serverless Vercel function to fetch Products from Notion database
// or fallback to premium mock data if Notion configs are missing
const NOTION_TOKEN = process.env.VITE_NOTION_TOKEN || process.env.NOTION_TOKEN;
const DATABASE_ID = process.env.VITE_NOTION_DATABASE_PRODUITS || process.env.NOTION_DATABASE_PRODUITS;

const fallbackProducts = [
  {
    id: "prod_1",
    produit_nom: "Trench Asymétrique 'Neo-Dynasty' Noir",
    produit_lien: "https://www.amazon.fr/s?k=trench+noir+homme+style+minimaliste+slim&tag=noiratelier-21",
    produit_prix: "289 €",
    produit_image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1", "art_4"]
  },
  {
    id: "prod_2",
    produit_nom: "Bottes de Combat 'Nomad-Tech'",
    produit_lien: "https://www.amazon.fr/s?k=bottes+tactiques+cuir+premium+homme&tag=noiratelier-21",
    produit_prix: "195 €",
    produit_image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_4"]
  },
  {
    id: "prod_3",
    produit_nom: "Collier Plastron Sculptural Bronze",
    produit_lien: "https://www.amazon.fr/s?k=collier+bronze+minimaliste+afrique+unisexe&tag=noiratelier-21",
    produit_prix: "115 €",
    produit_image: "/src/assets/images/noir_atelier_accessory_1780656271420.png",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_4",
    produit_nom: "Eau de Parfum 'Masaï-Lumière' (50ml)",
    produit_lien: "https://www.amazon.fr/s?k=parfum+premium+homme+boise+epice&tag=noiratelier-21",
    produit_prix: "85 €",
    produit_image: "/src/assets/images/noir_atelier_grooming_1780656286666.png",
    articles_lies: ["art_3"]
  },
  {
    id: "prod_5",
    produit_nom: "Sifflet de Parure en Laiton Brossé",
    produit_lien: "https://www.amazon.fr/s?k=pendentif+laiton+geometrique+homme&tag=noiratelier-21",
    produit_prix: "65 €",
    produit_image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_6",
    produit_nom: "Pantalons Plissés 'Sirocco' Ébène",
    produit_lien: "https://www.amazon.fr/s?k=pantalon+plisse+homme+coupe+large+noir&tag=noiratelier-21",
    produit_prix: "165 €",
    produit_image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1"]
  },
  {
    id: "prod_7",
    produit_nom: "Manchette Sculptée d'Obsidienne",
    produit_lien: "https://www.amazon.fr/s?k=bracelet+manchette+homme+pierre+onyx+noir&tag=noiratelier-21",
    produit_prix: "130 €",
    produit_image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_8",
    produit_nom: "Kimono Drapé 'Sahara-Midnight'",
    produit_lien: "https://www.amazon.fr/s?k=veste+kimono+lin+noir+homme+coupe+loose&tag=noiratelier-21",
    produit_prix: "210 €",
    produit_image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1", "art_3"]
  }
];

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { id } = req.query;

  // Serve mock data if Notion configs are missing
  if (!NOTION_TOKEN || NOTION_TOKEN === "MY_NOTION_TOKEN" || !DATABASE_ID) {
    if (id) {
      const prod = fallbackProducts.find(p => p.id === id);
      if (prod) return res.status(200).json(prod);
      return res.status(404).json({ error: "Product not found" });
    }
    return res.status(200).json({ count: fallbackProducts.length, data: fallbackProducts, is_notion: false });
  }

  try {
    const fetch = (await import('node-fetch')).default || global.fetch;
    let actualDatabaseId = DATABASE_ID;
    let notionUrl = `https://api.notion.com/v1/databases/${actualDatabaseId}/query`;

    let response = await fetch(notionUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      // Auto-resolution if the ID points to a page instead of a database
      if (response.status === 400 && errorText.includes("is a page, not a database")) {
        console.warn(`Database ID '${DATABASE_ID}' is a page. Attempting to resolve child database...`);
        try {
          const childrenResponse = await fetch(`https://api.notion.com/v1/blocks/${DATABASE_ID}/children`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${NOTION_TOKEN}`,
              'Notion-Version': '2022-06-28'
            }
          });
          if (childrenResponse.ok) {
            const childrenData = await childrenResponse.json();
            const childDb = childrenData.results?.find(block => block.type === 'child_database');
            if (childDb) {
              actualDatabaseId = childDb.id;
              console.log(`Successfully found child database ID '${actualDatabaseId}' inside parent page. Retrying query...`);
              
              notionUrl = `https://api.notion.com/v1/databases/${actualDatabaseId}/query`;
              response = await fetch(notionUrl, {
                method: 'POST',
                headers: {
                  'Authorization': `Bearer ${NOTION_TOKEN}`,
                  'Notion-Version': '2022-06-28',
                  'Content-Type': 'application/json'
                }
              });
            }
          }
        } catch (resolveErr) {
          console.warn("Could not retrieve block children to resolve child database:", resolveErr.message);
        }
      }

      // If still not ok, fail gracefully to fallback mode
      if (!response.ok) {
        const finalErrorText = await response.text();
        console.warn("Notion API Products Error:", response.status, finalErrorText);
        throw new Error(`Notion Product query failed with ${response.status}`);
      }
    }

    const json = await response.json();

    // Map Notion properties into custom schema
    // Propriétés de la base Produits : produit_nom, produit_lien, produit_prix, produit_image, articles_liés (relation)
    const products = json.results.map(page => {
      const props = page.properties;

      const nomVal = props.produit_nom?.title?.[0]?.plain_text || 
                     props.Title?.title?.[0]?.plain_text || 
                     "Produit Noir Atelier";

      const lienVal = props.produit_lien?.url || 
                      "https://www.amazon.fr/s?k=afrofuturistic+male+accessories&tag=noiratelier-21";

      const prixVal = props.produit_prix?.rich_text?.[0]?.plain_text || 
                      props.produit_prix?.number?.toString() || 
                      "Prix sur demande";

      const imageVal = props.produit_image?.url || 
                       props.produit_image?.files?.[0]?.file?.url || 
                       props.produit_image?.files?.[0]?.external?.url || 
                       "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop";

      const articlesLiesRelation = props.articles_lies?.relation?.map(r => r.id) || 
                                   props.articles_liés?.relation?.map(r => r.id) || [];

      return {
        id: page.id,
        produit_nom: nomVal,
        produit_lien: lienVal,
        produit_prix: prixVal,
        produit_image: imageVal,
        articles_lies: articlesLiesRelation
      };
    });

    if (id) {
      const prod = products.find(p => p.id === id);
      if (prod) return res.status(200).json(prod);
      return res.status(404).json({ error: "Product not found inside Notion database" });
    }

    return res.status(200).json({ count: products.length, data: products, is_notion: true });

  } catch (error) {
    console.warn("Using local products fallback due to Notion error:", error.message);
    if (id) {
      const prod = fallbackProducts.find(p => p.id === id);
      if (prod) return res.status(200).json(prod);
      return res.status(404).json({ error: "Product not found" });
    }
    return res.status(200).json({ count: fallbackProducts.length, data: fallbackProducts, is_notion: false, error: error.message });
  }
}
