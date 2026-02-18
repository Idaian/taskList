import { Button, useTheme } from "@mui/material";
import {
  BellRing,
  Bookmark,
  CalendarDays,
  CircleQuestionMark,
  Download,
  LayoutList,
  ListChecks,
  Settings,
  SunDim,
} from "lucide-react";
import { memo } from "react";
import { Link } from "react-router";

export default memo(function Navigation() {
  const theme = useTheme();

  return (
    <>
      <div style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}className=" hidden lg:flex w-full h-full gap-[4px] pt-[10px]   flex-col text-[#060606bc]">
        <nav>
          <div className="w-full  h-[45px]  flex hover:bg-[#00000012] duration-300 cursor-pointer text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <LayoutList size={17} className="mt-[3px]" />
          <Link  to={"/"} >My Tasks</Link>
        </div>

        <div className="w-full h-[45px]  flex hover:bg-[#00000012] duration-300 cursor-pointer text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <ListChecks size={17} className="mt-[3px]" />
          
          <Link  to={"/completed"}  >Completed Tasks</Link>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <CalendarDays size={17} className="mt-[2px]" />
          <p>Calender</p>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <Bookmark size={17} className="mt-[3px]" />
          <p>Bookmark</p>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <BellRing size={17} className="mt-[3px]" />
          <p>Notification</p>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <Download size={17} className="mt-[2px]" />
          <p>Downloaded</p>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <CircleQuestionMark size={17} className="mt-[2px]" />
          <p>Support</p>
        </div>

        <div className="w-full h-[45px]  flex text-[13px] font-medium gap-[8px] pl-[12px] pt-[12px]">
          <Settings size={17} className="mt-[2px]" />
          <p>Settings</p>
        </div>
       
        </nav>
      </div>

      <div className="  lg:hidden  flex w-full h-[60px] justify-around px-[5px] pt-[6px]  ">
    
          <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
          sx={{ minWidth: 45 }}
          className="!w-[45px]  !h-[45px] !rounded-[50%]  "
        >
          <Link to={"/"}>
            <LayoutList size={23} className="mt-[3px]" />
          </Link>
        </Button>

        <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
          sx={{ minWidth: 45 }}
          className="!w-[45px] !h-[45px] !rounded-[50%]  "
        >
          <Link to={"/completed"}>
            <ListChecks size={23} className="mt-[3px]" />
          </Link>
        </Button>
       <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
          sx={{ minWidth: 45 }}
          className="!w-[45px] !h-[45px] !rounded-[50%]  "
        >
          <CircleQuestionMark size={23} className="mt-[0px] mr-[1px]" />
        </Button>

        
         <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
          sx={{ minWidth: 45 }}
          className="!w-[45px] !h-[45px] !rounded-[50%]  "
        >
          <CalendarDays size={23} className="mt-[0px]" />
        </Button>
          <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
          sx={{ minWidth: 45 }}
          className="!w-[45px] !h-[45px] !rounded-[50%]  "
        >
           <Settings size={23} className="mt-[0px]" />
        </Button>
       
      </div>
    </>
  );
})