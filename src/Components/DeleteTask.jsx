import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleX } from "lucide-react";
import toast from "react-hot-toast";

export default function DeleteTask({ id }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["delete-task"],
    mutationFn: async (formData) => {
      try {

        await fetch(
          `https://68e8621bf2707e6128cab0ba.mockapi.io/task/${formData.get(
            "id"
          )}`,
          {
            method: "DELETE",
          }
        );
        
      } catch (error) {
        toast.error("Faild to removed !");
        return error;
      }
    },

    onSuccess: () => {
      console.log("deleted");
      
        toast.success("Task removed !");
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });
    },
  });

  return (
    <>
      <form action={mutate} className=" !absolute  left-[34px]">
        <input type="hidden" name="id" value={id} />
        <Button
        
          type="submit"
          disabled={isPending}
          className="!w-[20px] !h-[20px] overflow-hidden !text-[10px] !text-[#f2f2f275]"
          sx={{
            textTransform: "none",
            minWidth: "auto",
            padding: "0",
            borderRadius: "50%",
            margin: "0",
          }}
        >
          <CircleX size={16} />
        </Button>
      </form>
    </>
  );
}