import AdminS from "@/components/AdminS";




const admin=()=>{
  
    return(
      <>
    <div className="flex flex-1 flex-col bg-[#03346E]">
          <div className="@container/main flex flex-5 flex-col gap-2">
          <h1 className="text-center mt-2 font-bold text-white">Admin Dashboard</h1>
            <div className="flex flex-col gap-5 py-4 md:gap-6 md:py-6">
              <AdminS />
              
              
            </div>
          </div>
        </div>
      </>
  )


}
export default admin;
