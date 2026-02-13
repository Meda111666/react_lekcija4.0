import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import useFetch from "./utils/useFetch";
import CardComponents from "./components/CardComponents";

axios.defaults.baseURL = "https://dummyjson.com";

function App() {
  const { data, loading } = useFetch();
  
  // useEffect(() => {
  //   ProductService.getAllProducts()
  //     .then((response) => {
  //       console.log(response)
  //     })
  //     .catch((error) => console.log(error));
  // },[])

  // useEffect(() => {
  //   ProductService.getSingleProduct(1)
  //     .then((response) => {
  //       console.log(response);
  //     })
  //     .catch((error) => console.log(error));
  // }, []);

  return (
    <div className="container mx-auto flex flex-col items-center justify-center ">
      <h1 className="text-[60px] text-green-500 font-extrabold my-[30px]">
        Navbar
      </h1>

      {/* products */}
      <div className="grid grid-cols-4 gap-5">
        {loading ? 
          data.map((product) => {
            
             return  <CardComponents key={product.id} product={product}  />

          })
              
          : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default App;
