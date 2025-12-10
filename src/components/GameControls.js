import React from 'react';
import { Button, Box, ButtonGroup } from '@mui/material';
import { Refresh, Shuffle } from '@mui/icons-material';

const GameControls = ({ onRestart, onShuffle, disabled, gameCompleted }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: 2, 
      mt: 2, 
      mb: 2 
    }}>
      <ButtonGroup variant="contained" size="large">
        <Button
          onClick={onRestart}
          startIcon={<Refresh />}
          color="secondary"
          disabled={disabled}
        >
          Restart Game
        </Button>
        <Button
          onClick={onShuffle}
          startIcon={<Shuffle />}
          color="primary"
          disabled={disabled || gameCompleted}
        >
          Shuffle & Restart
        </Button>
      </ButtonGroup>
    </Box>
  );
};

export default GameControls;