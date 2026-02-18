import { useTheme } from "@mui/material";
import CreateTask from "../Components/CraeteTask";
import ToDoList from "../Components/ToDoList";
import { memo } from "react";

export default memo(function TaskList() {
  const theme = useTheme();
  
  const desktopStyle = {
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
  };

  const mobileStyle = {
    backgroundColor: theme.palette.mode === 'dark' ? '#ffffff' : '#181818',
    color: theme.palette.text.primary,
    
  };

  const mobileHeaderStyle = {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary,
    border: theme.palette.mode === 'dark' ? '1px solid #a5a5a5c0' : '1px solid #e0e0e0'
  };

  return (
    <>
      <div className="hidden lg:block w-[690px] px-[20px] ml-[22px] rounded-[21px] h-[620px] relative" style={desktopStyle}>
        <div className="w-full h-[50px] leading-[42px] p-[30px_20px]">
          <p className="font-bold text-[22px]" style={{ color: theme.palette.text.primary }}>Hi, Dear!</p>
        </div>
        <CreateTask />
        <div className="w-full h-[540px] flex">
          <ToDoList />
        </div>
      </div>

   <div style={mobileStyle} className="lg:hidden flex  w-[330px]   h-fit   flex-col overflow-hidden bg-[#181818] rounded-[0px_40px_40px_40px] ">
        <div  style={mobileHeaderStyle} className="w-[349px] !border-[1px_1px_0px_0px] h-[110px] absolute top-0   rounded-[0px_0px_0px_40px] ">
          <div className="w-fit h-[50px] leading-[42px] p-[30px_20px]">
            <p className="font-bold text-[22px]  mt-[25px] ml-[10px]">
              Hi, Dear!
            </p>
          </div>
          <CreateTask />
        </div>

        <div style={mobileStyle} className="w-full h-[490px]  !rounded-[0px_40px_40px_40px] px-[20px] flex">
          <ToDoList />
        </div>
      </div>
    </>
  );
});