import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalAuthor from "./ModalAuthor";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableAuthor from "./TableAuthor";
import logo from "../../../../assets/Logo.png";

const inner = { name: "", description: "",imgUrl:logo };
function Authors() {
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
   const handleImg = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setItem({ ...item, imgUrl: reader.result });
            };
            reader.readAsDataURL(file);
        }
    }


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
      await updateDocument("Authors",item);
    }
    else{
       await addDocument("Authors", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Authors" buttonName="ADD AUTHOR" handleClickOpen={handleClickOpen} />
      <ModalAuthor error={error} handleImg={handleImg} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TableAuthor handleEdit={handleEdit} />
    </div>
  );
}
export default Authors;
