import DarkVeil from "@/components/DarkVeil";
import { LoginForm } from "@/components/LoginForm";

const Login=()=>{
    return(
       <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
         <DarkVeil style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
          <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10" style={{ position: 'relative', zIndex: 10 }}>
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
    </div>
    )
}
export default Login;