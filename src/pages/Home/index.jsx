
import React from 'react'
import Footer from '@/component/Footer/Footer'
import Navbar from '@/component/Navbar/Navbar'
import TrendingProducts from '@/component/TredingProducts/TrendingProducts'
import OurProducts from '@/component/ourProducts/ourProducts'
import Reveiw from '@/component/Testimonal/Reveiw'
import Freeproducts from '@/component/Freeproducts/Freeproducts'

function Home() {
  return (
  <>
    <Navbar/>
     <TrendingProducts/>
     <OurProducts/>
     <Freeproducts/>
     <Reveiw/>
    <br /><br /><br />
  <Footer/>


  
  
  
  </>
  )
}

export default Home