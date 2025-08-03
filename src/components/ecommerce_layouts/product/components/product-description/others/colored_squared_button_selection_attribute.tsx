"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import AddToCart from "./add_to_cart";

export default function ColoredSquaredButtonSelectAttribute({
  product,
  allAttributes,
  selectedVariation,
  setSelectedVariation,
  selectedAttributes,
  setSelectedAttributes,
  cartItemSend, count, setCount }: any) {

  const [availableOptions, setAvailableOptions] = useState<{ [key: number]: number[] }>({});

  // Early return if required props are missing
  if (!product || !allAttributes || !product.variations) {
    return (
      <div className="p-4 border rounded-lg bg-yellow-50">
        <p className="text-sm text-yellow-800">
          Missing required data: product or attributes information
        </p>
      </div>
    );
  }



  // Get unique attribute variations that are actually used in this product
  const getProductAttributeVariations = () => {
    const productAttributes: { [key: string]: Set<number> } = {};

    // Collect all attribute variations used in product variations
    product.variations.forEach((variation: any) => {
      variation.product_variation_attributes.forEach((pva: any) => {
        const attrId = pva.attribute_variation.attribute_id;
        if (!productAttributes[attrId]) {
          productAttributes[attrId] = new Set<number>();
        }
        productAttributes[attrId].add(pva.attribute_variation.id);
      });
    });

    // Convert sets to arrays and get full attribute info
    const result: { [key: string]: any } = {};
    Object.keys(productAttributes).forEach(attrId => {
      const attribute = allAttributes.find((attr: any) => attr.id === parseInt(attrId));
      if (attribute) {
        result[attrId] = {
          ...attribute,
          attribute_variations: attribute.attribute_variations.filter(
            (variation: any) => productAttributes[attrId].has(variation.id)
          )
        };
      }
    });

    return result;
  };

  // Find matching product variation based on selected attributes
  const findMatchingVariation = (selectedAttrs: { [key: string]: number }) => {
    const selectedAttrIds = Object.values(selectedAttrs);

    if (selectedAttrIds.length === 0) return null;

    return product.variations.find((variation: any) => {
      const variationAttrIds = variation.product_variation_attributes.map(
        (pva: any) => pva.attribute_variation.id
      );

      // Check if all selected attributes match this variation
      return selectedAttrIds.every(attrId => variationAttrIds.includes(attrId)) &&
        selectedAttrIds.length === variationAttrIds.length;
    });
  };

  // Get available options for each attribute based on current selections
  const getAvailableOptions = (selectedAttrs: { [key: string]: number }) => {
    const available: { [key: string]: number[] } = {};
    const productAttrs = getProductAttributeVariations();

    Object.keys(productAttrs).forEach(attrId => {
      available[attrId] = [];

      productAttrs[attrId].attribute_variations.forEach((variation: any) => {
        // Create a test selection with this variation
        const testSelection = { ...selectedAttrs, [attrId]: variation.id };

        // Check if any product variation matches this combination
        const hasMatchingVariation = product.variations.some((prodVar: any) => {
          const prodVarAttrIds = prodVar.product_variation_attributes.map(
            (pva: any) => pva.attribute_variation.id
          );

          return Object.values(testSelection).every(selectedId =>
            prodVarAttrIds.includes(selectedId)
          );
        });

        // const hasMatchingVariation = product.variations.some((prodVar: any) => {
        //   return prodVar.stocks.map((stock: any) => {
        //     if(stock.branches_id == 1 && stock.quantity > 0) {
        //         const prodVarAttrIds = prodVar.product_variation_attributes.map(
        //           (pva: any) => pva.attribute_variation.id 
        //         );
        //         return Object.values(testSelection).every(selectedId =>
        //           prodVarAttrIds.includes(selectedId)
        //         );
        //     }

        //   });

        // });

        if (hasMatchingVariation) {
          available[attrId].push(variation.id);
        }
      });
    });

    return available;
  };

  // Handle attribute selection
  const handleAttributeSelect = (attributeId: number, variationId: number) => {
    const newSelected = { ...selectedAttributes, [attributeId]: variationId };
    setSelectedAttributes(newSelected);

    const matchingVariation = findMatchingVariation(newSelected);
    setSelectedVariation(matchingVariation);
  };

  // Update available options when selections change
  useEffect(() => {
    if (product && product.variations && allAttributes) {
      const available = getAvailableOptions(selectedAttributes);
      setAvailableOptions(available);
    }
    if (product?.has_variation === false) {
    return setSelectedVariation(product?.variations[0]);
  }

  }, [selectedAttributes, product, allAttributes]);

  const productAttributes = getProductAttributeVariations();
  
  return (
    <div className="w-full">
      <p className='mb-5  text-3xl'>{selectedVariation != null ? selectedVariation.selling_price : product?.selling_price} BDT</p>
      {Object.values(productAttributes).map((attribute) => (
        <div key={attribute.id} className="space-y-4">
          <div className="flex gap-2 mt-4 mb-4">
            {attribute.button_type === "image" && (
              <div>
                <h3 className="text-sm mb-2">{attribute.title}:</h3>
                <div className="flex flex-wrap gap-2">
                  {attribute.attribute_variations.map((value: any) => {
                    const isSelected = selectedAttributes[attribute.id] === value.id;
                    const isAvailable = availableOptions[attribute.id]?.includes(value.id) !== false;

                    return (
                      <Button
                        key={value.id}
                        className={`cursor-pointer border-1 shadow-none rounded-none bg-transparent hover:bg-gray-50 ${isSelected ? 'bg-gray-900 text-white' : ''
                          } ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => isAvailable && handleAttributeSelect(attribute.id, value.id)}
                        variant="default"
                        disabled={!isAvailable}
                      >
                        <span className={`font-bold text-gray-500 ${isSelected ? 'text-white decoration-2' : ''
                          }`}>
                          {value.title}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}
            {attribute.button_type === "flat" && (
              <div>
                <h3 className="text-sm mb-2">{attribute.title}:</h3>
                <div className="flex flex-wrap gap-2">
                  {attribute.attribute_variations.map((value: any) => {
                    const isSelected = selectedAttributes[attribute.id] === value.id;
                    const isAvailable = availableOptions[attribute.id]?.includes(value.id) !== false;

                    return (
                      <Button
                        key={value.id}
                        className={`cursor-pointer hover:bg-transparent ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        onClick={() => isAvailable && handleAttributeSelect(attribute.id, value.id)}
                        variant="ghost"
                        disabled={!isAvailable}
                      >
                        <span className={`font-bold text-gray-500 ${isSelected ? 'text-gray-900 underline underline-offset-8 decoration-2' : ''
                          }`}>
                          {value.title}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}
            {attribute.button_type === "square" && (
              <div>
                <h3 className="text-sm mb-2">{attribute.title}:</h3>
                <div className="flex flex-wrap gap-2">
                  {attribute.attribute_variations.map((value: any) => {
                    const isSelected = selectedAttributes[attribute.id] === value.id;
                    const isAvailable = availableOptions[attribute.id]?.includes(value.id) !== false;

                    return (
                      <Button
                        key={value.id}
                        className={`cursor-pointer w-12 h-12 border-2 ${isSelected ? 'border-gray-900 bg-gray-100' : 'border-gray-300'
                          } ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => isAvailable && handleAttributeSelect(attribute.id, value.id)}
                        variant="outline"
                        disabled={!isAvailable}
                      >
                        <span className={`font-bold text-xs ${isSelected ? 'text-gray-900' : 'text-gray-500'
                          }`}>
                          {value.title}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Selected Variation Info */}
      {selectedVariation && (
        <div className="mt-6 p-4 border rounded-lg bg-gray-50">
          <h4 className="font-semibold mb-2">Selected Variation:</h4>
          <p className="text-sm text-gray-600">
            <strong>Title:</strong> {selectedVariation.title}
          </p>
          <p className="text-sm text-gray-600">
            <strong>SKU:</strong> {selectedVariation.sku}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Price:</strong> ${selectedVariation.selling_price}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Stock:</strong> {selectedVariation.stocks.reduce((total: number, stock: any) => total + stock.quantity, 0)} units
          </p>
          <p className="text-sm text-gray-600">
            <strong>Attributes:</strong> {
              selectedVariation.product_variation_attributes
                .map((pva: any) => pva.attribute_variation.title)
                .join(', ')
            }
          </p>
        </div>
      )}
      {selectedVariation && selectedVariation.stocks.reduce((total: number, stock: any) => total + stock.quantity, 0) === 0 ? <span className="text-red-500 font-semibold mt-4">Out of stock</span> : <></>}

      {/* Debug Info */}
      {/* <div className="mt-4 p-4 border rounded-lg bg-blue-50">
        <h4 className="font-semibold mb-2">Debug Info:</h4>
        <p className="text-sm">
          <strong>Selected Attributes:</strong> {JSON.stringify(selectedAttributes)}
        </p>
        <p className="text-sm">
          <strong>Total Variations:</strong> {product.variations.length}
        </p>
      </div> */}
      <AddToCart
        product={product}
        allAttributes={allAttributes}
        selectedVariation={selectedVariation}
        setSelectedVariation={setSelectedVariation}
        selectedAttributes={selectedAttributes}
        setSelectedAttributes={setSelectedAttributes}
      />
    </div>
  );
}