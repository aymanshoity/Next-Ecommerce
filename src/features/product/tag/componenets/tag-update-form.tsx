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
import { updateTags } from "../actions/tag-actions";
import { TagUpdateSchema, TagUpdateType } from "../types/tag-types";
import { redirect } from "next/navigation";
import DeleteTag from "./delete-tag";

const TagUpdateForm = ({
  defaultVal,
}: any) => {
    const queryClient = useQueryClient();

    const form = useForm<TagUpdateType>({
        resolver: zodResolver(TagUpdateSchema),
        defaultValues: defaultVal,
    })

    useEffect(() => {
        form.reset(defaultVal);
    }, [defaultVal, form]);

    const { mutateAsync: updateTag } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: TagUpdateType }) => updateTags(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tags"] });
            queryClient.invalidateQueries({ queryKey: ["singleTag"] });
        },
    });

    function onSubmit (values: TagUpdateType) {
        console.log(values);
        updateTag({ id: defaultVal.id, values }).then(e => {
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
                        <DeleteTag tag={defaultVal} />
                    </div>
                </div>
            </form>
        </Form>  
    </>
  );
};

export default TagUpdateForm;