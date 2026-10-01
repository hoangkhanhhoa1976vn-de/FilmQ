import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalCountry from "./ModalCountry";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableCountry from "./TableCountry";

const inner = { name: "", description: "" };
function Countries() {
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
      await updateDocument("Countries",item);
    }
    else{
      await addDocument("Countries", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Countries" buttonName="ADD COUNTRY" handleClickOpen={handleClickOpen} />
      <ModalCountry error={error} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TableCountry handleEdit={handleEdit} />
    </div>
  );
}
export default Countries;
