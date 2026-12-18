const jerseyContainer = document.querySelector("#history-container")
async function getTeams() {
    const response = await fetch("teams.json");
    if (response.ok){
         const teams = await response.json();
         teams.forEach((team) => {
            const card = document.createElement("div");
            const heading = document.createElement("h2");
            heading.textContent = team.name;
            card.appendChild(heading);
            

            const image = document.createElement("img");
            image.setAttribute("src", `images/${team.logo}`);
            image.setAttribute("alt", team.name);
            card.appendChild(image);
            
            jerseyContainer.appendChild(card);
         });
    }
}
getTeams();