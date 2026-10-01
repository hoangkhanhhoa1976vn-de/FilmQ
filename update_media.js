import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configs = [
  { name: 'Movies', singular: 'Movie', folder: 'media_management/movies', collection: 'Movies', context: 'MoviesContext', provider: 'MovieProvider' },
  { name: 'Episodes', singular: 'Episode', folder: 'media_management/episodes', collection: 'Episodes', context: 'EpisodesContext', provider: 'EpisodeProvider' },
  { name: 'Sections', singular: 'Section', folder: 'media_management/sections', collection: 'Sections', context: 'SectionsContext', provider: 'SectionProvider' },
  { name: 'Packages', singular: 'Package', folder: 'vip/packages', collection: 'Packages', context: 'PackagesContext', provider: 'PackageProvider' },
  { name: 'Features', singular: 'Feature', folder: 'vip/features', collection: 'Features', context: 'FeaturesContext', provider: 'FeatureProvider' },
  { name: 'Plans', singular: 'Plan', folder: 'vip/plans', collection: 'Plans', context: 'PlansContext', provider: 'PlanProvider' }
];

const basePath = path.join(__dirname, 'src');

configs.forEach(cfg => {
  const compDir = path.join(basePath, 'pages', 'admin', ...cfg.folder.split('/'));

  // 1. Main Component
  const mainCompPath = path.join(compDir, `${cfg.name}.jsx`);
  const mainCompContent = `import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import Modal${cfg.singular} from "./Modal${cfg.singular}";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import Table${cfg.singular} from "./Table${cfg.singular}";

const inner = { name: "", description: "" };
function ${cfg.name}() {
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(inner);
  const [error, setError] = useState(inner);

  const handleEdit = (item) =>{
    handleClickOpen();
    setItem(item);
  }
  const handleClickOpen  = () => {
    setItem(inner)
    setOpen(true);
    setError(inner)
  }
  const handleClose = () => setOpen(false);

  const handleInput = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const validation = () => {
    const newError = {};
    newError.name = item.name ? "" : "Please enter your name";
    newError.description = item.description ? "" : "Please enter your description";
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("${cfg.collection}",item);
    }
    else{
      await addDocument("${cfg.collection}", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List ${cfg.name}" buttonName="ADD ${cfg.singular.toUpperCase()}" handleClickOpen={handleClickOpen} />
      <Modal${cfg.singular} error={error} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <Table${cfg.singular} handleEdit={handleEdit} />
    </div>
  );
}
export default ${cfg.name};
`;
  fs.writeFileSync(mainCompPath, mainCompContent);

  // 2. Modal Component
  const modalCompPath = path.join(compDir, `Modal${cfg.singular}.jsx`);
  const modalCompContent = `import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TextField } from '@mui/material';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Modal${cfg.singular}({open, handleClose, handleInput, addItem, error, item}) {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle>{item.id ?"Modal Edit ${cfg.singular}":"Modal Add ${cfg.singular}"}</DialogTitle>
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
              rows={3}
              name="description"
              sx={{ mt: 2 }}
              value={item.description}
              fullWidth
              label="Description"
              variant="outlined"
              onChange={handleInput}
              helperText={error.description}
              error={!!error.description}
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
`;
  fs.writeFileSync(modalCompPath, modalCompContent);

  // 3. Table Component
  const tableCompPath = path.join(compDir, `Table${cfg.singular}.jsx`);
  const tableCompContent = `import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useContext, useState } from "react";
import { ${cfg.context} } from "../../../../contexts/${cfg.provider}";
import { deleteDocument } from "../../../../services/fibaseService";
import ModalDelete from "../../../../components/admin/ModalDelete";

export default function Table${cfg.singular}({handleEdit}) {
    const data = useContext(${cfg.context});
    const [open, setOpen] = useState(false);
    const [idDelete,setidDDelete] = useState(null);

    const handleClickOpen = (id) => {
      setOpen(true);
      setidDDelete(id);
    };

    const handleDelete = async () => {
      await deleteDocument("${cfg.collection}",idDelete);
      handleClose();
    }
  
    const handleClose = () => {
      setOpen(false);
    };

  return (
     <div className="p-5">
        <TableContainer component={Paper} sx={{ mt: 3}}>
      <Table sx={{ minWidth: 650 }} aria-label="${cfg.singular.toLowerCase()} table">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell align="center">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {
          data?.map((row,index) => (
            <TableRow
              key={row.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {index +1}
              </TableCell>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell>{row.description}</TableCell>
              <TableCell align="center">
                <Button onClick={()=> handleEdit(row)} variant="contained" color="primary">
                  <CiEdit />
                </Button>
                <Button color="error" onClick={() => handleClickOpen(row.id)} variant="contained" sx={{ ml : 2 }}>
                  <RiDeleteBin5Fill />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    <ModalDelete open={open} handleClose={handleClose} handleDelete={handleDelete} />
     </div>
  );
}
`;
  fs.writeFileSync(tableCompPath, tableCompContent);
});

console.log("Done updating media management sections!");
