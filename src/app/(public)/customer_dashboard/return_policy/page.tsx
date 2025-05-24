import React from 'react'

type Props = {}

function ReturnPolicy({}: Props) {
  return (
    <div className='w-full'>
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'> Return Policy</h1>
      <p>
  Thank you for shopping with <strong>Anzara Bangladesh Limited</strong>, your trusted destination for exclusive bridal and party wears. We strive to provide you with the highest quality products and exceptional customer service. Please read our return policy carefully to ensure a smooth and satisfactory shopping experience.
</p>

<h2 className="mt-4 font-bold">Cancellations</h2>
<p>
  Unfortunately, we do not allow order cancellations once they have been placed. Therefore, please review your order carefully before completing the purchase.
</p>

<h2 className="mt-4 font-bold">Returns Eligibility</h2>
<p>
  Returns will only be accepted if the following conditions are met: The request for return is made within 24 hours of receiving the product. The dress retains its original tag and order number, which should be intact and attached to the garment.
</p>

<h2 className="mt-4 font-bold">Valid Reasons for Return</h2>
<p>
  Returns will only be accepted in the following situations:
</p>
<ul className="list-disc list-inside ml-4">
  <li>The dress is damaged upon arrival.</li>
  <li>There are significant issues with the measurements that prevent proper fitting.</li>
</ul>

<h2 className="mt-4 font-bold">Refund Policy</h2>
<p>
  Please note that we do not offer refunds for returned items. Instead, we provide the following options:
</p>

<h3 className="mt-2 font-semibold">Alteration or Exchange</h3>
<p>
  If the same design is available in stock, we will gladly alter or exchange the damaged or ill-fitting dress with a fresh one. Our skilled team will work diligently to ensure that the dress meets your expectations.
</p>

<h3 className="mt-2 font-semibold">Alternative Product</h3>
<p>
  In the event that the same design is sold out or unavailable, we will offer you the opportunity to select a different product of the same price range as a replacement. We believe in providing you with options that align with your preferences.
</p>

<h2 className="mt-4 font-bold">Return Process</h2>
<p>
  To initiate a return, please follow these steps:
</p>
<ul className="list-decimal list-inside ml-4">
  <li>Contact our customer service team within 24 hours of receiving the product, mentioning your order number and the reason for the return.</li>
  <li>Our team will guide you through the return process and provide you with the necessary instructions for returning the item.</li>
</ul>

<h2 className="mt-4 font-bold">Return Shipping</h2>
<p>
  Please note that the cost of return shipping will be the responsibility of the customer unless the return is due to an error on our part (e.g., wrong item or size sent). We recommend using a reputable shipping service with tracking to ensure the safe return of the item.
</p>

<h2 className="mt-4 font-bold">Final Sale Items</h2>
<p>
  Please be aware that items marked as "Final Sale" or purchased during a promotional or clearance event are not eligible for return or exchange, except in the case of damage or measurement issues.
</p>

<p className="mt-4">
  We value your satisfaction and aim to provide you with a seamless shopping experience. If you have any questions or concerns regarding our return policy, please don't hesitate to contact our customer service team, who will be more than happy to assist you.
</p>

<p className="mt-4 font-semibold">
  Thank you for choosing Anzara Bangladesh Limited.
</p>

    </div>
  )
}

export default ReturnPolicy