import React, { useEffect, useState } from 'react'
import Category from './Category'
import './App.css'
import axios from 'axios'
import Header from './Header'

const App = () => {

   

  let [finalCategory,setFinalCategory]=useState([]);
  let [finalPro,setFinalPro]=useState([]);
  let [catName, setcatName]=useState('');
  let getCategory=()=>{
    axios.get('https://dummyjson.com/products/categories')
    .then((res)=>res.data)
    .then((finalRes)=>{
      setFinalCategory(finalRes)
    })
  }

  let getProduct=()=>{
    axios.get('https://dummyjson.com/products')
    .then((proRes)=>proRes.data)
    .then((finalRes)=>{
      setFinalPro(finalRes.products)
    })
  }

  useEffect(()=>{
    getCategory();
    getProduct();
  },[])

  useEffect(()=>{
    if(catName!=="")
    {
     
 axios.get(`https://dummyjson.com/products/category/${catName}`)
    .then((proRes)=>proRes.data)
    .then((finalRes)=>{
      setFinalPro(finalRes.products)
    })
    }
    
  },[catName])


let Pitem=finalPro.map((products,items)=>{
  return(
<ProductItems key={items} pdata={products}/>
  )
})



  return (
     <>
     <Header/>
     <div className='py-[40px]'>

      <div className='max-w-[1320px] mx-auto'>
        <h1 className='text-center text-[40px] font-bold mb-[30px]'>Our Products</h1>
       <div className='grid grid-cols-[30%_auto]'>
         <div>
            <Category finalCategory={finalCategory} setcatName={setcatName}/>
         </div>
         <div className='grid grid-cols-3 gap-4 text-center'>
          
       {
       finalPro.length>=1 ?
       Pitem
      :
      'No Product Found'
      }
         </div>
         
       </div>
      </div>

     </div>
      
      </>
    
     
  )
}

export default App

function ProductItems({pdata})
{
  return(
    
          <div className='shadow-lg pb-4'>
            <img src={pdata.thumbnail}></img>
            <h4>
              {pdata.title}
            </h4>
            <b>
              {pdata.price}
            </b>

          </div>
        
  )
}