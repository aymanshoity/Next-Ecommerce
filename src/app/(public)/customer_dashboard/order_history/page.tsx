"use client"
import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { get_user_invoices } from '@/actions/productActions/invoiceAction';
type Props = {}
const orders = [
  {
    orderId: "ANZ123456",
    orderDate: "2025-04-20",
    amount: 8500,
    payment: "Online",
    due: 0,
    paidStatus: "Paid",
    status: "Processing",
  },
  {
    orderId: "ANZ123457",
    orderDate: "2025-04-21",
    amount: 12000,
    payment: "Cash on Delivery",
    due: 12000,
    paidStatus: "Unpaid",
    status: "Pending",
  },
  {
    orderId: "ANZ123458",
    orderDate: "2025-04-22",
    amount: 6700,
    payment: "Online",
    due: 0,
    paidStatus: "Paid",
    status: "Shipped",
  },
  {
    orderId: "ANZ123459",
    orderDate: "2025-04-23",
    amount: 9400,
    payment: "Cash on Delivery",
    due: 9400,
    paidStatus: "Unpaid",
    status: "Pending",
  },
  {
    orderId: "ANZ123460",
    orderDate: "2025-04-24",
    amount: 5000,
    payment: "Online",
    due: 0,
    paidStatus: "Paid",
    status: "Delivered",
  },
];



function OrderHistory({ }: Props) {
  const user=useSelector((state:any)=>state.user);
  console.log(user)
  const { data: invoices, isLoading  } = useQuery({ 
       queryKey: ['getUserInvoices', { page: 1, pageSize: 10,  email: "sadik061@gmail.com", phone: "", }], 
       queryFn: get_user_invoices,
    });
    console.log(invoices)
  return (
    <div className='w-full'>
      <h1 className='text-center  my-10 font-semibold text-2xl'> My Orders</h1>
      {!isLoading && <Table className='w-full lg:table hidden'>
       
        <TableHeader>
          <TableRow>
            <TableHead className="">Order ID</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Paid/Unpaid</TableHead>
            <TableHead className="text-right">Amount (BDT)</TableHead>
            <TableHead className="text-right">Due (BDT)</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          { invoices?.map((invoice:any) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.invoice_number}</TableCell>
              <TableCell>{invoice.createdAt}</TableCell>
              <TableCell>{invoice.payment}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell>
                <span
                  className={`font-semibold ${invoice?.status === "Paid" ? "text-green-600" : "text-red-600"
                    }`}
                >
                  {invoice.status}
                </span>
              </TableCell>
              <TableCell className="text-right">{invoice.amount}৳</TableCell>
              <TableCell className="text-right">{invoice.due}৳</TableCell>
            </TableRow>
          ))}
        </TableBody>

        <TableFooter>
          <TableRow>
            <TableCell colSpan={5}>Total Amount</TableCell>
            <TableCell className="text-right font-bold" colSpan={2}>
              {invoices?.reduce((total:any, order:any) => total + order.payment, 0)}৳
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>}
      {/* <div className='lg:hidden w-full '>
        {orders.map((invoice, idx) => (
          <div key={idx} className='flex flex-col items-start gap-2 my-5 border-b-2 p-2'>
            <p className=''>Order No: {invoice?.orderId} </p>
            <div className=' flex flex-row  items-start justify-between w-full'>
               <p>{invoice?.amount} BDT</p>
               <span
              className={`font-semibold ${invoice.paidStatus === "Paid" ? "text-green-600" : "text-red-600"
                }`}
            >
              {invoice.paidStatus}
            </span>
            </div>
            <div className=' flex flex-row items-start justify-between w-full'>
              <span className='text-gray-400 text-sm'> {invoice.orderDate}</span> 
              <span className='text-gray-400 text-sm'> {invoice.payment}</span>
            </div>
             

            {invoice?.status === "Delivered" && <span className='md:w-fit w-full cursor-pointer text-center bg-green-300 text-white  hover:bg-green-200 px-4 py-2 rounded-md text-xs'><p className='text-green-600 font-semibold'>{invoice?.status}</p></span>}
            {invoice?.status === "Processing" && <span className='md:w-fit w-full cursor-pointer text-center bg-yellow-300 text-white  hover:bg-green-200 px-4 py-2 rounded-md text-xs'><p className='text-yellow-600 font-semibold'>{invoice?.status}</p></span>}
            {invoice?.status === "Pending" && <span className='md:w-fit w-full cursor-pointer text-center bg-red-300 text-white  hover:bg-red-200 px-4 py-2 rounded-md text-xs'><p className='text-red-600 font-semibold'>{invoice?.status}</p></span>}
            {invoice?.status === "Shipped" && <span className='md:w-fit w-full cursor-pointer text-center bg-blue-300 text-white  hover:bg-blue-200 px-4 py-2 rounded-md text-xs'><p className='text-blue-600 font-semibold'>{invoice?.status}</p></span>}


          </div>)
        )}
      </div> */}
    </div >
  )
}

export default OrderHistory