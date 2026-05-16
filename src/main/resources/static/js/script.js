function teste() {

    fetch("/data/pokedex.json")
    .then(response => response.json())
    .then(data => {
        data.forEach(pokemon => {
            const container = document.getElementById("container");
            const card = document.createElement("div");
            card.classList.add("card");

            let types = "";

            pokemon.type.forEach(type => {
                types += `
                    <p class="card-type ${type}">${type}</p>
                `;
            });

            card.innerHTML = `
                <img src="${pokemon.image.hires}" alt="${pokemon.name}">
                <div class="card-below">
                    <h2 class="card-name">${pokemon.name.english}</h2>
                    <div class="card-type-section">
                        ${types}
                    </div>
                </div>
            `;

            container.appendChild(card);
        });
    });
}

teste();