import axios from "axios";

// let baseUrl= "https://nest-ecommerce-production.up.railway.app/api/v1/";
let baseUrl= "http://localhost:8000";
 const Axios= axios.create({
   baseURL:baseUrl,
})

export default Axios;