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
import { deleteBrands } from "../actions/actions";
import { redirect } from "next/navigation";

  const DeleteBrand = ({brand}: any) => {
    const queryClient = useQueryClient();
    const [isOpen, setIsOpen] = useState(false);


    const { mutateAsync: deleteBrand } = useMutation({
        mutationFn: ({ id }: { id: number}) => deleteBrands(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["brands"] });
        },
    });

    function onSubmit (id: number) {
        deleteBrand({ id: brand.id}).then(e => {
            // toast.success("Successfully deleted")
            setIsOpen(false)
            redirect("/admin/product/brand");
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
            <Button onClick={() => onSubmit(brand.id)}>Yes, delete {brand.title}</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    </>
  }

  export default DeleteBrand;