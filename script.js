const games = [
    { name: 'Spiel 1', url: '#' },
    { name: 'Spiel 2', url: '#' },
    { name: 'Spiel 3', url: '#' },
    { name: 'Spiel 4', url: '#' }
];

const gameSelection = document.getElementById('game-selection');

games.forEach(game => {
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    gameCard.textContent = game.name;
    gameCard.addEventListener('click', () => {
        window.location.href = game.url;
    });
    gameSelection.appendChild(gameCard);
});
