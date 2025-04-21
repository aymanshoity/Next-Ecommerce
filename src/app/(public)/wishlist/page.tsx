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
import { Button } from '@/components/ui/button'


const invoices = [
  {
     invoice: "INV001",
     paymentStatus: "Paid",
     totalAmount: "$250.00",
     paymentMethod: "Credit Card",
  },
  {
     invoice: "INV002",
     paymentStatus: "Pending",
     totalAmount: "$150.00",
     paymentMethod: "PayPal",
  },
  {
     invoice: "INV003",
     paymentStatus: "Unpaid",
     totalAmount: "$350.00",
     paymentMethod: "Bank Transfer",
  },
  {
     invoice: "INV004",
     paymentStatus: "Paid",
     totalAmount: "$450.00",
     paymentMethod: "Credit Card",
  },
  {
     invoice: "INV005",
     paymentStatus: "Paid",
     totalAmount: "$550.00",
     paymentMethod: "PayPal",
  },
  {
     invoice: "INV006",
     paymentStatus: "Pending",
     totalAmount: "$200.00",
     paymentMethod: "Bank Transfer",
  },
  {
     invoice: "INV007",
     paymentStatus: "Unpaid",
     totalAmount: "$300.00",
     paymentMethod: "Credit Card",
  },
]



function Wishlist() {
  return (
    <div className='w-ful mt-24 flex flex-col items-center justify-center'>
 <Table  className='w-[85%] mx-auto border'>
    <TableCaption>A list of your recent invoices.</TableCaption>
    <TableHeader>
       <TableRow>
          <TableHead >Image</TableHead>
          <TableHead>Product Name</TableHead>
          <TableHead>Price</TableHead>
          <TableHead className="text-right">Action</TableHead>
       </TableRow>
    </TableHeader>
    <TableBody>
       {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
             <TableCell className="font-medium">{invoice.invoice}</TableCell>
             <TableCell>{invoice.paymentStatus}</TableCell>
             <TableCell>{invoice.paymentMethod}</TableCell>
             <TableCell className="text-right">
                <Button variant={"ghost"} className="cursor-pointer rounded-full">Remove</Button>
             </TableCell>
          </TableRow>
       ))}
    </TableBody>
   
 </Table>
    </div>
   
  )
}

export default Wishlist