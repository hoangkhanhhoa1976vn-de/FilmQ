import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalSection from "./ModalSection";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableSection from "./TableSection";
import logo from "../../../../assets/logo.png";

const inner = { title: "", movieID: "", imgUrl: logo };
function Sections() {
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

  const handleImg = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setItem({ ...item, imgUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const validation = () => {
    const newError = {};
    newError.title = item.title ? "" : "Please enter the title";
    newError.movieID = item.movieID ? "" : "Please select a movie";
    // imgUrl has a default logo, so usually we don't strict validate it unless required
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("Sections",item);
    }
    else{
      await addDocument("Sections", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Sections" buttonName="ADD SECTION" handleClickOpen={handleClickOpen} />
      <ModalSection error={error} addItem={addItem} handleInput={handleInput} handleSelect={handleSelect} handleImg={handleImg} open={open} handleClose={handleClose} item={item} />
      <TableSection handleEdit={handleEdit} />
    </div>
  );
}
export default Sections;
