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
import { useContext, useState, useMemo } from "react";
import { AuthorsContext } from "../../../../contexts/AuthorProvider";
import ModalDelete from "../../../../components/admin/ModalDelete";
import TablePaginationDemo from "../../../../components/admin/TablePaginationDemo";
import { deleteDocument } from "../../../../services/fibaseService";

export default function TableAuthor({ handleEdit }) {
  const data = useContext(AuthorsContext);
  const [open, setOpen] = useState(false);
    const [idDelete, setidDDelete] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const handleChangePage = (event, newPage) => { setPage(newPage); };
  const handleChangeRowsPerPage = (event) => { setRowsPerPage(parseInt(event.target.value, 10)); setPage(0); };
  const dataPage = useMemo(() => { return data?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) || []; }, [page, data, rowsPerPage]);
  const handleClickOpen = (id) => {
    setOpen(true);
    setidDDelete(id);
  };
  const handleDelete = async () => {
    try {
      await deleteDocument("Authors", idDelete);
      alert("Đã xóa thành công!");
    } catch (error) {
      alert("Lỗi không xóa được: " + error.message);
    }
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <div className="p-5">
      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="author table">
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Img</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {dataPage?.map((row, index) => (
              <TableRow
                key={row.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {page * rowsPerPage + index + 1}
                </TableCell>
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>

                <TableCell>{row.description}</TableCell>
                <TableCell component="th" scope="row">
                  <img src={row.imgUrl} className="h-10 w-10 " alt="" />
                </TableCell>
                <TableCell align="center">
                  <Button
                    onClick={() => handleEdit(row)}
                    variant="contained"
                    color="primary"
                  >
                    <CiEdit />
                  </Button>
                  <Button
                    color="error"
                    onClick={() => handleClickOpen(row.id)}
                    variant="contained"
                    sx={{ ml: 2 }}
                  >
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
        count={data?.length || 0}
      />
    </TableContainer>
      <ModalDelete
        open={open}
        handleClose={handleClose}
        handleDelete={handleDelete}
      />
    </div>
  );
}



