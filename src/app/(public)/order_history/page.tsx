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
import { Trash2 } from 'lucide-react'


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



function orderHistory() {
  return (
   <div className='container-ecommerce '>
   <h1 className='text-2xl text-center font-semibold mb-10'>My Last Orders</h1>
   <Table >
            <TableHeader>
               <TableRow>
                  <TableHead className="text-center">Item</TableHead>
                  <TableHead className="text-center">Price</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-center">Action</TableHead>
               </TableRow>
            </TableHeader>
            <TableBody className='text-center'>
               {invoices.map((invoice, idx) => (
                  <TableRow key={invoice.invoice}>
                     <TableCell>{invoice.invoice}</TableCell>
                     <TableCell>{invoice.totalAmount}</TableCell>
                     <TableCell>{invoice.paymentStatus}</TableCell>
                     <TableCell className="text-center  mx-auto cursor-pointer flex gap-5">
                         <h1>Add to Cart</h1><Trash2 className='text-red-600 size-[16px]  mx-auto' />
                     </TableCell>
                  </TableRow>
               ))}
            </TableBody>
            {/* <TableFooter>
               <TableRow>
                  <TableCell className="text-center" colSpan={3}>Total</TableCell>
                  <TableCell className="text-center">$}</TableCell>
               </TableRow>
            </TableFooter> */}
         </Table>
</div>
   
  )
}

export default orderHistory