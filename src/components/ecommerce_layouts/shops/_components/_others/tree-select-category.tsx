import React, { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import Link from "next/link";
import { ChevronDown } from 'lucide-react';

const CategoryTree = ({data, searchedCategory}: any) => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [selectedId, setSelectedId] = useState(null);

  // Helper function to find a node by slug
  const findNodeBySlug = (slug: string, currentData: any[] = data): any | null => {
    for (const node of currentData) {
      if (node.slug === slug) {
        return node;
      }
      if (node.children) {
        const foundNode = findNodeBySlug(slug, node.children);
        if (foundNode) return foundNode;
      }
    }
    return null;
  };

  // Helper function to find all parent IDs for a given node
  const findParentPath = (nodeId: number, currentData: any[] = data, path: number[] = []): number[] | null => {
    for (const node of currentData) {
      if (node.id === nodeId) {
        return path;
      }
      if (node.children) {
        const foundPath = findParentPath(nodeId, node.children, [...path, node.id]);
        if (foundPath) return foundPath;
      }
    }
    return null;
  };

  // Auto-select and expand when searchedCategory changes
  useEffect(() => {
    if (searchedCategory) {
      const foundNode = findNodeBySlug(searchedCategory);
      if (foundNode) {
        // Set as selected
        setSelectedId(foundNode.id);
        
        // Find the path to this node (all parent IDs)
        const parentPath = findParentPath(foundNode.id);
        
        // Expand all parents to make the selected node visible
        const newExpanded = new Set(parentPath || []);
        
        // If the found node has children, also expand it
        if (foundNode.children && foundNode.children.length > 0) {
          newExpanded.add(foundNode.id);
        }
        
        setExpandedNodes(newExpanded);
      }
    }
  }, [searchedCategory, data]);

  const handleNodeClick = (node: any, e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    
    // Always set as selected
    setSelectedId(node.id);
    
    // Find the path to this node (all parent IDs)
    const parentPath = findParentPath(node.id);
    
    if (node.children && node.children.length > 0) {
      // For parent nodes, toggle expansion but keep parents in path expanded
      const newExpanded = new Set(parentPath || []);
      
      if (expandedNodes.has(node.id)) {
        // If clicking to collapse, remove this node but keep parents
        // Don't add the current node to collapse it
      } else {
        // If clicking to expand, add this node
        newExpanded.add(node.id);
      }
      
      setExpandedNodes(newExpanded);
    } else {
      // For leaf nodes, ensure all parents are expanded
      const newExpanded = new Set(parentPath || []);
      setExpandedNodes(newExpanded);
    }
  };

  // const createQueryString = useCallback(
  //   (name: string, value: string) => {
  //       const params = new URLSearchParams(searchParams.toString())
  //       params.set(name, value)

  //       return params.toString()
  //   },
  //   [searchParams]
  // )

  // function createQueryString(params: Record<string, string>) {
  //   const searchParams = new URLSearchParams();
  //   for (const key in params) {
  //     searchParams.set(key, params[key]);
  //   }
  //   return searchParams.toString();
  // }

  const TreeNode = ({ node, level = 0 }: { node: any; level?: number }) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.id);
    const paddingLeft = level * 20;

    return (
      <div className="select-none">
        <div
          className={`flex  items-center py-2 px-2 hover:bg-gray-50 rounded-md cursor-pointer transition-colors duration-150 ${
            level === 0 ? 'font-semibold' : ''
          } ${selectedId === node.id ? 'bg-blue-50 border-l-2 border-blue-500' : ''}`}
          style={{ paddingLeft: `${paddingLeft + 8}px` }}
        >
        
          <Link className="flex items-center gap-2 flex-1" href={`/category/${node.slug}`} passHref>
            <div className="flex items-center gap-2 flex-1">
              <span className={`text-sm ${level === 0 ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
                {node?.name}
              </span>
            </div>
          </Link>

          {hasChildren && 
            <div className="flex items-center gap-2" onClick={(e) => handleNodeClick(node, e)}>
                <ChevronDown 
                  size={16} 
                  className={`transform transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
            </div>
          }
        </div>

        {hasChildren && isExpanded && (
          <div className="ml-2">
            {node.children.map((child: any) => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
        {data.map((node: any) => (
            <TreeNode key={node.id} node={node} />
        ))}
    </>
  );
};

export default CategoryTree;