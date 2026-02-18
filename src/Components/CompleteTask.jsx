import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { memo } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export default memo(function CompleteTask({ id }) {
  const queryClient = useQueryClient();
  const navigation = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationKey: ["completed-task"],
    mutationFn: async (formData) => {
      try {
        await fetch(
          `https://68e8621bf2707e6128cab0ba.mockapi.io/task/${formData.get(
            "id"
          )}`,
          {
            method: "PUT",
            headers: {
              "Content-type": "application/json",
            },
            body: JSON.stringify({
              create: true,
            }),
          }
        );
      } catch (er) {
        return er;
      }

    },
    onSuccess: () => {
      
        toast.success("Successfully Edited");
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],

      });
      navigation("/Completed");
    },
  });
  return (
    <>
    
      <form action={mutate} className=" !absolute  left-[0px]">
        <input type="hidden" name="id" value={id} />

        <Button
          type="submit"
          disabled={isPending}
          className="!w-[20px] !h-[20px] overflow-hidden   !text-[10px] !text-[#f2f2f275]"
          sx={{
            textTransform: "none",
            minWidth: "auto",
            padding: "0",
            borderRadius: "50%",
            margin: "0",
          }}
        >
          <CircleCheck size={16} />
        </Button>
      </form>
    </>
  );
})
