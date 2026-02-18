import { useQuery } from "@tanstack/react-query";
import Cards from "../Ui/Cards";
import { useMemo } from "react";
import { useTheme } from "@mui/material";

export default function CompletedTasks() {
  const theme = useTheme();
  
  const desktopStyle = {
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
  };
  const { data } = useQuery({
    queryKey: ["Tasks"],
    queryFn: async () => {
      try {
        const response = await fetch(
          "https://68e8621bf2707e6128cab0ba.mockapi.io/task"
        );
        const js = await response.json();
        return js;
      } catch (er) {
        return er;
      }
    },
  });
  
    const mobileStyle = {
    backgroundColor: theme.palette.mode === 'dark' ? '#ffffff' : '#181818',
    color: theme.palette.text.secondary,
    
  };
    const mobileHeaderStyle = {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.secondary,
    border: theme.palette.mode === 'dark' ? '1px solid #a5a5a5c0' : '1px solid #e0e0e0'
  };
  const high =useMemo(()=>{ return data?.filter((task) => task.create == true)},[data])
  console.log(high.
length);
  

  return (
    <>
     
      <div className=" hidden lg:block w-[690px] px-[20px] ml-[22px] rounded-[21px] h-[620px] relative bg-gray-200"style={desktopStyle}>
        <div className="w-full h-[110px] leading-[42px] p-[30px_20px]">
          <p className="font-bold text-[22px]"style={{ color: theme.palette.text.primary }}>Completed Tasks</p>
        </div>
        <div className="w-full max-h-[480px] h-fit flex flex-wrap gap-[16px] overflow-scroll  scroller-hide">
          {high.length>0?<Cards Priority={high} />:<div className="w-full  leading-[80px] flex justify-center rounded-2xl bg-[#00000020] font-semibold"><p>No Completed Task</p></div>}
        </div>
      </div>

      <div style={mobileStyle} className="lg:hidden flex  w-[330px]   h-[515px]   flex-col overflow-hidden bg-[#181818] rounded-[0px_40px_40px_40px] ">
        <div style={mobileHeaderStyle} className="w-[349px] bg-[#ffffff] !border-[1px_1px_0px_0px]  h-[110px] absolute top-0  rounded-[0px_0px_0px_40px] ">
          <div className="w-fit h-[50px] leading-[42px] p-[30px_20px]">
            <p className="font-bold text-[22px]  mt-[25px] ml-[10px]">
              Completed Tasks
            </p>
          </div>
        </div>

        <div   className="w-full justify-center pt-[40px] !items-center max-h-[480px] h-fit flex flex-col gap-[16px] px-[30px] overflow-scroll  scroller-hide ">
           {high.length>0?<Cards Priority={high} />:<div style={mobileHeaderStyle} className="w-full  leading-[80px] flex justify-center rounded-3xl bg-[#9e9e9e] font-semibold"><p>No Completed Task</p></div>}
        </div>
      </div>
    </>
  );
}