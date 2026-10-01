import { useState } from "react";
import SearchAdmin from "../../../../components/admin/SearchAdmin";
import ModalEpisode from "./ModalEpisode";
import { addDocument, updateDocument } from "../../../../services/fibaseService";
import TableEpisode from "./TableEpisode";

const inner = { episodeNumber: "", movieID: "", episodeUrl: "" };
function Episodes() {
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
    newError.episodeNumber = item.episodeNumber ? "" : "Please enter the episode number";
    newError.movieID = item.movieID ? "" : "Please select a movie";
    newError.episodeUrl = item.episodeUrl ? "" : "Please enter the episode URL";
    setError(newError);
    return Object.values(newError).some((e) => e !== "");
  };

  const addItem = async () => {
    if (validation()) return;
    if(item.id){
      await updateDocument("Episodes",item);
    }
    else{
      await addDocument("Episodes", item);
    }
    
    handleClose();
  };

  return (
    <div>
      <SearchAdmin titleName="List Episodes" buttonName="ADD EPISODE" handleClickOpen={handleClickOpen} />
      <ModalEpisode error={error} addItem={addItem} handleInput={handleInput} handleSelect={handleSelect} open={open} handleClose={handleClose} item={item} />
      <TableEpisode handleEdit={handleEdit} />
    </div>
  );
}
export default Episodes;
