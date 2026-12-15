// La recherche ne concerne que les analyses écrites dans cette page.
const filtre = document.querySelector('#filtre');
const fiches = document.querySelectorAll('.analyse');
const aucunResultat = document.querySelector('#aucun-resultat');
document.querySelector('#recherche').hidden = false;

function filtrerAnalyses() {
  const recherche = filtre.value.trim().toLowerCase();
  let total = 0;
  for (const fiche of fiches) {
    const titre = fiche.querySelector('header').textContent.toLowerCase();
    fiche.hidden = !titre.includes(recherche);
    if (!fiche.hidden) total++;
  }
  aucunResultat.hidden = total > 0;
}

filtre.addEventListener('input', filtrerAnalyses);
filtrerAnalyses();

// Les actualités RSS sont indépendantes des analyses.
function readXml(text) {
  const xml = new DOMParser().parseFromString(text, 'application/xml');
  return Array.from(xml.querySelectorAll('item'), item => ({
    title: item.querySelector('title')?.textContent,
    link: item.querySelector('link')?.textContent,
    pubDate: item.querySelector('pubDate')?.textContent
  }));
}

// Essayer le flux XML, puis sa version JSON si le navigateur bloque le premier accès.
async function loadFeed(source) {
  const url = source.href;
  const proxy = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url);
  for (const endpoint of [url, proxy]) {
    try {
      const response = await fetch(endpoint, {signal: AbortSignal.timeout(8000)});
      if (!response.ok) continue;
      const items = endpoint === url ? readXml(await response.text()) : (await response.json()).items;
      const valid = items.filter(item => item.title?.trim() && /^https?:\/\//i.test(item.link?.trim()));
      if (valid.length) {
        return valid.map(item => ({
          title: item.title.trim().replace(/\u2014/g, ' | '),
          link: item.link.trim(),
          type: source.dataset.feed,
          date: Date.parse(item.pubDate) || 0
        })).sort((a, b) => b.date - a.date);
      }
    } catch {
      // Un flux indisponible ne doit pas bloquer les autres sources.
    }
  }
  return [];
}

// Créer les liens avec textContent pour afficher les titres comme du texte.
function article(item) {
  const row = document.createElement('li');
  row.className = 'feed-item';
  const link = document.createElement('a');
  link.href = item.link;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = item.title;
  const meta = document.createElement('span');
  meta.className = 'feed-meta';
  if (item.date) meta.textContent = new Date(item.date).toLocaleDateString('fr-FR');
  if (item.type) {
    const badge = document.createElement('span');
    badge.className = 'feed-flag';
    badge.textContent = item.type;
    meta.append(badge);
  }
  row.append(link, meta);
  return row;
}

async function refreshPanel(panel) {
  const sources = Array.from(panel.querySelectorAll('a[data-feed]'));
  const feeds = await Promise.all(sources.map(loadFeed));
  if (feeds.every(feed => !feed.length)) return;

  // Réserver deux places à chaque flux du CERT-FR, même lors d'une journée riche en avis.
  const limit = sources.length === 2 ? 2 : 4;
  const items = feeds.flatMap((feed, index) => {
    if (feed.length) return feed.slice(0, limit);
    const type = sources[index].dataset.feed;
    return Array.from(panel.querySelectorAll('.feed-item'))
      .filter(row => row.querySelector('.feed-flag')?.textContent === type)
      .map(row => ({
        title: row.querySelector('a').textContent,
        link: row.querySelector('a').href,
        type,
        date: Date.parse(row.querySelector('time').dateTime)
      })).slice(0, limit);
  });
  items.sort((a, b) => b.date - a.date);
  panel.querySelector('.feed-list').replaceChildren(...items.map(article));
  panel.querySelector('.feed-status').textContent = feeds.every(feed => feed.length)
    ? 'Flux consulté le ' + new Date().toLocaleDateString('fr-FR')
    : 'Flux partiel · sélection complétée par mes lectures';
}

document.querySelectorAll('.feed-panel').forEach(refreshPanel);
