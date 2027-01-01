import { useQuery } from '@tanstack/react-query'
import axios from 'axios'


export default function useProucts() {
  const {data , isLoading,isError,refetch}=useQuery({
        queryKey:['products'],
        queryFn:async ()=> await axios.get("/api/products").then((res)=> res.data.data)
    })
  return {
    products:data,
    productsIsLoading:isLoading,
    productsIsError:isError,
    productsRefetch:refetch

  }
}
