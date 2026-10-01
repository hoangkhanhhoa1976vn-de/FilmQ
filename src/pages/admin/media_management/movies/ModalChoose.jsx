import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function ModalChoose({ open, handleClose, title, selectedItems, activeIds = [], handleClickChoose}) {
  const [search, setSearch] = React.useState("");

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle className="flex justify-between items-center">
        <span>{title}</span>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Q Enter keyWords"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-wrap gap-3 mt-4">
          {selectedItems?.map((opt, idx) => {    
            const isSelected = activeIds.includes(opt.id);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleClickChoose(opt.id)}
                className={`px-3 py-1 border rounded-md text-sm transition-colors ${
                  isSelected ? "border-green-500 text-green-600 bg-green-50" : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {opt.name}
              </button>
            );
          })}
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="contained" color="primary">
          XONG
        </Button>
      </DialogActions>
    </Dialog>
  );
}
