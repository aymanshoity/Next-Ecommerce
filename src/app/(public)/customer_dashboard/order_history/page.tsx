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
import dayjs from 'dayjs'
import Link from 'next/link';
import { NotebookPen } from 'lucide-react';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';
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
  const user = useSelector((state: any) => state.user.userInfo);
   const searchParams = useSearchParams();
     const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
     const pageSize = searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 10;
  console.log(user)
  const { data: invoices, isLoading } = useQuery({
    queryKey: ['getUserInvoices', { page: page, pageSize: pageSize, email: user?.email, phone:user?.phone, }],
    queryFn: get_user_invoices,
  });
  console.log(invoices)
  return (
    <div className='w-full'>
      <h1 className='text-center  my-10 font-semibold text-2xl'> My Orders</h1>
      {!isLoading && <Table className='w-full lg:table hidden mb-5'>

        <TableHeader>
          <TableRow>
            <TableHead className="">Order ID</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Bill (BDT)</TableHead>
            <TableHead>Paid/Unpaid</TableHead>
            <TableHead className="text-right">Delivery Method</TableHead>
            <TableHead className="text-right">Payment (BDT)</TableHead>
            <TableHead className="text-right">Due (BDT)</TableHead>
            <TableHead className="text-right">Invoice Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {invoices?.data?.data?.map((invoice: any) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.invoice_number}</TableCell>
              <TableCell>{dayjs(invoice.createdAt).format("D MMMM, YYYY")}</TableCell>

              <TableCell>{invoice.status}</TableCell>
              <TableCell>{invoice.bill}</TableCell>
              <TableCell>
                <span
                  className={`font-semibold ${invoice?.due == 0 ? "text-green-600" : "text-red-600"
                    }`}
                >
                  {invoice?.due == 0 ? "Paid" : "Unpaid"}
                </span>
              </TableCell>
              <TableCell className="text-right">{invoice?.delivery_method} </TableCell>
              <TableCell className="text-right">{invoice?.payment} </TableCell>
              <TableCell className="text-right">{invoice?.due} </TableCell>
              <TableCell className="text-right"><Link href={`/customer_dashboard/invoice/${invoice.id}`}>View Invoice</Link></TableCell>
            </TableRow>
          ))}
        </TableBody>

        {/* <TableFooter>
          <TableRow>
            <TableCell colSpan={5}>Total Amount</TableCell>
            <TableCell className="text-right font-bold" colSpan={2}>
              {invoices?.reduce((total:any, order:any) => total + order.payment, 0)}৳
            </TableCell>
          </TableRow>
        </TableFooter> */}
      </Table>}
      <div className='lg:hidden w-full mb-5'>
        {invoices?.data?.data?.map((invoice: any, idx: number) => (
          <div key={idx} className='flex flex-col items-start gap-2 my-5 border-b-2 p-2'>
             <span className='flex gap-3'> <NotebookPen /><p className=''>Order No: {invoice?.id} </p></span>
            <div className=' flex flex-row  items-start justify-between w-full'>
              <p>{invoice?.bill} BDT</p>
              <span
                className={`font-semibold ${invoice.due === 0 ? "text-green-600" : "text-red-600"
                  }`}
              >
                {invoice?.due == 0 ? "Paid" : "Unpaid"}
              </span>
            </div>
            <div className=' flex flex-row items-start justify-between w-full'>

              <div>
                <p className='text-gray-400 text-sm pb-1'>{dayjs(invoice.createdAt).format("D MMMM, YYYY")}</p>
                <p className='text-gray-400 text-xs text-right'>{invoice.delivery_method}</p>
              </div>
              <div>
                <p className='text-gray-400 text-sm'>{invoice.payment} BDT</p>
                <p className='text-gray-400 text-xs text-right pb-1'>{invoice.due} BDT due</p>
              </div>
            </div>

            <div className=' flex flex-row items-start justify-between w-full'>
              {invoice?.status === "delivered" && <p className='text-green-600 font-semibold'>{invoice?.status}</p>}
              {invoice?.status === "processing" && <p className='text-yellow-600 font-semibold'>{invoice?.status}</p>}
              {invoice?.status === "pending" && <p className='text-blue-600 font-semibold'>{invoice?.status}</p>}
              {invoice?.status === "cancelled" && <p className='text-gray-600 font-semibold'>{invoice?.status}</p>}
              <Link className='text-sm' href={`/invoice/${invoice.id}`}>View Invoice</Link>
            </div>

          </div>)
        )}
      </div>
      <CustomPagination data={invoices?.data} isLoading={isLoading}/>
    </div >
  )
}

export default OrderHistory