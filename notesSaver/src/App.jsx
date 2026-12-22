import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/navBar";
import Paste from "./components/paste";
import ViewPaste from "./components/ViewPaste";
import HomePage from "./components/homePage";

const router= createBrowserRouter(
  [
    {
      path:"/",
      element:

      <div>
        <Navbar />
        <HomePage />
      </div>
    },
    {
      path:"/pastes",
      element:

      <div>
        <Navbar />
        <Paste />
      </div>
    },
    {
      path:"/pastes/:id",
      element:

      <div>
        <Navbar />
        <ViewPaste />
      </div>
    }
    
  ]
);

function App() {
  
  return(
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
