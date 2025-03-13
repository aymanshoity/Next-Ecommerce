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
import AttributeCreateForm from "./attribute-create-form";

const CreateNewAttribute = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button>
                        <Plus /> Create Attribute
                    </Button>
                </SheetTrigger>
                <SheetContent >
                    <SheetHeader>
                    <SheetTitle>Create New Attribute</SheetTitle>
                    <SheetDescription >
                        Fill up attribute title and description
                    </SheetDescription>
                    </SheetHeader>
                    <div className="p-4 pt-0">
                    <AttributeCreateForm isOpen={isOpen} setIsOpen={setIsOpen}/>
                    </div>
                    
                </SheetContent>
            </Sheet>
        </>
    );
};

export default CreateNewAttribute;