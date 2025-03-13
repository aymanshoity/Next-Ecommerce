import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteItems } from "../actions/actions";
import { redirect } from "next/navigation";

  const DeleteItem = ({item}: any) => {
    const queryClient = useQueryClient();
    const [isOpen, setIsOpen] = useState(false);


    const { mutateAsync: deleteItem } = useMutation({
        mutationFn: ({ id }: { id: number}) => deleteItems(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
        },
    });

    function onSubmit (id: number) {
        deleteItem({ id: item.id}).then(e => {
            // toast.success("Successfully deleted")
            setIsOpen(false)
            redirect("/admin/product/item");
        })
    }
    
    return <>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger asChild><Button variant="secondary" size={"sm"}>Delete</Button></AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your data from our servers.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            {/* <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Yes,<span className="lowercase">delete {attributeVariation.title}</span></AlertDialogAction> */}
            <Button variant={
                "secondary"
            } onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => onSubmit(item.id)}>Yes, delete {item.title}</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    </>
  }

  export default DeleteItem;