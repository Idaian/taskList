import { Card, CardActions, CardContent, Typography, useTheme } from "@mui/material";
import { CircleSmall } from "lucide-react";
import DeleteTask from "../Components/DeleteTask";
import CompleteTask from "../Components/CompleteTask";
import { memo } from "react";

export default memo(function Cards({ Priority }) {
  const theme = useTheme();

  return (
    <>
      {Priority?.map((item) => {
        
        const backgroundColor = theme.palette.mode === 'dark' 
          ? (item.priority === "High" ? "#3e3e3e" :
             item.priority === "Medium" ? "#535353" :
             "#878787fe")
          : (item.priority === "High" ? "#000000dd" :
             item.priority === "Medium" ? "#000000c9" :
             "#000000b3");

        const textColor = theme.palette.mode === 'dark' 
          ? "#0e0e0ee8"
          : "#f2f2f2f6"; 
        const descriptionColor = theme.palette.mode === 'dark'
          ? "#0e0e0ea9"
          : "#f2f2f275"; 
            return (
          <Card
            key={item.id}
            className="!h-[92px] !overflow-hidden !rounded-[17px] !relative"
            style={{ 
              backgroundColor: backgroundColor
            }}
            sx={{
              maxWidth: 345,
              flexBasis: "auto",
              flexGrow: 0,
              flexShrink: 0,
            }}
          >
            <CardContent
              className="!w-[206px] !h-[100px]"
              sx={{ height: 100, flexShrink: 0, flexBasis: 0 }}
            >
              
              
              <Typography
                className="w-full h-fit !text-[16px]"
                style={{ color: textColor }}
                gutterBottom
                variant="h5"
                component="div"
              >
                {item.title}
              </Typography>
              <Typography
                className="w-full flex !text-[11px] h-fit"
                style={{ color: descriptionColor }}
                variant="body2"
              >
                <CircleSmall
                  size={11}
                  style={{ color: textColor }}
                  className="relative -left-[2px] top-[1.5px]"
                />
                {item.description}
              </Typography>
            </CardContent>
            <CardActions className="-right-[140px] relative -top-[40px] h-[10px] !flex !gap-0">
              <DeleteTask id={item.id} />
              {!item.create && <CompleteTask id={item.id} />}
            </CardActions>
          </Card>
        );
      })}
    </>
  );
})