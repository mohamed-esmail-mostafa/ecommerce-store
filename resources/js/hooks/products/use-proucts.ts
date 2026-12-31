import { useQuery } from '@tanstack/react-query'
import axios from 'axios'


export default function useProucts() {
  const {data , isLoading}=useQuery({
        queryKey:['products'],
        queryFn:async ()=> await axios.get("/api/products").then((res)=> res.data.data)
    })
  return {
    products:data,
    productsLoading:isLoading
  }
}
