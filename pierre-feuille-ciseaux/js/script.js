// Les choix possibles dans le jeu
const choices = ["pierre", "feuille", "ciseaux"];
const winningScore = 5;

// Récupération des éléments HTML qui seront modifiés
const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");
const roundMessage = document.getElementById("round-message");
const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");
const historyList = document.getElementById("history-list");
const roundCountElement = document.getElementById("round-count");
const choiceButtons = document.querySelectorAll(".choice-button");
const resetButton = document.getElementById("reset-button");

// Variables qui gardent le score et le nombre de manches
let playerScore = 0;
let computerScore = 0;
let roundCount = 0;

// Donne un choix aléatoire à l'ordinateur
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Compare les deux choix et retourne le résultat de la manche
function getRoundResult(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "draw";
    }

    if (
        (playerChoice === "pierre" && computerChoice === "ciseaux") ||
        (playerChoice === "feuille" && computerChoice === "pierre") ||
        (playerChoice === "ciseaux" && computerChoice === "feuille")
    ) {
        return "win";
    }

    return "lose";
}

// Affiche le nom du choix avec une première lettre majuscule
function formatChoice(choice) {
    return choice.charAt(0).toUpperCase() + choice.slice(1);
}

// Actualise les scores affichés dans la page
function updateScore() {
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
}

// Ajoute le résultat de la manche dans l'historique
function addToHistory(playerChoice, computerChoice, result) {
    const historyItem = document.createElement("li");
    let resultText = "Égalité";

    if (result === "win") {
        resultText = "Tu as gagné";
    } else if (result === "lose") {
        resultText = "L'ordinateur a gagné";
    }

    historyItem.textContent =
        "Manche " + roundCount + " : " + formatChoice(playerChoice) +
        " contre " + formatChoice(computerChoice) + " — " + resultText;

    // Le résultat le plus récent apparaît en haut de la liste
    historyList.prepend(historyItem);
    roundCountElement.textContent = roundCount + (roundCount > 1 ? " manches" : " manche");
}

// Vérifie si un joueur a atteint 5 points
function checkGameWinner() {
    if (playerScore === winningScore) {
        roundMessage.textContent = "Bravo ! Tu as gagné la partie !";
        disableChoiceButtons();
    } else if (computerScore === winningScore) {
        roundMessage.textContent = "L'ordinateur a gagné la partie. Essaie encore !";
        disableChoiceButtons();
    }
}

// Bloque les choix lorsque la partie est terminée
function disableChoiceButtons() {
    choiceButtons.forEach(function (button) {
        button.disabled = true;
    });
}

// Lance une manche après le clic du joueur
function playRound(playerChoice) {
    // Si la partie est terminée, on ne joue plus de manche
    if (playerScore === winningScore || computerScore === winningScore) {
        return;
    }

    const computerChoice = getComputerChoice();
    const result = getRoundResult(playerChoice, computerChoice);

    roundCount++;
    playerChoiceElement.textContent = formatChoice(playerChoice);
    computerChoiceElement.textContent = formatChoice(computerChoice);

    if (result === "win") {
        playerScore++;
        roundMessage.textContent = "Bien joué, tu gagnes cette manche !";
    } else if (result === "lose") {
        computerScore++;
        roundMessage.textContent = "Cette manche est pour l'ordinateur.";
    } else {
        roundMessage.textContent = "Égalité ! Aucun point n'est ajouté.";
    }

    updateScore();
    addToHistory(playerChoice, computerChoice, result);
    checkGameWinner();
}

// Chaque bouton lance une manche avec le choix correspondant
choiceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const playerChoice = button.dataset.choice;
        playRound(playerChoice);
    });
});

// Remet le jeu à zéro pour commencer une nouvelle partie
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    roundCount = 0;

    updateScore();
    roundMessage.textContent = "La partie va commencer. Bonne chance !";
    playerChoiceElement.textContent = "—";
    computerChoiceElement.textContent = "—";
    roundCountElement.textContent = "0 manche";
    historyList.innerHTML = "<li class=\"empty-history\">Les résultats apparaîtront ici.</li>";

    choiceButtons.forEach(function (button) {
        button.disabled = false;
    });
}

resetButton.addEventListener("click", resetGame);
