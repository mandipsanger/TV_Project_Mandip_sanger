
const showSelect = document.getElementById("show-select");
const episodeSelect = document.getElementById("episode-select");
const searchInput = document.getElementById("episode-search");
const resetButton = document.getElementById("reset-button");

const cardContainer = document.getElementById("card-container");
const countContainer = document.getElementById("count-container");

const episodeTemplate = document.getElementById("episode-card");

let allEpisodes = [];
let selectedEpisodeId = null;

function setup() {
  allEpisodes = getAllEpisodes();

  populateEpisodeSelect(allEpisodes);
  makePageForEpisodes(allEpisodes);

  // Live episode search
  searchInput.addEventListener("input", function () {
    selectedEpisodeId = null;
    episodeSelect.value = "";
    makePageForEpisodes(allEpisodes);
  });

  // Episode selector
  episodeSelect.addEventListener("change", function () {
    selectedEpisodeId = episodeSelect.value || null;
    searchInput.value = "";
    makePageForEpisodes(allEpisodes);
  });

  // Reset search and selector
  resetButton.addEventListener("click", function () {
    searchInput.value = "";
    episodeSelect.value = "";
    selectedEpisodeId = null;
    makePageForEpisodes(allEpisodes);
  });
}

function populateEpisodeSelect(episodes) {
  episodeSelect.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = "All episodes";
  episodeSelect.append(allOption);

  for (const episode of episodes) {
    const option = document.createElement("option");

    option.value = String(episode.id);
    option.textContent =
      `${makeEpisodeCode(episode)} - ${episode.name}`;

    episodeSelect.append(option);
  }
}

function makePageForEpisodes(episodeList) {
  const searchTerm = searchInput.value.trim().toLowerCase();

  let filteredEpisodes = episodeList.filter(function (episode) {
    const name = (episode.name || "").toLowerCase();

    const summary = (episode.summary || "")
      .replace(/<[^>]*>/g, "")
      .toLowerCase();

    return (
      name.includes(searchTerm) ||
      summary.includes(searchTerm)
    );
  });

  if (selectedEpisodeId) {
    filteredEpisodes = filteredEpisodes.filter(function (episode) {
      return String(episode.id) === selectedEpisodeId;
    });
  }

  cardContainer.innerHTML = "";

  countContainer.textContent =
    `Showing ${filteredEpisodes.length} episode(s)`;

  for (const episode of filteredEpisodes) {
    const card = makeEpisodeCard(episode);
    cardContainer.append(card);
  }
}

function makeEpisodeCard(episode) {
  const card = episodeTemplate.content.cloneNode(true);

  card.querySelector('[data-episode="title"]').textContent =
    `${makeEpisodeCode(episode)} - ${episode.name}`;

  card.querySelector('[data-episode="summary"]').textContent =
    episode.summary
      ? episode.summary.replace(/<[^>]*>/g, "")
      : "No summary available.";

  const image = card.querySelector('[data-episode="image"]');

  if (episode.image?.medium) {
    image.src = episode.image.medium;
    image.alt = `Image for ${episode.name}`;
  } else {
    image.removeAttribute("src");
    image.alt = "No episode image available";
  }

  return card;
}

function makeEpisodeCode(episode) {
  const season = String(episode.season).padStart(2, "0");
  const number = String(episode.number).padStart(2, "0");

  return `S${season}E${number}`;
}

window.onload = setup;
//