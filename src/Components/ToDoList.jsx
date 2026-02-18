import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import Cards from "../Ui/Cards";
import { useTheme } from "@mui/material";

export default function ToDoList() {
  const theme = useTheme();
  const { data, isError, isPending, error } = useQuery({
    queryKey: ["Tasks"],
    queryFn: async () => {
      try {
        const response = await fetch(
          "https://68e8621bf2707e6128cab0ba.mockapi.io/task"
        );
        const js = await response.json();
        return js;
      } catch (error) {
        return error;
      }
    },
  });

  const md = data?.filter(
    (task) => task.priority === "Medium" && task.create == false
  );
  const lo = data?.filter(
    (task) => task.priority === "Low" && task.create == false
  );
  const high = data?.filter(
    (task) => task.priority === "High" && task.create == false
  );
   const textColor = theme.palette.mode === 'dark' 
          ? "#151515ee"
          : "#f2f2f2f6";
           const mobileHeaderStyle = {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.secondary,
    border: theme.palette.mode === 'dark' ? '1px solid #a5a5a5c0' : '1px solid #e0e0e0'
  };

  return (
    <>
      {isPending ? (
        <div className="w-full flex justify-center items-center h-64">
          <LoaderCircle className="animate-spin" size={50} />
        </div>
      ) : (
        <>
          <div 
    className="lg:!flex w-full !gap-[14px] !hidden">
            {isError && (
              <p className="text-[15px] text-red-800">{error.message}</p>
            )}
            <div  className="w-[210px] h-full  flex flex-col gap-[10px]  overflow-scroll  scroller-hide">
              <div  className="w-full !h-[50px] pl-[5px] py-[45px_22px] ">
                <p style={{ 
      color: theme.palette.text.secondary,      
      backgroundColor: theme.palette.background.paper 
    }} className="font-bold text-[14px] text-[#000000d7]">
                  High priority
                </p>
              </div>
              <div className="w-[205px] h-full  flex flex-col gap-[10px] overflow-scroll  scroller-hide">
                {high.length>0?<Cards Priority={high} />:<div className="w-[150px]  leading-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#00000020] "><p>No  Task</p></div>}
              </div>
            </div>
            <div  className="w-[210px] h-full  flex flex-col gap-[10px] overflow-scroll  scroller-hide ">
              <div className="w-full !h-[50px] pl-[5px] py-[45px_22px] ">
                <p style={{ 
      color: theme.palette.text.secondary,     
      backgroundColor: theme.palette.background.paper 
    }} className="font-bold text-[14px] text-[#000000d7]">
                  Medium priority
                </p>
              </div>

              <div className="w-[205px] h-full  flex flex-col gap-[10px] overflow-scroll  scroller-hide">
                {md.length>0?<Cards Priority={md} />:<div className="w-[150px]  leading-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#00000020] "><p>No  Task</p></div>}
              </div>
            </div>
            <div className="w-[210px] h-full  flex flex-col gap-[10px] overflow-scroll  scroller-hide">
              <div className="w-full !h-[50px] pl-[5px] py-[45px_22px] ">
                <p style={{ 
      color: theme.palette.text.secondary,      
      backgroundColor: theme.palette.background.paper 
    }} className="font-bold text-[14px] text-[#000000d7]">
                  Low priority
                </p>
              </div>
              <div className="w-[205px] h-full  flex flex-col gap-[10px] overflow-scroll  scroller-hide">
               {lo.length>0?<Cards Priority={lo} />:<div className="w-[150px]  leading-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#00000020] "><p>No  Task</p></div>}
              </div>
            </div>
          </div>

          <div className="flex w-full lg:!hidden   gap-[10px]  flex-col  ">
            {isError && (
              <p className="text-[15px] text-red-800">{error.message}</p>
            )}
            <div className="w-[290px] h-full  flex flex-col gap-[10px]  overflow-scroll  scroller-hide">
              <div className="w-full !h-[50px] pl-[5px] p-[20px_22px_3px] ">
                <p style={{ color: textColor }}className="font-bold text-[14px] ">
                  High priority
                </p>
              </div>
             
              <div className="w-full h-full  flex  gap-[10px] overflow-scroll  scroller-hide">
                {high.length>0?<Cards Priority={high} />:<div  style={mobileHeaderStyle}  className="w-[150px]  leading-[40px] h-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#b0b0b0] "><p>No  Task</p></div>}
              </div>
            </div>

            <div className="w-[290px] h-full  flex flex-col gap-[10px]  overflow-scroll  scroller-hide">
              <div className="w-full !h-[50px] pl-[5px] py-[15px_2px] ">
                <p style={{ color: textColor }} className="font-bold  text-[14px] ">
                  Medium priority
                </p>
              </div>

              <div className="w-full h-full  flex  gap-[10px] overflow-scroll  scroller-hide">
                {md.length>0?<Cards Priority={md} />:<div  style={mobileHeaderStyle}  className="w-[150px]  leading-[40px] h-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#b0b0b0] "><p>No  Task</p></div>}
              </div>
            </div>

            <div className="w-[290px] h-full  flex flex-col gap-[10px]  overflow-scroll  scroller-hide">
              <div className="w-full !h-[40px]  pl-[5px] py-[8px_2px] ">
                <p style={{ color: textColor }} className="font-bold text-[14px] ">
                  Low priority
                </p>
              </div>
              <div className="w-full h-full  flex  gap-[10px] overflow-scroll  scroller-hide">
                 {lo.length>0?<Cards Priority={lo} />:<div style={mobileHeaderStyle} className="w-[150px]  leading-[40px] h-[40px] text-[13px] font-semibold flex justify-center rounded-2xl bg-[#b0b0b0] "><p>No  Task</p></div>}
              </div>
            </div>
          </div>
        </>
      )}
      {/* <Toaster position="top-left" reverseOrder={false} /> */}
    </>
  );
}
