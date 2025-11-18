import { api } from "@/api-client"
import { useMutation } from "@tanstack/react-query"

export const useLogin = () => {
  return useMutation({
    mutationFn: (payload: any) => api.post('/login', payload, {
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
    })
  })
}