"use client";

import React, { useState } from "react";
import CategoryCreateForm from "./category-create-form";

const CreateNewCategory = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            {/* <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button>
                        <Plus /> Create Category
                    </Button>
                </SheetTrigger>
                <SheetContent >
                    <SheetHeader>
                    <SheetTitle>Create New Category</SheetTitle>
                    <SheetDescription >
                        Fill up category title and description. Parent category is optional.
                    </SheetDescription>
                    </SheetHeader>
                    <div className="p-4 pt-0">
                    <CategoryCreateForm isOpen={isOpen} setIsOpen={setIsOpen}/>
                    </div>
                    
                </SheetContent>
            </Sheet> */}
           <CategoryCreateForm isOpen={isOpen} setIsOpen={setIsOpen}/>
            
        </>
    );
};

export default CreateNewCategory;