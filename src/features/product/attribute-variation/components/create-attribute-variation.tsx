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

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AttributeVariationCreateForm from "./attribute-variation-create-form";

const CreateNewAttributeVariation = ({attribute}: any) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="items-end mb-2">
                    <Button>
                        <Plus /> Create Variation
                    </Button>
                </SheetTrigger>
                <SheetContent >
                    <SheetHeader>
                    <SheetTitle>Create New {attribute.title} Variation</SheetTitle>
                    <SheetDescription >
                        Fill up variation title and description
                    </SheetDescription>
                    </SheetHeader>
                    <div className="p-4 pt-0">
                    <AttributeVariationCreateForm isOpen={isOpen} setIsOpen={setIsOpen} attribute_id={attribute.id}/>
                    </div>
                    
                </SheetContent>
            </Sheet>
        </>
    );
};

export default CreateNewAttributeVariation;