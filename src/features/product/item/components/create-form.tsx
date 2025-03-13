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
  } from "@/components/ui/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { createItems } from "../actions/actions";
import { ItemSchema, ItemType } from "../types/types";
import { redirect } from "next/navigation";
import { fetchCategories } from "../../category/actions/category-actions";
import { fetchBrands } from "../../brand/actions/actions";
import { TreeSelect, Select } from "antd";


const ItemCreateForm = () => {
    const queryClient = useQueryClient();

    const { data: categories  } = useQuery({ 
        queryKey: ['categories'],
        queryFn: fetchCategories
    });

    const { data: brands  } = useQuery({ 
        queryKey: ['brands',{ page: 1, pageSize: 100000000 }],
        queryFn: fetchBrands
    });

    
    
    const form = useForm<ItemType>({
        resolver: zodResolver(ItemSchema),
        defaultValues: {
            title: "",
            description: "",
            category_id: undefined,
            brand_id: undefined,
        },
    })

    const { mutateAsync: createItem } = useMutation({
        mutationFn: createItems,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
        },
    });

    function onSubmit (values: ItemType) {
        // console.log(values)
        createItem(values).then(e => {
            return redirect("/admin/product/item");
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
                            name="category_id"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel >Category</FormLabel>
                                <FormControl>
                                    <TreeSelect 
                                    {...field} 
                                    value={field.value}  
                                    showSearch
                                    size="large"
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
                            name="brand_id"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel >Brands</FormLabel>
                                <FormControl>
                                    <Select
                                        {...field} 
                                        value={field.value}  
                                        size="large"
                                        showSearch
                                        placeholder="Select a brand"
                                        optionFilterProp="label"
                                        options={brands?.data}
                                    />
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

export default ItemCreateForm;