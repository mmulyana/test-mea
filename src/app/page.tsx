import FormLogin from "@/features/auth/components/form-login"

export default function Home() {
  return (
    <div className="auth__wrapper">
      <img className="auth__img" src={'https://i.pinimg.com/564x/67/df/00/67df007229077fd865d731bf53ea7a9a.jpg'}/>
      <FormLogin />
    </div>
  )
}
