import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { Autocomplete, TextField } from "@mui/material";
import { PlansContext } from "../../../../contexts/PlanProvider";
import { MovieTypesContext } from "../../../../contexts/MovieTypeProvider";
import { AuthorsContext } from "../../../../contexts/AuthorProvider";
import { countries } from "../../../../utils/Contants";
import { MdCategory, MdPerson, MdCancel } from "react-icons/md";
import ModalChoose from "./ModalChoose";
import { CategoriesContext } from "../../../../contexts/CategoryProvider";
import { ActorsContext } from "../../../../contexts/ActorProvider";
import { CharactersContext } from "../../../../contexts/CharacterProvider";
import { type } from "firebase/firestore/pipelines";
import { log } from "firebase/firestore/lite/pipelines";


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ModalMovie({
  open,
  handleClose,
  handleInput,
  handleSelect,
  addItem,
  error,
  item,
  setItem,
  handleImg,
}) {
  const plans = React.useContext(PlansContext) || [];
  const types = React.useContext(MovieTypesContext) || [];
  const authors = React.useContext(AuthorsContext) || [];
  const categories = React.useContext(CategoriesContext);
  const characters = React.useContext(CharactersContext);
  const actors = React.useContext(ActorsContext);
  const [type,settype] = React.useState("");
 

  const [openCatModal, setOpenCatModal] = React.useState(false);
  const [selectedCats, setSelectedCats] = React.useState([]);

  

  const handleChoose = (type) => {
    switch (type) {
      case "categories":
        setSelectedCats(categories);
        settype("categories");
        break;
      case "characters":
        setSelectedCats(characters);
        settype("characters");
        break;
      case "actors":
        setSelectedCats(actors);
        settype("actors");
        break;

      default:
        break;
    }
    setOpenCatModal(true);
    
  };

  const handleClickChoose = (id) => {
    setItem((pre) => {
      switch (type) {
        case "categories":
          return {...pre , listcate : toggle(pre.listcate, id) } ;

        case "characters":
          return {...pre , listCharacter : toggle(pre.listCharacter, id) } ;
        case "actors":
          return {...pre , listActor : toggle(pre.listActor, id) } ;

        default:
          break;
      }
    });
  };

  const toggle = (data, id) => {
    return data.includes(id) ? data.filter((c) => c !== id) : [...data, id];
  };
  console.log(item);
  
  return (
    <React.Fragment>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          {item?.id ? "Modal Edit Movie" : "Modal Add Movie"}
        </DialogTitle>
        <DialogContent>
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-1">
              <TextField
                name="name"
                sx={{ mt: 2 }}
                value={item.name}
                fullWidth
                label="Name"
                variant="outlined"
                onChange={handleInput}
                helperText={error.name}
                error={!!error.name}
              />
              <TextField
                multiline
                rows={3}
                name="description"
                sx={{ mt: 2 }}
                value={item.description}
                fullWidth
                label="Description"
                variant="outlined"
                onChange={handleInput}
                helperText={error.description}
                error={!!error.description}
              />
              <TextField
                name="duration"
                sx={{ mt: 2 }}
                value={item.duration || ""}
                fullWidth
                label="Duration (Minutes)"
                variant="outlined"
                onChange={handleInput}
              />

              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="col-span-1">
                  <Autocomplete
                    options={plans}
                    getOptionLabel={(option) =>
                      option.name || option.title || option.id || ""
                    }
                    value={plans.find((p) => p.id === item.planID) || null}
                    onChange={(e, newValue) =>
                      handleSelect("planID", newValue ? newValue.id : null)
                    }
                    renderInput={(params) => (
                      <TextField {...params} label="Find the plan" />
                    )}
                  />
                </div>
                <div className="col-span-1">
                  <Autocomplete
                    options={types}
                    getOptionLabel={(option) => option.name || option.id || ""}
                    value={types.find((t) => t.id === item.typeID) || null}
                    onChange={(e, newValue) =>
                      handleSelect("typeID", newValue ? newValue.id : null)
                    }
                    renderInput={(params) => (
                      <TextField {...params} label="Find movieType" />
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="col-span-1">
                  <Autocomplete
                    options={authors}
                    getOptionLabel={(option) => option.name || option.id || ""}
                    value={authors.find((a) => a.id === item.authorID) || null}
                    onChange={(e, newValue) =>
                      handleSelect("authorID", newValue ? newValue.id : null)
                    }
                    renderInput={(params) => (
                      <TextField {...params} label="Find the author" />
                    )}
                  />
                </div>
                <div className="col-span-1">
                  <Autocomplete
                    options={countries}
                    getOptionLabel={(option) => option}
                    value={item.countryID || null}
                    onChange={(e, newValue) =>
                      handleSelect("countryID", newValue || null)
                    }
                    renderInput={(params) => (
                      <TextField {...params} label="Find the country" />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="col-span-1 border-l pl-4 flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-700 text-lg">Categories</span>
                  <button
                    type="button"
                    onClick={() => setOpenCatModal(true)}
                    className="bg-gray-600 text-white p-1 rounded-md"
                  >
                    <MdCategory onClick={() => handleChoose("categories")} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.listcate.map(cat => (
                    <div key={cat} className="relative bg-gray-300 px-3 py-1 rounded-md border border-gray-400 text-sm">
                      {categories?.find(e => e.id == cat)?.name}
                      <span 
                        className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full cursor-pointer"
                        onClick={() => setItem(pre => ({ ...pre, listcate: pre.listcate.filter(c => c !== cat) }))}
                      >
                        <MdCancel size={20} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-700 text-lg">Actors</span>
                  <button className="bg-gray-600 text-white p-1 rounded-md">
                    <MdPerson onClick={() => handleChoose("actors")} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.listActor?.map(actorId => {
                    const actor = actors?.find(a => a.id === actorId);
                    return (
                      <div key={actorId} className="relative w-12 h-12 rounded-full border border-gray-400">
                        <img
                          src={actor?.imgUrl || "https://i.pravatar.cc/100?img=11"}
                          className="w-full h-full rounded-full object-cover"
                          title={actor?.name}
                          alt="actor"
                        />
                        <span 
                          className="absolute -top-1 -right-1 text-red-500 bg-white rounded-full cursor-pointer"
                          onClick={() => setItem(pre => ({ ...pre, listActor: pre.listActor.filter(a => a !== actorId) }))}
                        >
                          <MdCancel size={20} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-700 text-lg">Character</span>
                  <button className="bg-gray-600 text-white p-1 rounded-md">
                    <MdPerson onClick={() => handleChoose("characters")} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.listCharacter?.map(charId => {
                    const character = characters?.find(c => c.id === charId);
                    return (
                      <div key={charId} className="relative w-12 h-12 rounded-full border border-gray-400">
                        <img
                          src={character?.imgUrl || "https://i.pravatar.cc/100?img=13"}
                          className="w-full h-full rounded-full object-cover"
                          title={character?.name}
                          alt="character"
                        />
                        <span 
                          className="absolute -top-1 -right-1 text-red-500 bg-white rounded-full cursor-pointer"
                          onClick={() => setItem(pre => ({ ...pre, listCharacter: pre.listCharacter.filter(c => c !== charId) }))}
                        >
                          <MdCancel size={20} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImg}
                  className="w-full border-2 border-blue-500 rounded p-2 text-sm cursor-pointer"
                />
              </div>

              <div className="flex justify-center mt-4">
                {item.imgUrl ? (
                  <img
                    src={item.imgUrl}
                    alt="Preview"
                    className="w-full max-w-xs object-contain"
                  />
                ) : (
                  <div className="w-28 h-28 bg-gray-400 rounded-full flex items-center justify-center text-white overflow-hidden">
                    <MdPerson size={80} className="text-gray-100 mt-4" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="warning"
            onClick={handleClose}
            autoFocus
          >
            CANCEL
          </Button>
          <Button onClick={addItem} variant="contained" color="primary">
            {item.id ? "UPDATE" : "ADD"}
          </Button>
        </DialogActions>
      </Dialog>
      <ModalChoose
        open={openCatModal}
        handleClose={() => setOpenCatModal(false)}
        title={`Select ${type}`}
        selectedItems={type === "categories" ? categories : type === "characters" ? characters : actors}
        activeIds={type === "categories" ? (item.listcate || []) : type === "characters" ? (item.listCharacter || []) : (item.listActor || [])}
        handleClickChoose={handleClickChoose}
      />
    </React.Fragment>
  );
}
