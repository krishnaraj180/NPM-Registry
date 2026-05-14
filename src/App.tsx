import './App.css';
import DetailPage from './Pages/Details/DetailPage';
import HomePage from './Pages/Home/HomePage';
import SearchPage from './Pages/SearchPage';
import Root from './Components/Root';
import {  createBrowserRouter, RouterProvider } from 'react-router-dom';
import { SearchLoader } from './Pages/SearchLoader';
import { DetailsLoader } from './Pages/Details/DetailsLoader';
import { HomeLoader } from './Pages/Home/HomeLoader';


function App() {

  const router = createBrowserRouter([
    {
      path:"/",
      element:<Root />,
      children:[
        {
          index:true,
          element:<HomePage/>,
          loader:HomeLoader,
        },
        {
          path:"/search",
          element:<SearchPage />,
          loader:SearchLoader,
        },
        {
          path:"/packages/:name",
          element:<DetailPage/>,
          loader:DetailsLoader
        }
      ]
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
