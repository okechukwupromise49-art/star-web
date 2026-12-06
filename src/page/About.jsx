import { Link } from "react-router-dom"
//import {Client } from "../component/Client"

import { Footer } from "../component/Footer"
import { NavBar } from "../component/NarBars"
import { Heading } from "../component/Header"
import { FAQ } from "../component/FAQ"
import { WhyChooseUs } from "../component/WhyChooseUs"



export function About(){
    return(
        <>
          <Heading/>
          <NavBar/>
          <WhyChooseUs/>
          <FAQ/>
          {/*<Client/>*/}
          <Footer/>
          

        </>
    )
}