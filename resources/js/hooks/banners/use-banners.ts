import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export default function useBanners() {
    const { data, isError, isLoading, refetch } = useQuery({
        queryKey: ["banners"],
        queryFn: async () => await axios.get("/api/banners").then((res) => res.data.data)
    })
    return {
      banners:data,
      bannersIsError:isError,
      bannersIsLoading:isLoading,
      bannersRefetch:refetch
    }
}
