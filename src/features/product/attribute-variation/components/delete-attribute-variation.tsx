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
import { deleteProductAttributeVariations } from "../actions/product-attribute-variation-actions";
import { Button } from "@/components/ui/button";

  const DeleteAttributeVariation = ({attributeVariation}: any) => {
    const queryClient = useQueryClient();
    const [isOpen, setIsOpen] = useState(false);


    const { mutateAsync: deleteProductAttributeVariation } = useMutation({
        mutationFn: ({ id }: { id: number}) => deleteProductAttributeVariations(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["productAttributes"] });
            queryClient.invalidateQueries({ queryKey: ["singleProductAttribute"] });
        },
    });

    function onSubmit (id: number) {
        deleteProductAttributeVariation({ id: attributeVariation.id}).then(e => {
            // toast.success("Successfully deleted")
            setIsOpen(false)
        })
    }
    
    return <>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger><X size={20} color="#f40b0b" strokeWidth={1} absoluteStrokeWidth /></AlertDialogTrigger>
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
            <Button onClick={() => onSubmit(attributeVariation.id)}>Yes, delete {attributeVariation.title}</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    </>
  }

  export default DeleteAttributeVariation;