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
import { deleteProductAttributes } from "../actions/product-attribute-actions";
import { Button } from "@/components/ui/button";

  const DeleteAttribute = ({attribute}: any) => {
    const queryClient = useQueryClient();
    const [isOpen, setIsOpen] = useState(false);


    const { mutateAsync: deleteProductAttribute } = useMutation({
        mutationFn: ({ id }: { id: number}) => deleteProductAttributes(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["productAttributes"] });
            queryClient.invalidateQueries({ queryKey: ["singleProductAttribute"] });
        },
    });

    function onSubmit (id: number) {
        deleteProductAttribute({ id: attribute.id}).then(e => {
            // toast.success("Successfully deleted")
            setIsOpen(false)
        })
    }
    
    return <>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger asChild><Button variant="secondary">Delete</Button></AlertDialogTrigger>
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
            <Button onClick={() => onSubmit(attribute.id)}>Yes, delete {attribute.title}</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    </>
  }

  export default DeleteAttribute;