"use client";

import React, { useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button";
import AttributeVariationUpdateForm from "./attribute-variation-update-form";

const UpdateAttributeVariation = ({attributeVariation}: any) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger className="w-full flex">
                    {attributeVariation.title}
                </SheetTrigger>
                <SheetContent >
                    <SheetHeader>
                    <SheetTitle>Update {attributeVariation.title}</SheetTitle>
                    <SheetDescription >
                        Fill up variation title and description
                    </SheetDescription>
                    </SheetHeader>
                    <div className="p-4 pt-0">
                    <AttributeVariationUpdateForm isOpen={isOpen} setIsOpen={setIsOpen} defaultVal={attributeVariation}/>
                    </div>
                    
                </SheetContent>
            </Sheet>
        </>
    );
};

export default UpdateAttributeVariation;