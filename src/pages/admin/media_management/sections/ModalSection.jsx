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

export default function ModalSection({open, handleClose, handleInput, handleSelect, handleImg, addItem, error, item}) {
  const movies = React.useContext(MoviesContext) || [];
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>{item.id ?"Modal Edit Section":"Modal Add Section"}</DialogTitle>
        <DialogContent>
            <TextField       
              name="title"
              sx={{ mt: 2 }}
              value={item.title}
              fullWidth
              label="Title"
              variant="outlined"
              onChange={handleInput}
              helperText={error.title}
              error={!!error.title}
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
              sx={{ mt: 2 }}
              fullWidth
              type="file"
              onChange={handleImg}
              label="Upload Image"
              InputLabelProps={{ shrink: true }}
            />
            {item.imgUrl && <img src={item.imgUrl} alt="Preview" className="mt-4 w-full max-h-48 object-cover rounded" />}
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
