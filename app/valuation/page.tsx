'use client'

import { useEffect, useState } from 'react'

const Valuation = () => {
    const [src, setSrc] = useState<string>()

    // Det som står efter # skickas vidare, så att till exempel /valuation#CLAS-B.ST öppnar Clas Ohlson
    useEffect(() => {
        setSrc(`/valuation/app/index.html${window.location.hash}`)
    }, [])

    return (
        <main className="fixed inset-x-0 bottom-0 top-10 bg-black">
            {src && (
                <iframe
                    src={src}
                    title="Company Valuation"
                    allow="clipboard-write"
                    className="block w-full h-full border-0"
                />
            )}
        </main>
    )
}

export default Valuation
