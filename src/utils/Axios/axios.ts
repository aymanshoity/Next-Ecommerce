import axios from "axios";

let baseUrl= "https://nest-ecommerce-production.up.railway.app";
 const Axios= axios.create({
   baseURL:baseUrl,
})

export default Axios;