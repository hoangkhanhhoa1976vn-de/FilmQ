import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalCharacter from "./ModalCharacter";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableCharacter from "./TableCharacter";
import logo from "../../../../assets/Logo.png";


const inner = { name: "", description: "",imgUrl:logo  };
function Characters() {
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
      await updateDocument("Characters", item);
    }
    else{
      await addDocument("Characters", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Characters" buttonName="ADD CHARACTER" handleClickOpen={handleClickOpen} />
      <ModalCharacter error={error} handleImg={handleImg} addItem={addItem} handleInput={handleInput} open={open} handleClose={handleClose} item={item} />
      <TableCharacter handleEdit={handleEdit} />
    </div>
  );
}
export default Characters;
