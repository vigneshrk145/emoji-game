import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Container, Typography, Box, AppBar, Toolbar } from '@mui/material';
import { Psychology } from '@mui/icons-material';
import { createGameCards, GAME_CONFIG } from './utils/gameConstant';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import GameControls from './components/GameControls';
import GameCompleted from './components/GameCompleted';
import './App.css';


const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    success: {
      main: '#2e7d32',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

function App() {

  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [wrongCards, setWrongCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [disabled, setDisabled] = useState(false);


  const initializeGame = useCallback(() => {
    const newCards = createGameCards();
    setCards(newCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setWrongCards([]);
    setMoves(0);
    setScore(0);
    setGameCompleted(false);
    setDisabled(false);
  }, []);

 
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

 
  const handleCardClick = useCallback((clickedCard) => {
    if (disabled || flippedCards.length >= 2) return;

    const newFlippedCards = [...flippedCards, clickedCard.gameId];
    setFlippedCards(newFlippedCards);

  
    if (newFlippedCards.length === 2) {
      setDisabled(true);
      setMoves(prev => prev + 1);

      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(card => card.gameId === firstCardId);
      const secondCard = cards.find(card => card.gameId === secondCardId);

    
      if (firstCard.id === secondCard.id) {
    
        setTimeout(() => {
          setMatchedCards(prev => [...prev, firstCardId, secondCardId]);
          setFlippedCards([]);
          setScore(prev => prev + 1);
          setDisabled(false);
        }, GAME_CONFIG.FLIP_DELAY);
      } else {
        
        setTimeout(() => {
          setWrongCards([firstCardId, secondCardId]);
          setTimeout(() => {
            setFlippedCards([]);
            setWrongCards([]);
            setDisabled(false);
          }, GAME_CONFIG.FLIP_DELAY / 2);
        }, GAME_CONFIG.FLIP_DELAY);
      }
    }
  }, [flippedCards, disabled, cards]);

  
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      setGameCompleted(true);
    }
  }, [matchedCards.length, cards.length]);

 
  const handleRestart = () => {
    initializeGame();
  };

  const handleShuffle = () => {
    initializeGame();
  };

  const matchedPairs = Math.floor(matchedCards.length / 2);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <AppBar position="static" elevation={0}>
          <Toolbar>
            <Typography variant="h4" component="h1" sx={{ flexGrow: 1, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Psychology sx={{ fontSize: '3rem' }} />
              Memory Match Game
            </Typography>
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="md" sx={{ py: 4 }}>
          <ScoreBoard
            moves={moves}
            score={score}
            matchedPairs={matchedPairs}
            totalPairs={GAME_CONFIG.TOTAL_PAIRS}
          />
          
          <GameBoard
            cards={cards}
            onCardClick={handleCardClick}
            flippedCards={flippedCards}
            matchedCards={matchedCards}
            wrongCards={wrongCards}
            disabled={disabled}
          />
          
          <GameControls
            onRestart={handleRestart}
            onShuffle={handleShuffle}
            disabled={disabled}
            gameCompleted={gameCompleted}
          />
          
          <GameCompleted
            open={gameCompleted}
            score={score}
            moves={moves}
            onRestart={handleRestart}
            onClose={() => setGameCompleted(false)}
          />
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
