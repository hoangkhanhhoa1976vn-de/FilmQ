import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalPackage from "./ModalPackage";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TablePackage from "./TablePackage";

const inner = { discount: "", planID: "", time: "" };
function Packages() {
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

  const handleSelect = (name, value) => {
    setItem({ ...item, [name]: value });
  };

  const validation = () => {
    const newError = {};
    newError.discount = item.discount ? "" : "Please enter the discount";
    newError.planID = item.planID ? "" : "Please select a plan";
    newError.time = item.time ? "" : "Please enter the time";
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("Packages",item);
    }
    else{
      await addDocument("Packages", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Packages" buttonName="ADD PACKAGE" handleClickOpen={handleClickOpen} />
      <ModalPackage error={error} addItem={addItem} handleInput={handleInput} handleSelect={handleSelect} open={open} handleClose={handleClose} item={item} />
      <TablePackage handleEdit={handleEdit} />
    </div>
  );
}
export default Packages;
