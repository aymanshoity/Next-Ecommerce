"use client";

import React, { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CustomPagination from "@/components/custom-pagination";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ItemVariationUpdateForm from "./update-variation-form";
import { Input } from "@/components/ui/input";
import { Select } from "antd";


const VariationTable = ({
  data,
  attributes,
  isLoading,
  onPageChange,
}: any) => {
  const [createVariation, setCreateVariation] = useState(false)
  const [updateVariation, setUpdateVariation] = useState(false)
  const [updateIndex, setUpdateIndex] = useState(-1)
  const newValues = useRef({
    purchase_price: 0,
    selling_price: 0,
    variations: {}
  })
  

  const checkIfInArray = (array1: any[], array2: any[]) => {
    return array2.find((item) => array1.some((obj) => obj.value === item));
  };

  return (
    <>
    <Card className="shadow-none"> 
      <CardContent className="p-0">
        <Table className="overflow-hidden">
          <TableHeader>
            <TableRow>
              <TableHead className="hidden md:table-cell text-center">Barcode</TableHead>
              {attributes?.data?.map((Attribute: any) => {
                return <TableHead className="text-center" key={Attribute.id}>{Attribute.title}</TableHead>
              })}
              <TableHead className="text-center">Purchase Price</TableHead>
              <TableHead className="hidden sm:table-cell text-center">Selling Price</TableHead>
              <TableHead className="hidden md:table-cell text-center">Qunatity</TableHead>
              <TableHead className="hidden md:table-cell text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody >
            {/* {isLoading &&
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index} className="animate-pulse">
                  <TableCell width={"40%"}>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                </TableRow>
              ))} */}
            {!isLoading &&
              data?.map((item: any, index: number) => (
                <TableRow key={item.id} >
                  {updateIndex == index ?
                  <>

                  <TableCell className="text-center font-semibold"><Link href={`/admin/product/brand/${item.id}`}>{item.barcode}</Link></TableCell>
                    {attributes?.data?.map((Attribute: any) => {
                      
                      let attributesArray = item.product_variation_attributes.map((variation: any) => variation.attribute_variations_id)

                      return <TableHead className="text-center" key={Attribute.id}>
                        <Select
                            defaultValue={checkIfInArray(Attribute.attribute_variations, attributesArray)}  
                            // size="small"
                            showSearch
                            placeholder="Select a brand"
                            optionFilterProp="label"
                            options={Attribute?.attribute_variations}
                            onChange={(value)=>{
                              console.log(value)
                              newValues.current.variations = {...newValues.current.variations, value}
                            }}
                            
                        />
                        </TableHead>
                    })}
                  <TableCell>
                  <Input type="number" defaultValue={item.purchase_price} onChange={(value)=>{
                          newValues.current.purchase_price = Number(value.target.value)
                        }}></Input>
                  </TableCell>
                  <TableCell>
                  <Input type="number" defaultValue={item.selling_price} onChange={(value)=>{
                          newValues.current.selling_price = Number(value.target.value)
                        }}></Input>
                  </TableCell>
                  <TableCell>
                  <Input type="number" defaultValue={item.quantity} disabled></Input>
                  </TableCell>
                  <TableCell  className="hidden md:table-cell text-center text-muted-foreground">
                    <Button onClick={()=> {
                      console.log(newValues.current)
                      // setUpdateVariation(false)
                      // setUpdateIndex(-1)
                    }}>Update</Button>
                  </TableCell>
                  {/* <TableCell >
                    <ItemVariationUpdateForm defaultVal={item} asChild />
                  </TableCell> */}
                  </> :
                  <>
                    <TableCell className="text-center font-semibold"><Link href={`/admin/product/brand/${item.id}`}>{item.barcode}</Link></TableCell>
                    {attributes?.data?.map((Attribute: any) => {
                      
                      let attributesArray = item.product_variation_attributes.map((variation: any) => variation.attribute_variations_id)

                      return <TableHead className="text-center" key={Attribute.id}>
                        <Select
                            defaultValue={checkIfInArray(Attribute.attribute_variations, attributesArray)}  
                            // size="small"
                            showSearch
                            placeholder="Select a brand"
                            optionFilterProp="label"
                            options={Attribute?.attribute_variations}
                            onChange={(value)=>{
                              console.log(value)
                              newValues.current.variations = {...newValues.current.variations, value}
                            }}
                            disabled
                        />
                        </TableHead>
                    })}
                 
                    <TableCell className="hidden sm:table-cell text-center text-muted-foreground">
                      {item.purchase_price}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center text-muted-foreground">
                      {item.selling_price}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center text-muted-foreground">
                      {item.quantity}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center text-muted-foreground">
                      <Button onClick={() => {
                        setUpdateVariation(true)
                        setUpdateIndex(index)
                      }}>Edit</Button>
                    </TableCell>
                  </>
                  } 
                  
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>

  </>
  );
};

export default VariationTable;