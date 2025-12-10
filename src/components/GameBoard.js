import React from 'react';
import { Grid, Container, Box } from '@mui/material';
import Card from './Card';

const GameBoard = ({ 
  cards, 
  onCardClick, 
  flippedCards, 
  matchedCards, 
  wrongCards,
  disabled 
}) => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 2, mb: 2 }}>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: 1, 
          maxWidth: 800, 
          mx: 'auto',
          justifyContent: 'center'
        }}>
          {cards.map((card) => {
            const isFlipped = flippedCards.includes(card.gameId);
            const isMatched = matchedCards.includes(card.gameId);
            const isWrong = wrongCards.includes(card.gameId);
            
            return (
              <Box key={card.gameId}>
                <Card
                  card={card}
                  onClick={onCardClick}
                  isFlipped={isFlipped}
                  isMatched={isMatched}
                  isWrong={isWrong}
                  disabled={disabled}
                />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Container>
  );
};

export default GameBoard;