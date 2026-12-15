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
      const featuredItems = data.portfolio.filter((item) => item.featured);
      renderPortfolio(featuredItems, featuredContainer);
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
      <div class="collection-info">
        <h3>${item.title}</h3>
        <span>مشاهده مجموعه</span>
      </div>
    </a>
  `,
    )
    .join("");
}

loadPortfolio();
