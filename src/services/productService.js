import axios from "axios";

class ProductService {
  static getAllProducts = () => axios.get("/products?limit=50&skip=80");
  static getProductByCategory = (category) => axios.get(`/products/category/smartphones`);
  static getSingleProduct = (id) => axios.get(`/products/${id}`);
}

export default ProductService;
