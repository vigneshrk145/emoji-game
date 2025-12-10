import React from 'react';
import { Card as MuiCard, Box } from '@mui/material';
import { styled, keyframes } from '@mui/system';
import * as MuiIcons from '@mui/icons-material';


const flipAnimation = keyframes`
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(-90deg);
  }
  100% {
    transform: rotateY(0deg);
  }
`;


const StyledCard = styled(MuiCard)(({ theme, isFlipped, isMatched, isWrong }) => ({
  width: '100%',
  height: 100,
  cursor: 'pointer',
  position: 'relative',
  transition: 'all 0.3s ease',
  backgroundColor: isMatched 
    ? theme.palette.success.light 
    : isWrong 
    ? theme.palette.error.light 
    : theme.palette.primary.main,
  border: isMatched 
    ? `2px solid ${theme.palette.success.main}` 
    : `2px solid ${theme.palette.divider}`,
  animation: isFlipped ? `${flipAnimation} 0.6s ease-in-out` : 'none',
  '&:hover': {
    transform: !isMatched ? 'scale(1.05)' : 'none',
    boxShadow: theme.shadows[4],
  },
  '&:active': {
    transform: !isMatched ? 'scale(0.98)' : 'none',
  },
}));

const CardContentBox = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100%',
  fontSize: '2rem',
  fontWeight: 'bold',
  color: 'white',
  userSelect: 'none',
});

const Card = ({ 
  card, 
  onClick, 
  isFlipped, 
  isMatched, 
  isWrong, 
  disabled 
}) => {
  const handleClick = () => {
    if (!disabled && !isMatched && !isFlipped) {
      onClick(card);
    }
  };


  const IconComponent = card.icon ? MuiIcons[card.icon] : null;
  const QuestionIcon = MuiIcons.HelpOutline;

  return (
    <StyledCard
      isFlipped={isFlipped}
      isMatched={isMatched}
      isWrong={isWrong}
      onClick={handleClick}
      elevation={isMatched ? 0 : 2}
    >
      <CardContentBox>
        {isFlipped || isMatched ? (
         
          IconComponent ? <IconComponent sx={{ fontSize: '2.5rem' }} /> : <span>{card.value}</span>
        ) : (
         
          <QuestionIcon sx={{ fontSize: '2.5rem' }} />
        )}
      </CardContentBox>
    </StyledCard>
  );
};

export default Card;