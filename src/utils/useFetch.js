import { useEffect,useState } from "react";
import ProductService from "../services/productService";

const useFetch = () => {
    const[data, setData] = useState([]);
    const[loading, setLoading] = useState(false);

      useEffect(() => {
      ProductService.getAllProducts()
        .then((response) => {
          setData(response.data.products);
          setLoading(true);
          
        })
        .catch((error) => console.log(error));
    },[])

  return { data, loading };
};

export default useFetch;
