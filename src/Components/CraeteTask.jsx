import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import {
  BellDot,
  CircleCheckBig,
  CircleX,
  Loader,
  LoaderCircle,
  Plus,
  Search,
} from "lucide-react";
import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { flattenError, literal, object, string, ZodError } from "zod";
import { memo } from "react";
import toast from "react-hot-toast";
import { useTheme } from "@mui/material";

export default memo(function CreateTask() {
   const theme = useTheme();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const schema = object({
    title: string().min(2, "Title should be more than 2 charactor."),
    description: string().min(2, "Description should be more than 2 charactor."),
    priority: literal(["Low", "Medium", "High"]).default("Low"),
  });
  const { mutate, isPending } = useMutation({
    mutationKey: ["create-task"],
    mutationFn: async (formData) => {
      try {
        schema.parse(Object.fromEntries(formData));
        await fetch("https://68e8621bf2707e6128cab0ba.mockapi.io/task", {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify({
            title: formData.get("title"),
            description: formData.get("description"),
            priority: formData.get("priority"),
            create: false,
            createdAt: Date.now(),
          }),
        });
        
      } catch (error) {
        if (error instanceof ZodError) {
          const errors = [];
          for (const key in flattenError(error).fieldErrors) {
            errors.push(...flattenError(error).fieldErrors[key]);
          }
          console.log(errors);
          errors.forEach(err=>toast.error(err))
          
          throw error;
        }
        return error;
      }

      console.log(`formdata: ${formData}`);
    },
    onSuccess: () => {
      toast.success("Successfully Added");
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });

    },
  });
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="relative">
        <React.Fragment>
          <Button style={{ 
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.secondary
    }}
            className="!hidden lg:!flex !bg-[#000000dd] !absolute -top-[48px] right-[115px] !border-0 !text-[#e3e3e3e0] !h-[35px] !w-[100px] !rounded-[19px] !shadow-2xl !text-[10px] !pt-[8px]   "
            variant="outlined"
            onClick={handleClickOpen}
            sx={{ textTransform: "none", minWidth: "auto" }}
            disabled={isPending}
          >
            {isPending ? (
              <LoaderCircle className="animate-spin !mb-[2px]" />
            ) : (
              "+ Create"
            )}
          </Button>

          <Button  style={{ 
      backgroundColor: theme.palette.background.priority,
      color: theme.palette.text.secondary
    }}
            className=" lg:!hidden !absolute !bg-[#202020] -top-[48px] lg:right-[115px] !border-0 !text-[#e3e3e3e0] !h-[35px] !w-[35px] !rounded-[19px] !shadow-2xl !text-[10px] !p-[8px] right-[20px]  "
            variant="outlined"
            onClick={handleClickOpen}
            sx={{ textTransform: "none", minWidth: "auto" }}
            disabled={isPending}
          >
            {isPending ? (
              <LoaderCircle className="animate-spin !mb-[2px]" />
            ) : (
              <Plus />
            )}
          </Button>

          <Button 
            className="!bg-[#ffffffb1] !absolute -top-[47px] right-[70px] !shadow !border-0 !text-[#050404] !h-[35px] !w-[35px]  !rounded-[19px] !text-[10px] !p-[9.5px] !hidden lg:!flex"
            variant="outlined"
            sx={{ textTransform: "none", minWidth: "auto" }}
          >
            <Search />
          </Button>

          <Button
            className="!bg-[#ffffffb1] !absolute -top-[47px] right-[25px] !shadow !border-0 !text-[#050404] !h-[35px] !w-[35px] !hidden lg:!flex !rounded-[19px] !text-[10px] !p-[9.5px]"
            variant="outlined"
            sx={{ textTransform: "none", minWidth: "auto" }}
          >
            <BellDot />
          </Button>

          <Dialog className=" " open={open} onClose={handleClose}>
            <DialogTitle className="!font-semibold  ">Create Task</DialogTitle>
            <DialogContent className=" h-[180px]">
              <DialogContentText className="!text-[12px]"></DialogContentText>
              <form action={mutate} className="w-full h-auto  flex  gap-4 p-5 ">
                <div>
                  <input style={{ 
      color: theme.palette.text.secondary,      
      backgroundColor: theme.palette.background.paper 
    }}
                    type="text"
                    name="title"
                    placeholder="Title"
                    className=" w-[150px] h-[40px] bg-[#ffffff] p-2 px-5 text-[14px] border rounded-[19px] border-[#0000002b] focus:outline-none"
                  />

                  <Box sx={{ minWidth: 120 }}>
                    <FormControl 
                      fullWidth
                      className=" w-[150px] h-[40px] bg-[#ffffff] p-2 px-5 text-[14px] !border-[0px] rounded-3xl  !mt-[10px] !border-[#0000002b] focus:outline-none"
                    >
                      <InputLabel style={{ 
      color: theme.palette.text.secondary,      
      backgroundColor: theme.palette.background.paper
    }}
                        className="!leading-[10px] !h-[20px] text-[#00000072] !text-[13px] bg-[#fff]"
                        id="demo-simple-select-label"
                      >
                        Priority
                      </InputLabel>
                      <Select style={{ 
      color: theme.palette.text.secondary,      
      backgroundColor: theme.palette.background.paper 
    }}
                        className=" w-[150px] h-[40px] bg-[#ffffff] !border-[0px] p-2 px-5 text-[14px]  !rounded-[19px] border-[#0000002b] !focus:outline-none"
                        id="Priority"
                        type="text"
                        name="priority"
                      >
                        <MenuItem value="Low">Low</MenuItem>
                        <MenuItem value="Medium">Medium</MenuItem>
                        <MenuItem value="High">High</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </div>

                <input style={{ 
      color: theme.palette.text.secondary,   
      backgroundColor: theme.palette.background.paper 
    }}
                  type="text"
                  name="description"
                  placeholder="Description"
                  className="  p-2 px-5 border  w-[300px] h-[90px] bg-[#ffffff]  text-[14px] rounded-[19px] border-[#0000002b] focus:outline-none"
                />

              


                <DialogActions className="lg:!flex gap-[7px] !hidden flex-col">
                  <Button
                    className=" !h-[38px] !border-[1px] !border-[#000000ba] !p-2 !rounded-3xl flex justify-center items-center !text-[#000000ba] !w-[100px] !font-semibold !leading-[20px] !text-[11px] !tracking-[1px]  cursor-pointer   "
                    sx={{ textTransform: "none" }}
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    onClick={handleClose}
                    disabled={isPending}
                    className=" !h-[38px] !bg-[#010101e2] !p-2 !rounded-3xl flex justify-center items-center !text-[#ffffffdd]  !w-[100px] !font-medium !text-[11px] !tracking-[1px] !mr-[6px]  cursor-pointer !pt-[10px] "
                    sx={{ textTransform: "none" }}
                  >
                    {isPending ? <Loader className="animate-spin" /> : "Create"}
                  </Button>
                </DialogActions>

                <DialogActions className="!flex gap-[5px] !absolute !bottom-0 right-[15px] lg:!hidden">
                  <Button
                    className=" !h-[38px] !border-[1px] !border-[#000000ba] !p-2 !rounded-3xl flex justify-center items-center !text-[#000000ba] !w-[85px] !font-semibold !leading-[20px] !text-[11px] !tracking-[1px]  cursor-pointer   "
                    sx={{ textTransform: "none" }}
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    onClick={handleClose}
                    disabled={isPending}
                    className=" !h-[38px] !bg-[#010101e2] !p-2 !rounded-3xl flex justify-center items-center !text-[#ffffffdd]  !w-[85px] !font-medium !text-[11px] !tracking-[1px] !mr-[6px]  cursor-pointer !pt-[10px] "
                    sx={{ textTransform: "none" }}
                  >
                    {isPending ? <Loader className="animate-spin" /> : "Create"}
                  </Button>
                </DialogActions>
              </form>
            </DialogContent>
          </Dialog>
        </React.Fragment>
      </div>
    </>
  );
})
