import React from 'react'
import Header from './Header'
import Header2 from './Header2'
import Section from './Section'
import Section2 from './Section2'
import Section2Element from './Section2Element'
import Section3 from './Section3'
import Section4 from './Section4'
import Footer from './Footer'


const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Header/>
      <Header2/>
      <Section/>
      <Section2/>
      <div  className='h-[40vh] w-[80vw] flex justify-around bg-[#FFFFFF] items-center ml-[150px]'>
      <Section2Element src="/Bestseller.webp" alttxt="Best seller"/>
      <Section2Element src="/Drinks.webp" alttxt="Drinks" />
      <Section2Element src="/Food.webp"  alttxt="Food"/>
      <Section2Element src="/Merchandise.webp" alttxt="Merchandise"/>
      <Section2Element src="/CoffeeAtHome.webp" alttxt="Coffe At Home"/>
      <Section2Element src="/ReadyToEat.webp"  alttxt="Ready To Eat"/>
      </div>
      <Section3/>
      <Section4/>
      <Footer/>
      
    </div>
  )
}

export default App
