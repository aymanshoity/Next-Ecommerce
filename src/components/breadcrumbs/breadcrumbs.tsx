import React from 'react'
import Link from 'next/link'
import { SlashIcon } from 'lucide-react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

type Route = {
  label: string
  href?: string // optional: last item might not have href
}

type BreadcrumbsProps = {
  routeArray: Route[]
}

function Breadcrumbs({ routeArray }: BreadcrumbsProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink >
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {routeArray.map((route, index) => {
          const isLast = index === routeArray.length - 1

          return (
            <React.Fragment key={index}>
              <BreadcrumbSeparator>
                <SlashIcon />
              </BreadcrumbSeparator>

              <BreadcrumbItem>
                {isLast || !route.href ? (
                  <BreadcrumbPage>{route.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={route.href}>{route.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default Breadcrumbs
