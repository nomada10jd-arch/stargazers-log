const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    for (const repository of repositories) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const description = document.createElement("p");

      link.href = repository.url;
      link.textContent = repository.name;
      description.textContent = repository.description;
      item.append(link, description);
      repositoryList.append(item);
    }

    statusMessage.hidden = true;
  } catch (error) {
    statusMessage.textContent = "The starred repositories could not be loaded.";
    console.error("Unable to load starred repositories:", error);
  }
}

loadRepositories();
