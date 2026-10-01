import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TextField, Autocomplete } from '@mui/material';
import { MoviesContext } from '../../../../contexts/MovieProvider';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ModalEpisode({open, handleClose, handleInput, handleSelect, addItem, error, item}) {
  const movies = React.useContext(MoviesContext) || [];
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>{item.id ?"Modal Edit Episode":"Modal Add Episode"}</DialogTitle>
        <DialogContent>
            <TextField       
              name="episodeNumber"
              sx={{ mt: 2 }}
              value={item.episodeNumber}
              fullWidth
              label="Episode Number"
              variant="outlined"
              onChange={handleInput}
              helperText={error.episodeNumber}
              error={!!error.episodeNumber}
              type="number"
            />
            <Autocomplete
              options={movies}
              getOptionLabel={(option) => option.name || ""}
              value={movies?.find((m) => m.id === item.movieID) || null}
              onChange={(e, newValue) =>
                handleSelect("movieID", newValue ? newValue.id : "")
              }
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  label="Movie" 
                  sx={{ mt: 2 }}
                  helperText={error.movieID}
                  error={!!error.movieID}
                />
              )}
            />
            <TextField    
              name="episodeUrl"
              sx={{ mt: 2 }}
              value={item.episodeUrl}
              fullWidth
              label="Episode URL"
              variant="outlined"
              onChange={handleInput}
              helperText={error.episodeUrl}
              error={!!error.episodeUrl}
            />
        </DialogContent>
        <DialogActions>
         <Button variant="contained" color="warning" onClick={handleClose} autoFocus>
              CANCEL
            </Button>
            <Button onClick={addItem} variant="contained" color="primary">{item.id?"UPDATE":"ADD"}</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
