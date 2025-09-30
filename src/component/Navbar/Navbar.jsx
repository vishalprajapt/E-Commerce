import React, { useState ,useRef} from 'react';
// import './Navbar.css';
import { FaCartShopping } from "react-icons/fa6";
import { useRouter } from 'next/router';



const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const productname=["T-Shirt","Hoodies", "Sctikers","Mugs"]
  const refcatainer=useRef(null)

  const router= useRouter()

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };


  console.log("refcatainer",refcatainer.current)
  const handlecategory=(item)=>{
    router.push(`/myprofile/${item}`)
  }

  const handleside=()=>{
    if (refcatainer.current){
      if(refcatainer.current.style.display=="none"){
        refcatainer.current.style.display="block"
      }else{
        refcatainer.current.style.display="none"
      }
    }
  }

  return (
    <>
      {/* <nav className="navbar"> */}
        <div className="navbar-container">

         <div className='data-nav'>
           {/* <div className="navbar-logo"> */}
          <img src="./vishal-mega2.png" alt="" style={{width:"100px"}} onClick={()=>router.push("/")} />
          {/* </div> */}

          {/* Hamburger Icon */}
          <div className="navbar-hamburger"  onClick={toggleSidebar}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          {/* Desktop Menu */}
          <ul className="navbar-menu">
            {productname.map((item)=>{
              return(
                  <li onClick={()=>handlecategory(item)}>{item}</li>
              )
            })}
           
          </ul>
         </div>

          <div className="navbar-right">
           <button onClick={handleside} ><FaCartShopping/></button>
          </div>
        </div>
      {/* </nav> */}
      <div ref={refcatainer} style={{position:"absolute", top:"100px", right:"10px", width:"150px", height:"200px", background:"blue", display:"none"}}>
        <button>x</button>
        <h2>vishal</h2>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button onClick={toggleSidebar} className="close-btn">&times;</button>
        <a href="/product1" onClick={toggleSidebar}>Product 1</a>
        <a href="/product2" onClick={toggleSidebar}>Product 2</a>
        <a href="/product3" onClick={toggleSidebar}>Product 3</a>
         <button><FaCartShopping/></button>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Navbar;
