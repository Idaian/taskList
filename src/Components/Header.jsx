import { LayoutList, SunDim } from "lucide-react";
import Navigation from "../Ui/Navigation";
import Button from "../Ui/Button";
import { memo } from "react";
import { useTheme } from "@mui/material";

export default memo(function Header() {
    const theme = useTheme();
  return (
    <>
      <div style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.primary 
    }} className="hidden lg:block w-[150px]  h-[620px] rounded-[20px] bg-gray-200 relative">
        <div className="w-full h-[400px]  ">
          <div className="w-full h-[50px] gap-[5px] p-[20px] mb-[5px]  flex ">
            <LayoutList size={20} className="mt-[5px]" />
            <p className="font-semibold text-[19px]">Lists</p>
          </div>

          <Navigation />
        </div>
      
      </div>

      <div className=" lg:hidden w-full mt-[5px] h-[75px] rounded-[20px]  relative flex">
        <div className="w-full h-[400px]  ">
          <Navigation />
        </div>
      </div>
    </>
  );
})