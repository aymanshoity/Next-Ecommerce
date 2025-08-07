import Axios from "@/utils/Axios/axios";

const country_api_key = process.env.NEXT_PUBLIC_COUNTRY_API_KEY;
console.log(country_api_key)
if (!country_api_key) {
      throw new Error("COUNTRY_API_KEY is not defined in the environment variables.")
   }
const getConfig = () => {
  
   
  const config = {
    headers: {
      'X-CSCAPI-KEY': `${country_api_key}`,
    },
  };

  return config;
};

export const getAllCountries = async ({ queryKey }: { queryKey: [string]}) => {
  
  const config = getConfig();
  const response = await Axios.get(`https://api.countrystatecity.in/v1/countries`, config);
  // console.log(response)
  if (response.status === 200) {
   // console.log(response.data)
    return response?.data;
  }
};
export const getSpecificCountryStates = async ({ queryKey }: { queryKey: [string,{state:string}]}) => {
  const [, {state }] = queryKey;
  const config = getConfig();
  const response = await Axios.get(`https://api.countrystatecity.in/v1/countries/${state}/states`, config);
  console.log(response)
  if (response.status === 200) {
   console.log(response.data)
    return response?.data;
  }
};
export const getSpecificStateCities = async ({ queryKey }: { queryKey: [string,{state:string,city:string}]}) => {
  const [, {state,city }] = queryKey;
  const config = getConfig();
  const response = await Axios.get(`https://api.countrystatecity.in/v1/countries/${state}/states/${city}/cities`, config);
  console.log(response)
  if (response.status === 200) {
   console.log(response.data)
    return response?.data;
  }
};
// export const getAllCountries=async()=>{
//    try {
//     const config = getConfig();
//     const response = await Axios.get(`https://api.countrystatecity.in/v1/countries`, config);
//     console.log(response)
//     return response
//     //  if (response?.status === 200) {
//    //    return response.data;
//    //  }
//   } catch (error) {
//     console.log(error)
//     return false;
//   }
// }
// export const getSpecificCountryStates=async()=>{
//    try {
//     const config = getConfig();
//     const response = await Axios.get(`https://api.countrystatecity.in/v1/countries/IN/states`, config);
//     console.log(response)
//     return response
//     //  if (response?.status === 200) {
//    //    return response.data;
//    //  }
//   } catch (error) {
//     console.log(error)
//     return false;
//   }
// }
// export const getSpecificStateCities=async()=>{
//    try {
//     const config = getConfig();
//     const response = await Axios.get(`https://api.countrystatecity.in/v1/countries/IN/states/MH/cities`, config);
//     console.log(response)
//     return response
//     //  if (response?.status === 200) {
//    //    return response.data;
//    //  }
//   } catch (error) {
//     console.log(error)
//     return false;
//   }
// }