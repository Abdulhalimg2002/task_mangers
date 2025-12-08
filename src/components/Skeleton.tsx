
const Skeleton=()=>{
    return(
         <div className="flex bg-[#03346E] items-center justify-between">
      <div>
        <div className="w-32 h-2 bg-[#0C0C0C] rounded-full "></div>
      </div>
      <div className="flex items-center space-x-2">
        <div className=" w-20 h-9 bg-[#0C0C0C] rounded-md "></div>
        <div className=" w-20 h-9 bg-[#0C0C0C] rounded-md "></div>
      </div>
    </div>
    )
}
export default Skeleton;