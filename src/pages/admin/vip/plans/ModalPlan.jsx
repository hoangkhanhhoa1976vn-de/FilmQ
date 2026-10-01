import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { TextField } from "@mui/material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ModalPlan({
  open,
  handleClose,
  handleInput,
  addItem,
  error,
  item,
}) {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>
          {item.id ? "Modal Edit Plan" : "Modal Add Plan"}
        </DialogTitle>
        <DialogContent>
          <TextField
            name="level"
            sx={{ mt: 2 }}
            value={item.level}
            fullWidth
            label="Level"
            variant="outlined"
            onChange={handleInput}
            helperText={error.level}
            error={!!error.level}
          />
          <TextField
            
            
            name="price"
            sx={{ mt: 2 }}
            value={item.price}
            fullWidth
            label="Price"
            variant="outlined"
            onChange={handleInput}
            helperText={error.price}
            error={!!error.price}
          />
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
          
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="warning"
            onClick={handleClose}
            autoFocus
          >
            CANCEL
          </Button>
          <Button onClick={addItem} variant="contained" color="primary">
            {item.id ? "UPDATE" : "ADD"}
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
