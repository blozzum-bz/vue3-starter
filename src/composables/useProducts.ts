import { useQuery } from '@tanstack/vue-query'
import { getProducts } from '@/api/products'

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: getProducts,   // เรียกผ่าน layer API
    staleTime: 1000 * 60,   // cache 1 นาที
  })
}
