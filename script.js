const BASE_URL = "https://dogapi.dog/api/v2";

// Status helper
function setStatus(message) {
  document.getElementById("status").textContent = message;
}

// ========================
// FETCH BREEDS
// ========================
async function fetchBreeds() {
  const container = document.getElementById("breeds");
  container.innerHTML = "";
  setStatus("Loading breeds...");

  try {
    const res = await fetch(`${BASE_URL}/breeds`);
    const data = await res.json();

    setStatus("Breeds loaded!");

    data.data.forEach(breed => {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${breed.attributes.name}</h3>
        <p>${breed.attributes.description}</p>
      `;

      div.addEventListener("click", () => {
        fetchBreedById(breed.id);
      });

      container.appendChild(div);
    });

  } catch (error) {
    setStatus("Error loading breeds");
  }
}

// ========================
// FETCH SINGLE BREED
// ========================
async function fetchBreedById(id) {
  const container = document.getElementById("breedDetails");
  container.innerHTML = "";
  setStatus("Loading breed details...");

  try {
    const res = await fetch(`${BASE_URL}/breeds/${id}`);
    const data = await res.json();

    const b = data.data.attributes;

    setStatus("Breed details loaded!");

    container.innerHTML = `
      <h3>${b.name}</h3>
      <p>${b.description}</p>
      <p>Life span: ${b.life.min} - ${b.life.max}</p>
      <p>Male weight: ${b.male_weight.min} - ${b.male_weight.max}</p>
      <p>Female weight: ${b.female_weight.min} - ${b.female_weight.max}</p>
      <p>Hypoallergenic: ${b.hypoallergenic ? "Yes" : "No"}</p>
    `;

  } catch (error) {
    setStatus("Error loading breed details");
  }
}

// ========================
// FETCH DOG FACT
// ========================
async function fetchDogFact() {
  const factEl = document.getElementById("fact");
  factEl.innerHTML = "";
  setStatus("Fetching dog fact...");

  try {
    const res = await fetch(`${BASE_URL}/facts?limit=1`);
    const data = await res.json();

    factEl.textContent = data.data[0].attributes.body;
    setStatus("Dog fact loaded!");

  } catch (error) {
    setStatus("Error fetching dog fact");
  }
}

// ========================
// FETCH GROUPS
// ========================
async function fetchGroups() {
  const container = document.getElementById("groups");
  container.innerHTML = "";
  setStatus("Loading groups...");

  try {
    const res = await fetch(`${BASE_URL}/groups`);
    const data = await res.json();

    setStatus("Groups loaded!");

    data.data.forEach(group => {
      const div = document.createElement("div");

      const breedIds =
        group.relationships?.breeds?.data
          ?.map(b => b.id)
          .join(", ") || "N/A";

      div.innerHTML = `
        <h3>${group.attributes.name}</h3>
        <p>Breed IDs: ${breedIds}</p>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    setStatus("Error loading groups");
  }
}

// ========================
// EVENT LISTENERS
// ========================
document.getElementById("loadBreedsBtn").addEventListener("click", fetchBreeds);
document.getElementById("factBtn").addEventListener("click", fetchDogFact);
document.getElementById("loadGroupsBtn").addEventListener("click", fetchGroups);