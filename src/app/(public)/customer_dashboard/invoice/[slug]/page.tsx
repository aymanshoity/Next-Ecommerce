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
// type FixedUseReactToPrintOptions = {
//   contentRef: HTMLDivElement | null;
//   documentTitle?: string;
//   removeAfterPrint?: boolean;
// };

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
   const date = new Date(singleInvoice?.createdAt);

  // Extract invoice number from URL or use a default
  return (
    <div ref={ref} className="print-container-ecommerce bg-white min-h-[1024px] p-10 border">
      <h1 className='text-3xl font-semibold mb-5'>Order Invoice</h1>
      <Separator />
      <div className='print-flex-between-center flex md:flex-row flex-col  md:justify-between md:items-center gap-5 my-10'>
        <div className='lg:w-[300px] w-[250px] '>
          <h1 className='invoice_title font-semibold'>INVOICE NO: {singleInvoice?.invoice_number}</h1>
          <span className='flex invoice_text gap-2'><span>DATE:</span><span className='font-semibold'>{date.toLocaleString('en-US')}</span></span>
          <span className='flex invoice_text gap-2'><span>SHOWROOM CONTACT:</span><span className='font-semibold'>01973406153</span></span>
        </div>
        <div className='lg:w-[300px] w-[250px] '>
          <h1 className='invoice_title font-semibold '>INVOICE STATUS: <span className="text-red-600">{singleInvoice?.status.toUpperCase()}</span></h1>
        <span className='flex invoice_text gap-2'><span>PAYMENT METHOD:</span><span className='font-semibold'>{singleInvoice?.payment_method}</span></span>
        <span className='flex invoice_text gap-2'><span>DELIVERY METHOD:</span><span className='font-semibold'>{singleInvoice?.delivery_method}</span></span>
        </div>
      </div>


      {/* Billing and Shipping Address */}
      <div className='print-flex-between-center flex  md:flex-row flex-col md:justify-between md:items-center gap-5 my-10 '>
        <div className='lg:w-[300px] w-[250px]'>
          <h1 className='invoice_title font-semibold'>Billing Address</h1>
          <p className="invoice_text">{singleInvoice?.customer?.name}</p>
          <p className="invoice_text">{singleInvoice?.customer?.address} ,{singleInvoice?.customer?.city} ,{singleInvoice?.customer?.state}</p>
          <p className="invoice_text">{singleInvoice?.customer?.country}</p>
          <p className="invoice_text">{singleInvoice?.customer?.phone}</p>
        </div>
        <div className='lg:w-[300px] w-[250px] '>
          <h1 className='invoice_title font-semibold'>Shipping Address</h1>
          <p className="invoice_text">{singleInvoice?.customer?.name}</p>
          <p className="invoice_text">{singleInvoice?.customer?.address} ,{singleInvoice?.customer?.city} ,{singleInvoice?.customer?.state}</p>
          <p className="invoice_text">{singleInvoice?.customer?.country}</p>
          <p className="invoice_text">{singleInvoice?.customer?.phone}</p>
        </div>
      </div>

      <Separator />

      {/* Items Table */}
      <div className='w-full border-0  text-black'>
        <Table className="md:text-md invoice_text">
          <TableHeader className='border-0'>
            <TableRow className='font-semibold text-black'>
              <TableHead>Item</TableHead>
              {/* <TableHead className="text-right">Variation</TableHead> */}
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {singleInvoice?.invoice_items?.map((invoice:any, idx:number) => (
              <TableRow key={invoice?.product_variation_id}>
                <TableCell>{invoice.product_variation_name}</TableCell>
                {/* <TableCell className="text-right">{invoice.variation}</TableCell> */}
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
      <div className='md:flex md:justify-end'>
        <div className=' print-w-40  print-align-right lg::w-1/3 md:w-1/2 w-full flex flex-col lg:text-sm invoice_text py-10 gap-3'>
          <div className='flex justify-between'><h1>SubTotal</h1><h1>{singleInvoice?.payment} BDT</h1></div>
          <hr />
          <div className='flex justify-between'><h1>Vat Included</h1><h1>{singleInvoice?.payment} BDT</h1></div>
          <hr />
          <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{singleInvoice?.discount} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>{singleInvoice?.bill} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Received</h1><h1>{singleInvoice?.payment} BDT</h1></div>
          <hr />
          <div className='flex justify-between font-bold'><h1>Due</h1><h1>{singleInvoice?.due} BDT</h1></div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className='my-10 flex flex-col py-10 gap-3'>
        <h1 className='invoice_title font-semibold'>Terms & Conditions</h1>
        <Separator />
        <ul className='list-inside list-disc pl-5 lg:text-md invoice_text'>
          <li>All sales are final.</li>
          <li>No returns or exchanges after purchase.</li>
          <li>Warranty claims must be made within 30 days of purchase.</li>
          <li>Please keep this invoice for your records.</li>
          <li>For any queries, contact us at</li>
        </ul>
        <Separator />
        <p className='invoice_title text-gray-700 font font-semibold'>Powered by:The ICT HUB</p>
        <Link href={'https://theicthub.com'} className='lg:text-md invoice_text text-gray-700 font-semibold'>Visit: https://theicthub.com</Link>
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
  } );


  return (
    <div className='bg-[#eeeeee] min-h-screen '>
      <div className="no-print container-ecommerce  p-4 flex justify-end">
        <Button onClick={handlePrint}>Print Invoice</Button>
      </div>
      <div className="container-ecommerce">
        <InvoiceContent ref={invoiceRef} />
      </div>
    </div>
  );
}

export default Invoice;


