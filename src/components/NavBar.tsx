import { useState } from 'react';
import menu from '../assets/icons/menu.svg'
import cart from '../assets/icons/cart.svg'
import audiophile from '../assets/icons/audiophile.svg'
import Container from './Container';
import { Link } from 'react-router-dom';


const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
      <Container className='bg-black border-b border-white/10'>
          <div className='flex justify-between items-center bg-transparent'>
              <button onClick={() => setIsOpen(!isOpen)}><img src={menu} alt="nav_menu" /></button>
              <Link to={'/'}><img src={audiophile} alt="" /></Link>
              <button><img src={cart} alt="" /></button>
          </div>  
      </Container>
  )
}

export default NavBar