import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalMovieType from "./ModalMovieType";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableMovieType from "./TableMovieType";

const inner = { name: "", description: "" };
function MovieTypes() {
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
      await updateDocument("MovieTypes",item);
    }
    else{
      await addDocument("MovieTypes", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List MovieTypes" buttonName="ADD MOVIETYPE" handleClickOpen={handleClickOpen} />
      <ModalMovieType error={error} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TableMovieType handleEdit={handleEdit} />
    </div>
  );
}
export default MovieTypes;
