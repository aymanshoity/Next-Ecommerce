"use client"
import React, { useState } from 'react'
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

import type { DataNode } from 'antd/lib/tree';

interface CategoryList {
   categorylist: DataNode[];
}

const CategoryTree: React.FC<CategoryList> = (props) => {
   const treeData: DataNode[] = props.categorylist;
   const [value, setValue] = useState<string>();
   // Removed redundant declaration of treeData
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