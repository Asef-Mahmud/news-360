import { createBrowserRouter } from "react-router";
import Header from "../Components/Header";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Components/Pages/Home";
import Categories from "../Components/Pages/Categories";


const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <HomeLayout></HomeLayout>,
            children:[
                {
                    path:'',
                    element:<Home></Home>
                },
                {
                    path: '/category/:id',
                    element: <Categories></Categories>,
                    loader: () => fetch('/news.json').then(response => response.json())
                }
            ]
        },
        {
            path: '/auth',
            element: <h2>Authentication Layout</h2>,
        },
        {
            path: '/news',
            element: <h2>News Layout</h2>,
        },
        {
            path: '/*',
            element: <h2>Error</h2>,
        },

    ]
)

export default router;