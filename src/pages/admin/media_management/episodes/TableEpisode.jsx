import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useContext, useMemo, useState } from "react";
import { EpisodesContext } from "../../../../contexts/EpisodeProvider";
import { deleteDocument } from "../../../../services/fibaseService";
import ModalDelete from "../../../../components/admin/ModalDelete";
import { MoviesContext } from "../../../../contexts/MovieProvider";
import TablePaginationDemo from "../../../../components/admin/TablePaginationDemo";

export default function TableEpisode({handleEdit}) {
    const data = useContext(EpisodesContext);
    const movies = useContext(MoviesContext);
    const [open, setOpen] = useState(false);
    const [idDelete,setidDDelete] = useState(null);
    // page
      const [page, setPage] = useState(0);
      const [rowsPerPage, setRowsPerPage] = useState(5);
    
      const handleChangePage = (event, newPage) => {
        setPage(newPage);
      };
    
      const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
      };
    
      const dataPage = useMemo(() => {
        return data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
      }, [page, data]);

    const handleClickOpen = (id) => {
      setOpen(true);
      setidDDelete(id);
    };

    const handleDelete = async () => {
      await deleteDocument("Episodes",idDelete);
      handleClose();
    }
  
    const handleClose = () => {
      setOpen(false);
    };

  return (
     <div className="p-5">
        <TableContainer component={Paper} sx={{ mt: 3}}>
      <Table sx={{ minWidth: 650 }} aria-label="episode table">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Episode Number</TableCell>
            <TableCell>MovieID</TableCell>
            <TableCell>Episode URL</TableCell>
            <TableCell align="center">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {
          dataPage?.map((row,index) => (
            <TableRow
              key={row.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {page * rowsPerPage + index + 1}
              </TableCell>
              <TableCell component="th" scope="row">
                {row.episodeNumber}
              </TableCell>
              <TableCell>{movies?.find(m => m.id === row.movieID)?.name || row.movieID}</TableCell>
              <TableCell>
                <a href={row.episodeUrl} target="_blank" rel="noreferrer" className="text-blue-500 underline">
                  {row.episodeUrl?.substring(0, 30)}{row.episodeUrl?.length > 30 ? "..." : ""}
                </a>
              </TableCell>
              <TableCell align="center">
                <Button onClick={()=> handleEdit(row)} variant="contained" color="primary">
                  <CiEdit />
                </Button>
                <Button color="error" onClick={() => handleClickOpen(row.id)} variant="contained" sx={{ ml : 2 }}>
                  <RiDeleteBin5Fill />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
       <TablePaginationDemo
                page={page}
                rowsPerPage={rowsPerPage}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
                count={data.length}
              />
    </TableContainer>
    <ModalDelete open={open} handleClose={handleClose} handleDelete={handleDelete} />
     </div>
  );
}
