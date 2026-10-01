import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TextField, Autocomplete } from '@mui/material';
import { PlansContext } from '../../../../contexts/PlanProvider';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ModalFeature({open, handleClose, handleInput, handleSelect, addItem, error, item}) {
  const plans = React.useContext(PlansContext) || [];
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>{item.id ?"Modal Edit Feature":"Modal Add Feature"}</DialogTitle>
        <DialogContent>
            <Autocomplete
              options={plans}
              getOptionLabel={(option) => option.name || ""}
              value={plans?.find((m) => m.id === item.planID) || null}
              onChange={(e, newValue) =>
                handleSelect("planID", newValue ? newValue.id : "")
              }
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  label="Plan" 
                  sx={{ mt: 2 }}
                  helperText={error.planID}
                  error={!!error.planID}
                />
              )}
            />
            <TextField       
              name="text"
              sx={{ mt: 2 }}
              value={item.text}
              fullWidth
              label="Feature Text"
              variant="outlined"
              onChange={handleInput}
              helperText={error.text}
              error={!!error.text}
            />
            <TextField       
              name="available"
              sx={{ mt: 2 }}
              value={item.available}
              fullWidth
              label="Available"
              variant="outlined"
              onChange={handleInput}
              helperText={error.available}
              error={!!error.available}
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
