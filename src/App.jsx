import { useContext } from "react";
import { AuthContext } from "./contexts/AuthProvider";
import HomeAdmin from "./pages/admin/home_admin/HomeAdmin"
import Home from "./pages/client/home/Home"

function App() {
    const { isLogin } = useContext(AuthContext);

  return (
    <>
      { isLogin?.role == "admin" ?  <HomeAdmin /> : <Home/> }
    </>
  )
}

export default App
