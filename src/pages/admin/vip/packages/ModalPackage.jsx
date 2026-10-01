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

export default function ModalPackage({open, handleClose, handleInput, handleSelect, addItem, error, item}) {
  const plans = React.useContext(PlansContext) || [];
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>{item.id ?"Modal Edit Package":"Modal Add Package"}</DialogTitle>
        <DialogContent>
            <TextField       
              name="discount"
              sx={{ mt: 2 }}
              value={item.discount}
              fullWidth
              label="Discount"
              variant="outlined"
              onChange={handleInput}
              helperText={error.discount}
              error={!!error.discount}
              type="number"
            />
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
              name="time"
              sx={{ mt: 2 }}
              value={item.time}
              fullWidth
              label="Time"
              variant="outlined"
              onChange={handleInput}
              helperText={error.time}
              error={!!error.time}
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
