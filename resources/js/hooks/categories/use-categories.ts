import { useQuery } from '@tanstack/react-query'
import axios from 'axios'


export default function useCategories() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => await axios.get("/api/categories").then((res) => res.data.data)
  })
  return {
    categories: data,
    categoriesIsLoading: isLoading,
    categoriesIsError: isError,
    categoriesRefetch: refetch
  }
}
