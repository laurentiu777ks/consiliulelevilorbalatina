const archiveLink = document.querySelector('.latest-news-archive');
const latestNewsList = document.querySelector('.latest-news-list');
const latestNewsCard = document.getElementById('latest-news-card');

async function showLatestNews() {
  try {
    const response = await fetch(archiveLink.href);
    if (!response.ok) return;

    const archive = new DOMParser().parseFromString(await response.text(), 'text/html');
    const articles = [...archive.querySelectorAll('.news-list > .news-article')].slice(0, 3);
    const cards = document.createDocumentFragment();

    for (const article of articles) {
      const title = article.querySelector('h2[id]');
      if (!title) continue;

      const card = latestNewsCard.content.cloneNode(true);
      const cover = article.querySelector('.news-cover');
      if (cover?.querySelector('img[src]')) {
        const previewCover = cover.cloneNode(true);
        previewCover.querySelector('img').loading = 'lazy';
        card.querySelector('.news-cover').replaceWith(previewCover);
      }

      const titleText = title.textContent.trim();
      const readLink = card.querySelector('.latest-news-read');
      readLink.href = `${archiveLink.href}#${encodeURIComponent(title.id)}`;
      readLink.setAttribute('aria-label', `Citește mai mult despre „${titleText}”`);
      card.querySelector('h3').textContent = titleText;
      card.querySelector('p').textContent = article.dataset.summary || article.querySelector('.news-text p')?.textContent.trim() || '';
      cards.append(card);
    }

    latestNewsList.replaceChildren(cards);
  } catch {
    // The archive link stays available if the previews cannot load.
  }
}

showLatestNews();
