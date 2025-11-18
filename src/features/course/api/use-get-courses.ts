import { api } from "@/api-client"
import { useQuery } from "@tanstack/react-query"

export const useGetCourses = (userId: string | number | any) => {
  return useQuery({
    queryFn: () => {
      return api(`/user/${userId}/courses/active`)
    },
    queryKey: ['courses'],
    enabled: !!userId
  })
}