const footballTeam = {
  team: "Manchester United",
  year: 2026,
  headCoach: "Ruben Amorim", 
  players: [
    {
      name: "Marcus Rashford",
      position: "midfielder",
      isCaptain: true
    },

    {
      name: "Rasmus Hojlund",
      position: "forward",
      isCaptain: false
    },

    {
      name: "Leny Yoro",
      position: "defender",
      isCaptain: false
    },

    { name: "Andre Onana",
      position: "goalkeeper",
      isCaptain: false
    }  
  ]
};

const headCoachEl = document.getElementById("head-coach");
const teamEl = document.getElementById("team");
const yearEl = document.getElementById("year");

headCoachEl.textContent = footballTeam.headCoach;
teamEl.textContent = footballTeam.team;
yearEl.textContent = footballTeam.year;

const playerCards = document.getElementById("player-cards");
const playersDropdownList = document.getElementById("players");

const setPlayerCards = (arr = footballTeam.players) => {
  playerCards.innerHTML = arr
    .map(
      ({ name, position, isCaptain }) => `
        <div class="player-card">
          <h2>${isCaptain ? "(Captain) " : ""}${name}</h2>
          <p>Position: ${position}</p>
        </div>
      `
    )
    .join("");
};

setPlayerCards();

playersDropdownList.addEventListener("change", (e) => {
  const selectedPosition = e.target.value;

  if (selectedPosition === "all") {
    setPlayerCards(footballTeam.players);
  } else {
    setPlayerCards(
      footballTeam.players.filter(
        (player) => player.position === selectedPosition
      )
    );
  }
});
