import Hero from "../components/Hero"
import Menu from "../components/Menu"
import Navbar from "../components/Navbar"
import Services from "../components/Services"

const Home = () => {
  return (
    <>
        <Navbar cartCount={2}/>
        <Hero />
        <Services />
        <Menu />
    </>
  )
}

export default Home