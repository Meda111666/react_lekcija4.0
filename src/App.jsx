import { useEffect } from "react";
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';
import ProductService from "./services/productService";
import axios from "axios";

axios.defaults.baseURL = "https://dummyjson.com"


function App() {
  
  

// useEffect(() => {
//   ProductService.getAllProducts()
//     .then((response) => {
//       console.log(response)
//     })
//     .catch((error) => console.log(error));
// },[])

useEffect(() => {
  ProductService.getSingleProduct(1)
    .then((response) => {
      console.log(response)
    })
    .catch((error) => console.log(error));
},[])
 

  return (

   
    <div className="container mx-auto flex flex-col items-center justify-center ">
      <h1 className="text-[60px] text-green-500 font-extrabold my-[30px]">Lodo App</h1>

    

    </div>
    
    
      

  
  )
}

export default App
