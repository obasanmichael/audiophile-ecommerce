import Footer from "../components/Footer";
import NavBar from "../components/NavBar"
import { Outlet } from "react-router-dom";


const MainLayout = () => {
  return (
      <div className="min-h-screen flex flex-col">
          <NavBar />
          <main className="flex-1">
              <Outlet />
          </main>
          <Footer />
    </div>
  )
}

export default MainLayout