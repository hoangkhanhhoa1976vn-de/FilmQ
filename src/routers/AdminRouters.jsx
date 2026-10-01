import Categories from '../pages/admin/metadata/categories/Categories';
import MovieTypes from '../pages/admin/metadata/movie_types/MovieTypes';
import Countries from '../pages/admin/metadata/countries/Countries';
import Movies from '../pages/admin/media_management/movies/Movies';
import Episodes from '../pages/admin/media_management/episodes/Episodes';
import Sections from '../pages/admin/media_management/sections/Sections';
import Packages from '../pages/admin/vip/packages/Packages';
import Features from '../pages/admin/vip/features/Features';
import Plans from '../pages/admin/vip/plans/Plans';
import Authors from '../pages/admin/cast_crew/authors/Authors';
import Characters from '../pages/admin/cast_crew/characters/Characters';
import Actors from '../pages/admin/cast_crew/actors/Actors';
import { Route, Routes } from 'react-router-dom';

function AdminRouters() {
    const routers = [
        {
            path : "/categories",
            element : <Categories />
        },
        {
            path : "/movietype",
            element : <MovieTypes />
        },
        {
            path : "/countries",
            element : <Countries />
        },
        {
            path : "/movies",
            element : <Movies />
        },
        {
            path : "/episodes",
            element : <Episodes />
        },
        {
            path : "/sections",
            element : <Sections />
        },
        {
            path : "/packages",
            element : <Packages />
        },
        {
            path : "/features",
            element : <Features />
        },
        {
            path : "/plans",
            element : <Plans />
        },
        {
            path : "/authors",
            element : <Authors />
        },
        {
            path : "/characters",
            element : <Characters />
        },
        {
            path : "/actors",
            element : <Actors />
        }
    ]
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

export default AdminRouters;
