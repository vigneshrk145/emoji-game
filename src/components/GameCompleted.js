import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from '@mui/material';
import { EmojiEvents, Refresh } from '@mui/icons-material';

const GameCompleted = ({ open, score, moves, onRestart, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <EmojiEvents color="warning" fontSize="large" />
          <Typography variant="h5" component="span">
            Game Completed! 
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent sx={{ textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Congratulations! You've matched all pairs!
        </Typography>
        <Box sx={{ mt: 2, mb: 2 }}>
          <Typography variant="body1" color="text.secondary">
            <strong>Total Score:</strong> {score} points
          </Typography>
          <Typography variant="body1" color="text.secondary">
            <strong>Total Moves:</strong> {moves}
          </Typography>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<Refresh />}
          onClick={onRestart}
          color="primary"
        >
          Play Again
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default GameCompleted;