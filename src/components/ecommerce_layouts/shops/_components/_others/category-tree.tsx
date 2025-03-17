"use client"
import React, { useState } from 'react'
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

interface CategoryList {
   categorylist: object
}

function CategoryTree({categorylist}: CategoryList) {
    const [value, setValue] = useState<string>();
   const treeData=categorylist;
     const onChange = (newValue: string) => {
       setValue(newValue);
     };
   
     const onPopupScroll: TreeSelectProps['onPopupScroll'] = (e) => {
       console.log('onPopupScroll', e);
     };
  return ( <TreeSelect
   showSearch
   style={{ width: 200 }}
   className='border-none'
   value={value}
   dropdownStyle={{ maxHeight: 200, overflow: 'auto' }}
   placeholder="Please select"
   allowClear
   treeDefaultExpandAll
   onChange={onChange}
   treeData={treeData}
   onPopupScroll={onPopupScroll}
/>
  )
}

export default CategoryTree