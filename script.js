const games = [
    { name: '2048', url: 'http://gabrielecirulli.github.io/2048/' },
    { name: 'Hextris', url: 'https://hextris.github.io/hextris/' },
    { name: 'Tower Defense', url: 'https://couchfriends.com/src/games/tower-defense/index.html' },
    { name: 'Clumsy Bird', url: 'http://ellisonleao.github.io/clumsy-bird/' }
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
