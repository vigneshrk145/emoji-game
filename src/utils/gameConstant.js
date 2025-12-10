export const EMOJI_DATA = [
    { id: 1, value: 'Pets', icon: 'Pets' },
    { id: 2, value: 'Favorite', icon: 'Favorite' },
    { id: 3, value: 'Star', icon: 'Star' },
    { id: 4, value: 'EmojiEmotions', icon: 'EmojiEmotions' },
    { id: 5, value: 'Cake', icon: 'Cake' },
    { id: 6, value: 'LocalFlorist', icon: 'LocalFlorist' },
    { id: 7, value: 'Notifications', icon: 'Notifications' },
    { id: 8, value: 'AcUnit', icon: 'AcUnit' },
];

export const GAME_CONFIG = {
    TOTAL_PAIRS: 8,
    GRID_SIZE: 4,
    FLIP_DELAY: 800, 
};


export const createGameCards = () => {
    const duplicatedCards = [...EMOJI_DATA, ...EMOJI_DATA].map((card, index) => ({
        ...card,
        gameId: index,
        isFlipped: false,
        isMatched: false,
    }));
    
    return shuffleArray(duplicatedCards);
};


export const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};