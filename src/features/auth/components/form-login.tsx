'use client'

import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { useLogin } from "../api/use-login"
import { useRouter } from "next/navigation"
import { FormEvent } from "react"
import { useAtom } from "jotai"
import { userAtom } from "@/store/user"
const schema = z.object({
  email: z.email(),
  password: z.string().min(8)
})

export default function FormLogin() {
  const { mutate: login } = useLogin()
  const router = useRouter()
  const [user, setUser] = useAtom(userAtom)

  const form = useForm<z.input<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  console.log(form.watch())

  const onLogin = (e: FormEvent) => {
    e.preventDefault()
    // console.log(form.getValues())
    const payload = form.getValues()
    login(payload, {
      onSuccess: (data) => {
        // console.log("res", data.data)
        setUser(data.data.data)
        router.replace("/app")
      }
    })
  }

  return (
    <div className="auth__form__wrapper">
      <form onSubmit={onLogin} className="auth__form__form">
        <p>Silahkan masuk ke komunitas Mea</p>
        <div style={{ gap: '8px', display: 'flex', flexDirection: 'column', width: '100%' }}>
          <label style={{ fontSize: "12px" }} htmlFor="email">Email</label>
          <input id="email" placeholder="email" {...form.register("email")} className="auth__form__input" />
        </div>
        <div style={{ gap: '8px', display: 'flex', flexDirection: 'column', width: '100%' }}>
          <label style={{ fontSize: "12px" }} htmlFor="password">Password</label>
          <input id="password" placeholder="password" {...form.register("password")} className="auth__form__input" />
        </div>
        <button className="auth__form__btn btn" onClick={onLogin}>Login</button>
      </form>
    </div>
  )
}