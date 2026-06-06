// Serverless Vercel function to fetch Articles from Notion database
// or fallback to premium mock data if Notion configs are missing
const NOTION_TOKEN = process.env.VITE_NOTION_TOKEN || process.env.NOTION_TOKEN;
const DATABASE_ID = process.env.VITE_NOTION_DATABASE_ARTICLES || process.env.NOTION_DATABASE_ARTICLES;

// Consistent fallbacks embedded within the API layer
const fallbackArticles = [
  {
    id: "art_1",
    titre: "La Silhouette Neo-Tailoring : Redéfinir la Couture Masculine",
    slug: "silhouette-neo-tailoring-masculine-afrofuturiste",
    categorie: "Style",
    image_couverture: "/src/assets/images/noir_atelier_hero_1780656254664.png",
    date_publication: "2026-06-01",
    extrait: "Comment les drapés ancestraux s'unissent à des coupes géométriques modernes pour façonner l'armure de l'homme moderne.",
    statut: "publie",
    produits: ["prod_1"],
    temps_lecture: "5 min",
    auteur: {
      nom: "Kofi Adebayo",
      role: "Directeur de Création",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `L'afrofuturisme n'est pas seulement une projection imaginaire ; c'est un langage matériel. Aujourd'hui, le vestiaire masculin transcende la dualité classique du costume occidental. Chez Noir Atelier, nous observons la convergence entre la rigueur géométrique et la fluidité des drapés d'Afrique de l'Ouest.

### L'Origine de la Ligne
Le *Neo-Tailoring* s'articule autour de volumes audacieux. Finis les revers étriqués et les silhouettes étouffantes. La veste de costume moderne est déconstruite, asymétrique, souvent ceinturée à la taille par une bande de cuir ou des sangles de nylon high-tech rappelant l'utilitarisme nomade.

> "Nous redéfinissons le costume non pas comme un uniforme de conformisme, mais comme une œuvre architecturale en mouvement."

### Les Matières Étoiles
Ce métissage stylistique s'épanouit à travers des mélanges de lin brut, de brocard texturé à motifs sub-sahariens discrets, et d'inserts en métaux brossés rutilants. Les coloris se concentrent sur la profondeur : vert sauge profond, noir d'encre absolu et reflets d'or bruni comme rappel de nos origines royales.`
  },
  {
    id: "art_2",
    titre: "L'Or Brut & Le Bronze : Parures Masculines d'Avant-Garde",
    slug: "or-brut-bronze-parures-masculines",
    categorie: "Accessoires",
    image_couverture: "/src/assets/images/noir_atelier_accessory_1780656271420.png",
    date_publication: "2026-05-24",
    extrait: "Du talisman traditionnel aux structures minimalistes chromées. Décryptage du renouveau de l'orfèvrerie masculine.",
    statut: "publie",
    produits: ["prod_3", "prod_5"],
    temps_lecture: "4 min",
    auteur: {
      nom: "Tariq El-Amin",
      role: "Rédacteur Joaillerie",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Pendant trop longtemps, l'orfèvrerie masculine s'est cantonnée à de simples gourmettes chromées et des alliances discrètes. La révolution afrofuturiste balaye ces restrictions pour remettre au cœur de la tenue la parure comme affirmation d'autorité et de spiritualité moderne.

### Le Sacre du Bronze
Le bronze brut séduit par sa capacité à s'oxyder au contact du porteur, enregistrant l'histoire de ses voyages physiques et intérieurs. Nos sélections mettent en avant des formes monolithiques, inspirées des sculptures de l'ancien Royaume de Bénin, mais épurées selon un minimalisme digne d'une métropole du 21e siècle.

### Métallurgie Conceptuelle
Les bagues se parent de surfaces martelées et les bracelets d'embouts sculpturaux rappelant des interfaces numériques ancestrales. Le bijou ne complète plus le vêtement, il en dessine le rythme.`
  },
  {
    id: "art_3",
    titre: "Grooming Alchimique : Les Essences Spirituelles du Sahel",
    slug: "grooming-alchimique-essences-sahel",
    categorie: "Grooming",
    image_couverture: "/src/assets/images/noir_atelier_grooming_1780656286666.png",
    date_publication: "2026-05-18",
    extrait: "Prendre soin de son corps et de sa barbe comme un rituel sacré. Entre herboristerie traditionnelle et science cosmique.",
    statut: "publie",
    produits: ["prod_4"],
    temps_lecture: "3 min",
    auteur: {
      nom: "Zola Nkosana",
      role: "Expert Grooming & Aromas",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Le grooming chez l'homme afro-futuriste n'est pas une coquetterie de surface, c'est une alchimie quotidienne. Dans un contexte urbain international, la peau et la barbe font face aux agressions environnementales. La réponse réside dans la sagesse botanique sahélienne couplée à des protocoles de précision.

### Le Karité Cosmique
Loin des crèmes industrielles saturées d'additifs artificiels, les essences naturelles de vétiver noir, de bois de santal de l'Océan Indien et d'huile concentrée de nigelle d'Égypte forment le triptyque aromatique idéal. Elles stimulent aussi bien l'hydratation de l'épiderme que l'esprit créatif du citadin migrateur.

### Parfum comme Signature Stellaire
Votre sillage précède votre présence. Les nouvelles nuances d'odeur de la saison marient agréablement l'oliban fumé, le gousse de vanille de Madagascar macérée et un soupçon métallique de feuille de violette. Une empreinte mystique, ténébreuse et chaleureuse qui incarne l'attitude Noir Atelier.`
  },
  {
    id: "art_4",
    titre: "La Cité Silencieuse : Nomadisme et Architecture Circulaire",
    slug: "cite-silencieuse-nomadisme-architecture-africaine",
    categorie: "Culture",
    image_couverture: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    date_publication: "2026-05-10",
    extrait: "Exploration des métropoles de demain où l'habit s'harmonise avec l'espace architectural et la préservation écologique.",
    statut: "publie",
    produits: ["prod_1", "prod_2"],
    temps_lecture: "6 min",
    auteur: {
      nom: "Kofi Adebayo",
      role: "Directeur de Création",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Comment concevons-nous notre place dans l'espace physique ? L'afrofuturisme combine de manière unique les formes géométriques sacrées de l'architecture traditionnelle (comme les villages fractals Camerounais) avec les impératifs contemporains d'autosuffisance ou d'autoconsommation.

### Vêtir l'Habitation, Habiter le Vêtement
Dans cette perspective globale, notre habillement devient notre premier abri portable. Le vestiaire réagit intelligemment aux fluctuations de température, alliant isolation hermétique avec des membranes respirantes d'origine végétale. Nous marchons dans la ville vêtus d'habits éco-conçus dont chaque fibre respecte le cycle circulaire de la nature.

Une poésie en action pour l'homme de demain.`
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

  const { slug, id } = req.query;

  // Serve mock data if Notion configs are missing
  if (!NOTION_TOKEN || NOTION_TOKEN === "MY_NOTION_TOKEN" || !DATABASE_ID) {
    if (slug) {
      const art = fallbackArticles.find(a => a.slug === slug);
      if (art) return res.status(200).json(art);
      return res.status(404).json({ error: "Article not found" });
    }
    if (id) {
      const art = fallbackArticles.find(a => a.id === id);
      if (art) return res.status(200).json(art);
      return res.status(404).json({ error: "Article not found" });
    }
    return res.status(200).json({ count: fallbackArticles.length, data: fallbackArticles, is_notion: false });
  }

  try {
    const fetch = (await import('node-fetch')).default || global.fetch;
    let actualDatabaseId = DATABASE_ID;
    let notionUrl = `https://api.notion.com/v1/databases/${actualDatabaseId}/query`;

    const payload = {
      filter: {
        property: "statut",
        select: {
          equals: "publie"
        }
      }
    };

    let response = await fetch(notionUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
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
                },
                body: JSON.stringify(payload)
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
        console.warn("Notion API query returned error status:", response.status, finalErrorText);
        throw new Error(`Notion replied with ${response.status}`);
      }
    }

    const json = await response.json();
    
    // Parse Notion properties into unified Article schema
    // Propriétés de la base Articles : titre, slug, categorie, image_couverture, date_publication, extrait, statut, produits (relation)
    const articles = json.results.map(page => {
      const props = page.properties;
      
      const titreVal = props.titre?.title?.[0]?.plain_text || 
                       props.Title?.title?.[0]?.plain_text || 
                       "Titre d'article";
                       
      const slugVal = props.slug?.rich_text?.[0]?.plain_text || 
                      props.Slug?.rich_text?.[0]?.plain_text || 
                      `article-${page.id}`;
                      
      const categorieVal = props.categorie?.select?.name || 
                           props.Categorie?.select?.name || 
                           "Style";
                           
      const imageCouvertureVal = props.image_couverture?.url || 
                                 props.image_couverture?.files?.[0]?.file?.url || 
                                 props.image_couverture?.files?.[0]?.external?.url || 
                                 "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop";
                                 
      const datePublicationVal = props.date_publication?.date?.start || 
                                 props.date_publication?.created_time || 
                                 new Date().toISOString().split('T')[0];
                                 
      const extraitVal = props.extrait?.rich_text?.[0]?.plain_text || 
                         props.Extrait?.rich_text?.[0]?.plain_text || 
                         "Excellence et vision afrofuturiste...";
                         
      const statutVal = props.statut?.select?.name || "publie";
      
      const produitsRelation = props.produits?.relation?.map(r => r.id) || [];

      // Try to parse rich text/markdown body from page description/content if possible or return a robust story text
      const contenuText = props.contenu?.rich_text?.map(x => x.plain_text).join('\n') || 
                          "Cette création explore les limites stylistiques africaines contemporaines. Pour Noir Atelier, chaque ligne, chaque détail architectural et chaque couture constitue l'expression d'un mouvement d'émancipation esthétique.";

      return {
        id: page.id,
        titre: titreVal,
        slug: slugVal,
        categorie: categorieVal,
        image_couverture: imageCouvertureVal,
        date_publication: datePublicationVal,
        extrait: extraitVal,
        statut: statutVal,
        produits: produitsRelation,
        temps_lecture: "5 min",
        auteur: {
          nom: "Kofi Adebayo",
          role: "Directeur de Création",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
        },
        contenu: contenuText
      };
    });

    if (slug) {
      const art = articles.find(a => a.slug === slug);
      if (art) return res.status(200).json(art);
      return res.status(404).json({ error: "Article not found in Notion database" });
    }
    
    if (id) {
      const art = articles.find(a => a.id === id);
      if (art) return res.status(200).json(art);
      return res.status(404).json({ error: "Article not found in Notion database" });
    }

    return res.status(200).json({ count: articles.length, data: articles, is_notion: true });

  } catch (error) {
    console.warn("Using local articles fallback due to Notion communication error:", error.message);
    // Serve fallback
    if (slug) {
      const art = fallbackArticles.find(a => a.slug === slug);
      if (art) return res.status(200).json(art);
      return res.status(404).json({ error: "Article not found" });
    }
    return res.status(200).json({ count: fallbackArticles.length, data: fallbackArticles, is_notion: false, error: error.message });
  }
}
