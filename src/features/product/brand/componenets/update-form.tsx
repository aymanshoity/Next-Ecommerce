"use client";
import React, { useEffect } from "react";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { updateBrands } from "../actions/actions";
import { BrandUpdateSchema, BrandUpdateType } from "../types/types";
import DeleteBrand from "./delete";

const BrandUpdateForm = ({
  defaultVal,
}: any) => {
    const queryClient = useQueryClient();

    const form = useForm<BrandUpdateType>({
        resolver: zodResolver(BrandUpdateSchema),
        defaultValues: defaultVal,
    })

    useEffect(() => {
        form.reset(defaultVal);
    }, [defaultVal, form]);

    const { mutateAsync: updateBrand } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: BrandUpdateType }) => updateBrands(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["brands"] });
            queryClient.invalidateQueries({ queryKey: ["singleBrand"] });
        },
    });

    function onSubmit (values: BrandUpdateType) {
        console.log(values);
        updateBrand({ id: defaultVal.id, values }).then(e => {
            // return redirect("/admin/product/tag");
        })
    }

  return (
    <>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex flex-col gap-6">
                    <div className="grid gap-3">
                        <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                                <Input required {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}/>
                    </div>
                    <div className="grid gap-3">
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}/>
                    </div>
                    
                    <div className="flex flex-row gap-3 items-start">
                        <Button size={"sm"} type="submit" className="w-fit">
                        Update
                        </Button>
                        <DeleteBrand brand={defaultVal} />
                    </div>
                </div>
            </form>
        </Form>  
    </>
  );
};

export default BrandUpdateForm;