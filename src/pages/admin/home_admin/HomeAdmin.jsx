import HeaderAdmin from "../../../components/admin/HeaderAdmin";
import NavBar from "../../../components/admin/NavBar";
import AdminRouters from "../../../routers/AdminRouters";

function HomeAdmin() {
    return (
        <div className="flex">
            <NavBar />
            <div className="flex-1">
                 <HeaderAdmin />
                <AdminRouters />
            </div>
        </div>
    );
}

export default HomeAdmin;