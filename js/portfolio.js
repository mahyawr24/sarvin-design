async function loadPortfolio() {
  try {
    const response = await fetch("data/portfolio.json");

    if (!response.ok) {
      throw new Error("Failed to load portfolio data");
    }

    const data = await response.json();

    const featuredContainer = document.getElementById("featured-collections");
    const portfolioContainer = document.getElementById("portfolio-grid");

    if (featuredContainer) {
      const shuffledItems = [...data.portfolio];

      for (let i = shuffledItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledItems[i], shuffledItems[j]] = [
          shuffledItems[j],
          shuffledItems[i],
        ];
      }

      const randomItems = shuffledItems.slice(0, 3);

      renderPortfolio(randomItems, featuredContainer);
    }

    if (portfolioContainer) {
      renderPortfolio(data.portfolio, portfolioContainer);
    }
  } catch (error) {
    console.error("Portfolio loading error:", error);
  }
}

function renderPortfolio(items, container) {
  container.innerHTML = items
    .map(
      (item) => `
    <a href="portfolio.html" class="collection-card">
      <img src="${item.image}" alt="${item.title}">
    </a>
  `,
    )
    .join("");
}
loadPortfolio();
