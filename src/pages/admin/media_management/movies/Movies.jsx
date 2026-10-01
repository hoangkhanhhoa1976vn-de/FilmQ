import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalMovie from "./ModalMovie";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableMovie from "./TableMovie";
import logo from "../../../../assets/logo.png";

const inner = { name: "", description: "", duration: "", listcate: [], countryID:"", authorID:"", listActor:[],listCharacter:[],createAt: new Date(),planID:"",typeID:"",imgUrl:logo };
function Movies() { 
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

  const handleSelect = (name, value) => {
    setItem({ ...item, [name]: value });
  };

  const validation = () => {
    const newError = {};
    newError.name = item.name ? "" : "Please enter your name";
    newError.description = item.description ? "" : "Please enter your description";
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) {
       console.log(error);
        return;
    }
    if(item.id){
      await updateDocument("Movies",item);
    }
    else{
      await addDocument("Movies", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Movies" buttonName="ADD MOVIE" handleClickOpen={handleClickOpen} />
      <ModalMovie setItem={setItem} error={error} addItem={addItem} handleInput={handleInput} handleSelect={handleSelect} open={open} handleClose={handleClose} item={item} handleImg={handleImg} />
      <TableMovie handleEdit={handleEdit} />
    </div>
  );
}
export default Movies;
