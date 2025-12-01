import React from 'react'
import './nav.css'
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { BiMessageSquareX } from "react-icons/bi";
import { useState } from 'react';

function Nav() {

  const [ activeNav , setActiveNav] = useState("#")

  return (
    <nav>
    <a className={activeNav === "#" ? "active" : ""} href="#" onClick={() => setActiveNav("#")}><IoHomeOutline /></a>
    <a  className={activeNav === "#About" ? "active" : ""} href="#About"  onClick={() => setActiveNav("#About")}><LuUserRound /></a>
    <a className={activeNav === "#services" ? "active" : ""} href="#services" onClick={() => setActiveNav("#services")}><BiBook /></a>
    <a className={activeNav === "#projects" ? "active" : ""} href="#projects" onClick={() => setActiveNav("#projects")}><RiServiceLine /></a>
    <a className={activeNav === "#Contact" ? "active" : ""} href="#Contact" onClick={() => setActiveNav("#Contact")}><BiMessageSquareX /></a>
    </nav>
  )
}

export default Nav

