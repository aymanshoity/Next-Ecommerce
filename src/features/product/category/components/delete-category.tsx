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
import { deleteCategories } from "../actions/category-actions";
import { Button } from "@/components/ui/button";

  const DeleteCategory = ({category, setSelectedCategory}: any) => {
    const queryClient = useQueryClient();
    const [isOpen, setIsOpen] = useState(false);


    const { mutateAsync: deleteCategory } = useMutation({
        mutationFn: ({ id }: { id: number}) => deleteCategories(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
        },
    });

    function onSubmit (id: number) {
        deleteCategory({ id: category.id}).then(e => {
            // toast.success("Successfully deleted")
            setIsOpen(false)
            setSelectedCategory(null)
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
            <Button onClick={() => onSubmit(category.id)}>Yes, delete {category.title}</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    </>
  }

  export default DeleteCategory;