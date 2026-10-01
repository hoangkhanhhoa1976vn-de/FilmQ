import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalPlan from "./ModalPlan";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TablePlan from "./TablePlan";


const inner = { level: "", price: "",title:"" };
function Plans() {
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
     newError.level = item.level ? "" : "Please enter your Level";
     newError.price = item.price ? "" : "Please enter your Price";
     newError.title = item.title ? "" : "Please enter your Title";

    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };
console.log(error);

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("Plans",item);
    }
    else{
      await addDocument("Plans", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Plans" buttonName="ADD PLAN" handleClickOpen={handleClickOpen} />
      <ModalPlan error={error} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TablePlan handleEdit={handleEdit} />
    </div>
  );
}
export default Plans;
