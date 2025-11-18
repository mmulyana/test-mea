import { api } from "@/api-client"
import { useQuery } from "@tanstack/react-query"

export const useGetCourse = (user_id: string | number | any, course_id?: string) => {
  return useQuery({
    queryFn: () => {
      return api('/course', {
        params: {
          user_id,
          course_id
        }
      })
    },
    queryKey: ['courses-detail', user_id, course_id],
    enabled: !!user_id && !!course_id
  })
}