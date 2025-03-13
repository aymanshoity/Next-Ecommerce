"use client";
import React from "react";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"
import { Button } from "@/components/ui/button";
import { updateProductAttributes } from "../actions/product-attribute-actions";
import { formSchema, FormSchemaType } from "../types/attribute-types";
import { toast } from "sonner";
import DeleteAttribute from "./delete-attribute";

const AttributeUpdateForm = ({
  defaultVal
}: any) => {
    const queryClient = useQueryClient();
    const form = useForm<FormSchemaType>({
        resolver: zodResolver(formSchema),
        defaultValues: defaultVal,
    })

    const { mutateAsync: updateProductAttribute } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: FormSchemaType }) => updateProductAttributes(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["productAttributes"] });
            queryClient.invalidateQueries({ queryKey: ["singleProductAttribute"] });
        },
    });

    function onSubmit (values: z.infer<typeof formSchema>) {
        updateProductAttribute({ id: defaultVal.id, values }).then(e => {
            // setIsOpen(false)
            toast.success("update complete")
        })
    }

  return (
    <>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                    {/* <div className="grid gap-3">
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
                    </div> */}
                    <div className="grid gap-3">
                            <div>
                                <FormItem>
                                    <FormLabel className="text-muted-foreground">Created</FormLabel>
                                    <FormControl>
                                        <Input value={defaultVal.createdAt} disabled />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            </div>
                            <div>
                                <FormItem>
                                    <FormLabel className="text-muted-foreground">Updated</FormLabel>
                                    <FormControl>
                                        <Input value={defaultVal.updatedAt} disabled />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            </div>
                    </div>
                    <div className="flex flex-row items-end gap-3">
                    <DeleteAttribute attribute={defaultVal} asChild/>
                    <Button type="submit" className="w-fit">Update</Button>
                    </div>
                </div>
            </form>
        </Form>  
    </>
  );
};

export default AttributeUpdateForm;