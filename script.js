const container = document.getElementById('countries-container');
const searchInput = document.getElementById('search');
const countEl = document.getElementById('count');
const graphContainer = document.getElementById('graph-container');
const suggestionsList = document.getElementById('suggestions-list');

let allCountries = [];

// Fetch country data
fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,languages,capital')
  .then(res => res.json())
  .then(data => {
    data.sort((a, b) => a.name.common.localeCompare(b.name.common));
    allCountries = data;
    displayCountries(allCountries);
  })
  .catch(() => {
    container.innerHTML = '<p>Failed to load countries 😢</p>';
  });

// Highlight matched search text
function highlight(text, query) {
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i === -1 || !query) return text;
  return text.slice(0, i) + '<mark>' + text.slice(i, i + query.length) + '</mark>' + text.slice(i + query.length);
}

// Display countries
function displayCountries(countries) {
  container.innerHTML = '';
  const q = searchInput.value.trim().toLowerCase();

  countries.forEach(country => {
    const div = document.createElement('div');
    div.className = 'country';

    const name = country.name.common;
    const flag = country.flags.png || country.flags.svg;
    const pop = country.population.toLocaleString();
    const capital = country.capital ? country.capital[0] : 'N/A';
    const langs = country.languages ? Object.values(country.languages).join(', ') : 'N/A';

    div.innerHTML = `
      <img src="${flag}" alt="flag of ${name}" class="flag" />
      <div class="country-details">
        <h3>${highlight(name, q)}</h3>
        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>Population:</strong> ${pop}</p>
        <p><strong>Languages:</strong> ${langs}</p>
      </div>
    `;

    container.appendChild(div);
    div.style.animationDelay = `${0.1 * container.children.length}s`;
  });

  countEl.textContent = `Total Countries: ${countries.length}`;
}

// Show 5 suggestions
function showSuggestions(query) {
  suggestionsList.innerHTML = '';
  if (!query) return;

  const matches = allCountries
    .filter(c => c.name.common.toLowerCase().includes(query))
    .slice(0, 5);

  matches.forEach(match => {
    const li = document.createElement('li');
    li.textContent = match.name.common;
    li.addEventListener('click', () => {
      searchInput.value = match.name.common;
      displayCountries([match]);
      suggestionsList.innerHTML = '';
    });
    suggestionsList.appendChild(li);
  });
}

// Input event listener for filtering + suggestions
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = allCountries.filter(c => c.name.common.toLowerCase().includes(q));
  displayCountries(filtered);
  showSuggestions(q);
});

// Sorting buttons
document.getElementById('sort-name').addEventListener('click', () => {
  const sorted = [...allCountries].sort((a, b) => a.name.common.localeCompare(b.name.common));
  displayCountries(sorted);
});

document.getElementById('sort-capital').addEventListener('click', () => {
  const sorted = [...allCountries].sort((a, b) => {
    const capA = a.capital ? a.capital[0] : '';
    const capB = b.capital ? b.capital[0] : '';
    return capA.localeCompare(capB);
  });
  displayCountries(sorted);
});

document.getElementById('sort-population').addEventListener('click', () => {
  const sorted = [...allCountries].sort((a, b) => b.population - a.population);
  displayCountries(sorted);
});

// Population Graph
function showPopulationGraph() {
  graphContainer.innerHTML = `<h2>Top 10 Most Populated Countries</h2>`;

  const top10 = [...allCountries]
    .sort((a, b) => b.population - a.population)
    .slice(0, 10);

  top10.forEach(country => {
    const div = document.createElement('div');
    div.className = 'bar';
    const barWidth = (country.population / top10[0].population) * 100;

    div.innerHTML = `
      <span class="bar-name">${country.name.common}</span>
      <div class="bar-fill" style="width: ${barWidth}%; background: #4caf50;">
        <span>${country.population.toLocaleString()}</span>
      </div>
    `;

    graphContainer.appendChild(div);
  });
}

// Language Graph
function showLanguageGraph() {
  graphContainer.innerHTML = `<h2>Top 10 Most Spoken Languages</h2>`;

  const languageCount = {};
  allCountries.forEach(country => {
    const langs = country.languages ? Object.values(country.languages) : [];
    langs.forEach(lang => {
      languageCount[lang] = (languageCount[lang] || 0) + 1;
    });
  });

  const sortedLangs = Object.entries(languageCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  sortedLangs.forEach(([lang, count]) => {
    const div = document.createElement('div');
    div.className = 'bar';
    const max = sortedLangs[0][1];
    const barWidth = (count / max) * 100;

    div.innerHTML = `
      <span class="bar-name">${lang}</span>
      <div class="bar-fill" style="width: ${barWidth}%; background: #2196f3;">
        <span>${count}</span>
      </div>
    `;
    graphContainer.appendChild(div);
  });
}

// Graph buttons
document.getElementById('graph-population').addEventListener('click', () => {
  showPopulationGraph();
});

document.getElementById('graph-languages').addEventListener('click', () => {
  showLanguageGraph();
});

