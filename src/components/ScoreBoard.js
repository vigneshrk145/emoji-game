import React from 'react';
import { Paper, Typography, Box, Chip } from '@mui/material';
import { styled } from '@mui/system';

const ScoreBoardContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.spacing(1),
}));

const ScoreItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const ScoreBoard = ({ moves, score, matchedPairs, totalPairs }) => {
  return (
    <ScoreBoardContainer elevation={3}>
      <ScoreItem>
        <Typography variant="body2" color="text.secondary">
          Moves
        </Typography>
        <Chip 
          label={moves} 
          color="primary" 
          variant="outlined" 
          size="small"
        />
      </ScoreItem>
      
      <ScoreItem>
        <Typography variant="body2" color="text.secondary">
          Score
        </Typography>
        <Chip 
          label={score} 
          color="success" 
          variant="outlined" 
          size="small"
        />
      </ScoreItem>
      
      <ScoreItem>
        <Typography variant="body2" color="text.secondary">
          Pairs
        </Typography>
        <Chip 
          label={`${matchedPairs}/${totalPairs}`} 
          color="info" 
          variant="outlined" 
          size="small"
        />
      </ScoreItem>
    </ScoreBoardContainer>
  );
};

export default ScoreBoard;