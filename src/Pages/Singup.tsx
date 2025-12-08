

import DarkVeil from '@/components/DarkVeil';
import { SignupForm } from '../components/Register';

const singup=()=>{
    return(
      <>
 
        <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      {/* الخلفية */}
      <DarkVeil style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />

      {/* محتوى الصفحة */}
      <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10" style={{ position: 'relative', zIndex: 10 }}>
        <div className="w-full max-w-sm">
          <SignupForm />
        </div>
      </div>
    </div>
    </>
    )
}
export default singup;