import React from 'react'
import './header.css'
function Header() {
  return (
    <div>
      <header className='container'>
        <img src="public/Group 20.png" alt="img" />
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Menu</a><i class="fa-solid fa-chevron-down"></i></li>
                <li><a href="#">Services </a><i class="fa-solid fa-chevron-down"></i></li>
                <li><a href="#">Offers</a></li>
            </ul>
        </nav>
         <button><i class="fa-solid fa-phone-volume"></i> Contact</button>
      </header>
    </div>
  )
}

export default Header
