import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Company Valuation | Oscar Kvissberg',
    description: 'Value a listed company with trading comps, precedent transactions, DCF and LBO in a football field.',
}

export default function ValuationLayout({ children }: { children: React.ReactNode }) {
    return children
}
