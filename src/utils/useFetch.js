import { useEffect, useState } from "react";
import ProductService from "../services/productService";

const useFetch = (uslov) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if(uslov === 'category'){
    ProductService.getProductByCategory()
      .then((response) => {
        setData(response.data.products);
        setLoading(true);
      })
      .catch((error) => console.log(error));
    } else {
      ProductService.getAllProducts()
      .then((response) => {
        setData(response.data.products);
        setLoading(true);
      })
      .catch((error) => console.log(error));
    }
  }, [ ]);


  return { data, loading };
};

export default useFetch;
