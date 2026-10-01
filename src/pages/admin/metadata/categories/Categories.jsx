import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalCategory from "./ModalCategory";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableCategory from "./TableCategory";

const inner = { name: "", description: "" };
function Categories() {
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
      await updateDocument("Categories",item);
    }
    else{
      await addDocument("Categories", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Categories" buttonName="ADD CATEGORY" handleClickOpen={handleClickOpen} />
      <ModalCategory error={error} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TableCategory handleEdit={handleEdit} />
    </div>
  );
}
export default Categories;
