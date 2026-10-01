
import { Route, Routes } from 'react-router-dom';
import Main from '../pages/client/main/Main';
import Detail from '../pages/client/detail/Detail';
import Play from '../pages/client/watch/Play';
import Search from '../pages/client/search/Search';

function ClientRouters() {
    const routers = [
        {
            path : "/",
            element : <Main />
        },
        {
            path : "/detail/:id",
            element : <Detail />
        },
        {
            path : "/play/:id",
            element : <Play />
        },
        {
            path : "/search",
            element : <Search />
        },
        {
            path : "/phim-le",
            element : <Search />
        },
        {
            path : "/phim-bo",
            element : <Search />
        },
        {
            path : "/the-loai/:id",
            element : <Search />
        },
        {
            path : "/quoc-gia/:id",
            element : <Search />
        }
    ];
    return (
        <Routes>
            {
                routers.map((item,index) => (
                    <Route key={index} path={item.path} element={item.element} />
                ))
            }
        </Routes>
    );
}

export default ClientRouters;
