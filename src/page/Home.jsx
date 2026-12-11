import { Link } from "react-router-dom"


//import { Client } from "../component/Client"
import { Service } from "../component/Service"
import { Footer } from "../component/Footer"
import { NavBar } from "../component/NarBars"
import { Heading } from "../component/Header"

import { Portfolio } from "../component/Portfolio"
import { Stat } from "../component/Stat"
import { FAQ } from "../component/FAQ"
import { WhyChooseUs } from "../component/WhyChooseUs"
export function Home(){
    return(
        <>
          <Heading/>
          <NavBar/>
         {/**<Client/> */}
        <WhyChooseUs/>
         <Service/>
         <Stat/>
         <Portfolio/>
         <FAQ/>
         
          <Footer/>
          

        </>
    )
}