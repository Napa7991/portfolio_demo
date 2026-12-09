import { useState } from "react"
export const Header = () => {
  const [isOpen,setIsOpen] =useState(false)
  return (
    <header className="flex flex-wrap items-center justify-between shadow-md mb-2 px-2 sticky top-0 z-50 bg-white/80 backdrop-blur">
      <div className="logo flex gap-3">
        <span>Logo</span>
        <span>Title</span>
      </div>
      {/* #r Hamburger button: visible on mobile, hidden on desktop */}
      <button className="lg:hidden" onClick={()=>setIsOpen(!isOpen)}>
        {isOpen? 'X':'☰'}
      </button>
      <nav className={`${isOpen?"flex":"hidden"} w-full flex-col  lg:flex lg:w-auto lg:flex-row`}>
        <ul className="flex w-full flex-col gap-2 lg:flex-row">
          <li><a href="#home">Home</a></li>
          <li><a href="#project1">Projects</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}
