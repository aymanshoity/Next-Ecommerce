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
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { updateItems } from "../actions/actions";
import { ItemUpdateSchema, ItemUpdateType } from "../types/types";
import DeleteItem from "./delete";
import { fetchCategories } from "../../category/actions/category-actions";
import { fetchBrands } from "../../brand/actions/actions";
import { Select, TreeSelect } from "antd";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";


const ItemVariationUpdateForm = ({
  defaultVal,
}: any) => {
    const queryClient = useQueryClient();

    const { data: categories  } = useQuery({ 
        queryKey: ['categories'],
        queryFn: fetchCategories
    });

    const { data: brands  } = useQuery({ 
        queryKey: ['brands'],
        queryFn: fetchBrands
    });

    const form = useForm<ItemUpdateType>({
        resolver: zodResolver(ItemUpdateSchema),
        defaultValues: defaultVal,
    })

    useEffect(() => {
        form.reset(defaultVal);
    }, [defaultVal, form]);

    const { mutateAsync: updateItem } = useMutation({
        mutationFn: ({ id, values }: { id: number, values: ItemUpdateType }) => updateItems(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
            queryClient.invalidateQueries({ queryKey: ["singleItem"] });
        },
    });

    function onSubmit (values: ItemUpdateType) {
        console.log(values);
        updateItem({ id: defaultVal.id, values }).then(e => {
            // return redirect("/admin/product/tag");
        })
    }

  return (
    <>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex flex-row">
                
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
                
                    <Button size={"sm"} type="submit" className="w-fit">
                    Update
                    </Button>
                    <DeleteItem item={defaultVal} />
               
                
            </form>
        </Form>  
    </>
  );
};

export default ItemVariationUpdateForm;