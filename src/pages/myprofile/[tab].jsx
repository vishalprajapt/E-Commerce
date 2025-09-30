import React, { useEffect } from 'react';
import Tshirt from '@/component/product-page/Tshirt';
import { useRouter } from 'next/router';
import Hoodies from '@/component/product-page/Hoodies';
import Sctiker from '@/component/product-page/Sctiker';
import Mugs from '@/component/product-page/Mugs';

function tab() {
  const router=useRouter();
  const {tab}=router.query

  console.log("tabdta",tab)

    const rerenderComponent=()=>{

      switch(tab){
        case "T-Shirt":
          return <Tshirt/>
          case 'Hoodies':
            return <Hoodies/>
            case 'Sctikers':
              return <Sctiker/>
              case 'Mugs':
              return <Mugs/>
          default:
            return <h2>my name vishal</h2>
      }
    }



  return (
   <>
   {rerenderComponent()}
   </>
  )
}

export default tab