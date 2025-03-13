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
import { updateProductAttributeVariations } from "../actions/product-attribute-variation-actions";
import { AttributeVariationSchema, AttributeVariationType } from "../types/attribute-variation-types";
import { toast } from "sonner";

const AttributeVariationUpdateForm = ({
  setIsOpen,
  defaultVal,
}: any) => {
    const queryClient = useQueryClient();

    const form = useForm<AttributeVariationType>({
        resolver: zodResolver(AttributeVariationSchema),
        defaultValues: defaultVal,
    })

    const { mutateAsync: updateProductAttributeVariation } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: AttributeVariationType }) => updateProductAttributeVariations(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["productAttributes"] });
            queryClient.invalidateQueries({ queryKey: ["singleProductAttribute"] });
        },
    });

    function onSubmit (values: AttributeVariationType) {
        updateProductAttributeVariation({ id: defaultVal.id, values }).then(e => {
            setIsOpen(false)
            // toast.success("update complete")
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
                    <div className="grid gap-3">
                    <FormField
                        control={form.control}
                        name="attribute_id"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className="text-muted-foreground">Attribute_id</FormLabel>
                            <FormControl>
                                <Input className="text-muted-foreground" {...field} disabled/>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}/>
                    </div>
                    <div className="flex flex-col gap-3 items-start">
                        <Button type="submit" className="w-fit ">
                        Update
                        </Button>
                        
                    </div>
                </div>
            </form>
        </Form>  
    </>
  );
};

export default AttributeVariationUpdateForm;