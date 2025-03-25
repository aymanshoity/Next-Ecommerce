"use client";

import React, { useState } from "react";

import CategoryUpdateForm from "./category-update-form";


const UpdateCategory = ({category, setSelectedCategory}: any) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            {/* <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button size="sm">Update</Button>
                </SheetTrigger>
                <SheetContent >
                    <SheetHeader>
                    <SheetTitle>Update {category.title}</SheetTitle>
                    <SheetDescription >
                        Fill up variation title and description
                    </SheetDescription>
                    </SheetHeader>
                    <div className="p-4 pt-0">
                    <CategoryUpdateForm isOpen={isOpen} setIsOpen={setIsOpen} defaultVal={category} setSelectedCategory={setSelectedCategory}/>
                    </div>
                    
                </SheetContent>
            </Sheet> */}
            <CategoryUpdateForm isOpen={isOpen} setIsOpen={setIsOpen} defaultVal={category} setSelectedCategory={setSelectedCategory}/>
        </>
    );
};

export default UpdateCategory;