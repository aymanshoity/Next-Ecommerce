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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"
import { Button } from "@/components/ui/button";
import { fetchCategories, updateCategories } from "../actions/category-actions";
import { CategoryUpdateSchema, CategoryUpdateType } from "../types/category-types";
import { toast } from "sonner";
import { TreeSelect } from "antd";

const CategoryUpdateForm = ({
  setIsOpen,
  defaultVal,
  setSelectedCategory,
}: any) => {
    const queryClient = useQueryClient();

    const { data: categories, isLoading  } = useQuery({ 
            queryKey: ['categories'],
            queryFn: fetchCategories
    });

    const form = useForm<CategoryUpdateType>({
        resolver: zodResolver(CategoryUpdateSchema),
        defaultValues: defaultVal,
    })

    useEffect(() => {
        form.reset(defaultVal);
    }, [defaultVal, form]);

    const { mutateAsync: updateCategory } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: CategoryUpdateType }) => updateCategories(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["Categories"] });
        },
    });

    function onSubmit (values: CategoryUpdateType) {
        updateCategory({ id: defaultVal.id, values }).then(e => {
            setIsOpen(false)
            setSelectedCategory(null)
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
                            name="parent_id"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel >Parent_id</FormLabel>
                                <FormControl>
                                    <TreeSelect 
                                    {...field} 
                                    value={field.value}  
                                    showSearch
                                    style={{ width: '100%' }}
                                    allowClear
                                    treeDefaultExpandAll
                                    onChange={(value) => field.onChange(value)}
                                    treeData={categories}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}/>
                    </div>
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

export default CategoryUpdateForm;