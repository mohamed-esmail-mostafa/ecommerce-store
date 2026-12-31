import { useQuery } from '@tanstack/react-query'
import axios from 'axios'


export default function useCategories() {
    const {data , isLoading}=useQuery({
        queryKey:['categories'],
        queryFn:async ()=> await axios.get("/api/get/categories").then((res)=> res.data.data)
    })
  return {
    categories:data,
    categoriesLoading:isLoading
  }
}
