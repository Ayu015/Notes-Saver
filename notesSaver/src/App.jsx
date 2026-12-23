import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/navBar";
import Paste from "./components/paste";
import ViewPaste from "./components/ViewPaste";
import HomePage from "./components/homePage";
import { ThemeProvider } from "./context/ThemeContext.jsx";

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
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
