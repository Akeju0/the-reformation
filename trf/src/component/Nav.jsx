import React from 'react'

function Nav() {
  return (
    <div className="gen-nav">
        <div className="first-nav border-b flex-wrap border-gray-300 flex justify-between items-center mx-5 my-4">
        <div className="logo">
            <h1 className='text-2xl font-bold'>Reformation</h1>
        </div>

        <div className="nav-items flex flex-wrap gap-5">
            <a href="#">Sustainability</a>
            <a href="#">Our Stores</a>
            <a href="#">Sign In</a>
        </div>
        
    </div>

    <div className="second-nav border-b pb-2 flex-wrap flex justify-between">
        <div className="links flex mb-10 md:mb-0 flex-wrap space-x-3">
        <a href="#">New</a>
        <a href="#">Clothing</a>
        <a href="#">Dresses</a>
        <a href="#">Tops</a>
        <a href="#">Jeans</a>
        <a href="#">Sweaters</a>
        <a href="#">Weddings</a>
        <a href="#">Shoes</a>
        <a href="#">Accessories</a>
        <a href="#">Holiday</a>
        <a href="#">Curated</a>
        </div>

        <div className="search">
            <input className='outline-none border-b border-gray-400
            ' type="search" placeholder='Search'/>
        </div>
        
    </div>
    </div>
    
  )
}

export default Nav;