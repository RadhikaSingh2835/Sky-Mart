import { useQuery } from "@tanstack/react-query";
import { getProductsDataApi } from "../api/ProductsAPI";

export const useProductApi = () => {
     let { data , isPending , error} = useQuery({
    queryKey : ['products'],
    queryFn: getProductsDataApi,
    staleTime : 1000 * 60 * 5, // 5 minutes
   });

   return { isPending , data , error }
}