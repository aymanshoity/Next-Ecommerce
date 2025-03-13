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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"
import { Button } from "@/components/ui/button";
import { createCategories, fetchCategories } from "../actions/category-actions";
import { CategorySchema, CategoryType } from "../types/category-types";
import { TreeSelect } from "antd";


const CategoryCreateForm = ({
  setIsOpen,
  parent_id,
}: any) => {
    const queryClient = useQueryClient();
    const [value, setValue] = useState<string>();
    const { data: categories, isLoading  } = useQuery({ 
        queryKey: ['categories'],
        queryFn: fetchCategories
    });

    const form = useForm<CategoryType>({
        resolver: zodResolver(CategorySchema),
        defaultValues: {
        title: "",
        description: "",
        parent_id: parent_id,
        },
    })

    const { mutateAsync: createCategory } = useMutation({
        mutationFn: createCategories,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
        },
    });

    function onSubmit (values: CategoryType) {
        // console.log(values)
        createCategory(values).then(e => {
            // setIsOpen(false)
        })
    }

    const onChange = (newValue: string) => {
        setValue(newValue);
        // alert(newValue)
    };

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
                    {/* <div className="grid gap-3">
                    <FormField
                        control={form.control}
                        name="parent_id"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel >Parent_id</FormLabel>
                            <FormControl>
                                <Input {...field} value={field.value ?? ''}/>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}/>
                    </div> */}
                    
                    {/* <TreeSelect
                        showSearch
                        style={{ width: '100%' }}
                        // value={value}
                        dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
                        placeholder="Please select"
                        allowClear
                        treeDefaultExpandAll
                        // onChange={onChange}
                        treeData={treeData}
                        // onPopupScroll={onPopupScroll}
                    /> */}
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

export default CategoryCreateForm;