import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalFeature from "./ModalFeature";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableFeature from "./TableFeature";

const inner = { planID: "", text: "", available: "" };
function Features() {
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
    newError.planID = item.planID ? "" : "Please select a plan";
    newError.text = item.text ? "" : "Please enter the feature text";
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("Features",item);
    }
    else{
      await addDocument("Features", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Features" buttonName="ADD FEATURE" handleClickOpen={handleClickOpen} />
      <ModalFeature error={error} addItem={addItem} handleInput={handleInput} handleSelect={handleSelect} open={open} handleClose={handleClose} item={item} />
      <TableFeature handleEdit={handleEdit} />
    </div>
  );
}
export default Features;
