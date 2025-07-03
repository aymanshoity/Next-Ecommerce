"use client"
import { useReactToPrint } from "react-to-print";
import { Separator } from '@/components/ui/separator';
import React, { forwardRef, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RootState } from '@/redux/store';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { get_single_invoice } from "@/actions/productActions/invoiceAction";
type FixedUseReactToPrintOptions = {
  contentRef: HTMLDivElement | null;
  documentTitle?: string;
  removeAfterPrint?: boolean;
};
// Printable component with forwardRef
const InvoiceContent = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  const cart = useSelector((state: RootState) => state.cart.cart);
  const calculationResult = useSelector((state: RootState) => state.cart.calculationResult);
  const path=usePathname();
  const id = path.split('/').pop();
   const { data: singleInvoice, isLoading  } = useQuery({ 
       queryKey: ['getSingleInvoice', { invoice:Number(id)}], 
       queryFn: get_single_invoice,
      //  enabled: !isNaN(id),
   });
  // Extract invoice number from URL or use a default
  return (
    <div ref={ref} className=" bg-white min-h-[1024px] p-10 border">
      <h1 className='text-3xl font-semibold mb-5'>Order Invoice</h1>
      <Separator />
      <div className='flex flex-row justify-between items-start  my-10'>
        <div className='flex flex-col items-start gap-1 '>
          <h1 className='text-lg font-semibold'>INVOICE NO: #123456789</h1>
          <span className='flex gap-2'><span>DATE:</span><span className='font-semibold'>2023-10-01</span></span>
          <span className='flex gap-2'><span>SHOWROOM CONTACT:</span><span className='font-semibold'>01973406153</span></span>
          <span className='flex gap-2'><span>CUSTOMER CONTACT:</span><span className='font-semibold'>01973406153</span></span>
        </div>
        <div className="">
          <h1 className='text-lg font-semibold '>INVOICE STATUS: <span className="text-red-600">PENDING</span></h1>
        </div>
      </div>


      {/* Billing and Shipping Address */}
      <div className='flex flex-row justify-between items-center gap-5 my-10'>
        <div className='w-[300px]'>
          <h1 className='text-lg font-semibold'>Billing Address</h1>
          <p>Syeda Umme Ayman</p>
          <p>H# 223/A ,R#4, Mohammadia Housing Society,Mohammadpur ,Dhaka-1207</p>
          <p>Bangladesh</p>
          <p>01973507252</p>
        </div>
        <div className='w-[300px]'>
          <h1 className='text-lg font-semibold'>Shipping Address</h1>
          <p>Syeda Umme Ayman</p>
          <p>H# 223/A ,R#4, Mohammadia Housing Society,Mohammadpur ,Dhaka-1207</p>
          <p>Bangladesh</p>
          <p>01973507252</p>
        </div>
      </div>

      <Separator />

      {/* Items Table */}
      <div className='lg:w-full border-0  text-black'>
        <Table className="text-md">
          <TableHeader className='border-0'>
            <TableRow className='font-semibold text-black'>
              <TableHead>Item</TableHead>
              <TableHead className="text-right">Variation</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cart.map((invoice, idx) => (
              <TableRow key={idx}>
                <TableCell>{invoice.name}</TableCell>
                <TableCell className="text-right">{invoice.variation}</TableCell>
                <TableCell className="text-right">{invoice.price}</TableCell>
                <TableCell className="text-right">
                  {invoice.quantity}
                </TableCell>
                <TableCell className="text-right">{(invoice.quantity * invoice.price).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Totals */}
      <div className='flex justify-end'>
        <div className='w-1/3  flex flex-col text-sm py-10 gap-3'>
          <div className='flex justify-between'><h1>SubTotal</h1><h1>{calculationResult?.totalPrice} BDT</h1></div>
          <hr />
          <div className='flex justify-between'><h1>Vat Included</h1><h1>{calculationResult?.single_product_totalVat} BDT</h1></div>
          <hr />
          <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.single_product_totalDiscount} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>{calculationResult?.product_sum_without_delivery_charge} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Received</h1><h1>{calculationResult?.product_sum_without_delivery_charge} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Due</h1><h1>0 BDT</h1></div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className='my-10 flex flex-col py-10 gap-3'>
        <h1 className='text-lg font-semibold'>Terms & Conditions</h1>
        <Separator />
        <ul className='list-inside list-disc pl-5'>
          <li>All sales are final.</li>
          <li>No returns or exchanges after purchase.</li>
          <li>Warranty claims must be made within 30 days of purchase.</li>
          <li>Please keep this invoice for your records.</li>
          <li>For any queries, contact us at</li>
        </ul>
        <Separator />
        <p className='text-lg text-gray-700 font font-semibold'>Powered by:The ICT HUB</p>
        <Link href={'https://theicthub.com'} className='text-gray-700 font-semibold'>Visit: https://theicthub.com</Link>
      </div>
    </div>
  );
});

InvoiceContent.displayName = 'InvoiceContent';

function Invoice() {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    documentTitle: 'Invoice',
    removeAfterPrint: true,
   
  } as FixedUseReactToPrintOptions);


  return (
    <div className='bg-[#eeeeee] min-h-screen '>
      <div className="no-print container  p-4 flex justify-end">
        <Button onClick={handlePrint}>Print Invoice</Button>
      </div>
      <div className="container">
        <InvoiceContent ref={invoiceRef} />
      </div>
    </div>
  );
}

export default Invoice;


