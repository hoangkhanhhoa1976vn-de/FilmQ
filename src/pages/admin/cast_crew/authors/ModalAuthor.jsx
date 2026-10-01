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

export default function ModalAuthor({
  open,
  handleClose,
  handleInput,
  addItem,
  error,
  item,
  handleImg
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
          {item.id ? "Modal Edit Author" : "Modal Add Author"}
        </DialogTitle>
        <DialogContent>
          <TextField
            name="name"
            sx={{ mt: 2 }}
            value={item.name}
            fullWidth
            label="Name"
            variant="outlined"
            onChange={handleInput}
            helperText={error.name}
            error={!!error.name}
          />
          <TextField
            multiline
            value={item.description}
            rows={3}
            name="description"
            sx={{ mt: 2 }}
            fullWidth
            label="Description"
            variant="outlined"
            onChange={handleInput}
            helperText={error.description}
            error={!!error.description}
          />
          <TextField
            sx={{ mt: 2 }}
            fullWidth
            type="file"
            onChange={handleImg}
            label="Chọn file CV"
          />
          <img src={item.imgUrl} alt="" />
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
          <Button onClick={addItem} variant="contained">
            {item.id ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
