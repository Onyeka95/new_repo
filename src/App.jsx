import Header from "./assets/component/Header";
import Footer from "./assets/component/Footer";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HeroSection from "./assets/Home/HeroSection";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

function Layout() {
  return(
    <div className="flex flex-col min-h-screen">
      <Header/>
      <HeroSection/>
      <userProfile/>
      <main className= "container mx-auto px-4 py-6 bg-yellow-500">
        <Outlet/>
      </main>
      <Footer/>
    </div>
    
  )
}
const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      { path: "/", element: <Home />},
      { path: "/about", element: <About/>},
      { path: "/contact", element: <Contact/>},
      { path: "/Footer", element: <Footer/>}
    
      


    ]
  }
])

function App(){
  return <RouterProvider router={router} />
}
 
export default App;