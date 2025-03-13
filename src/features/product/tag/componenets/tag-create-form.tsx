"use client";
import React, { useState } from "react";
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
import { createTags } from "../actions/tag-actions";
import { TagSchema, TagType } from "../types/tag-types";
import { redirect } from "next/navigation";


const TagCreateForm = () => {
    const queryClient = useQueryClient();

    const form = useForm<TagType>({
        resolver: zodResolver(TagSchema),
        defaultValues: {
            title: "",
            description: "",
        },
    })

    const { mutateAsync: createTag } = useMutation({
        mutationFn: createTags,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tags"] });
        },
    });

    function onSubmit (values: TagType) {
        createTag(values).then(e => {
            return redirect("/admin/product/tag");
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
                    <div className="flex flex-col gap-3 items-start">
                        <Button type="submit" className="w-fit">
                            Create
                        </Button>
                        
                    </div>
                </div>
            </form>
        </Form>  
    </>
  );
};

export default TagCreateForm;