function CancellationsAndRefunds() {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-10 mb-20">
            <h1 className="text-3xl font-bold mb-6 text-center">Cancellations and Refunds</h1>

            <p className="text-base text-gray-800 leading-relaxed mb-6">
                PASS IT ON aims to give every student a fair and hassle-free experience. However, since we act only as a platform connecting student buyers and sellers, the cancellation and refund policies are primarily handled by individual sellers.
            </p>

            <p className="text-base text-gray-800 leading-relaxed mb-6">
                <strong>Cancellations:</strong><br />
                • A cancellation request may be accepted only if the seller has not shipped the item.<br />
                • Once shipment is initiated, cancellation is at the seller’s discretion.<br />
                • Perishable or non-returnable items are not eligible for cancellation.
            </p>

            <p className="text-base text-gray-800 leading-relaxed mb-6">
                <strong>Refunds & Replacements:</strong><br />
                Refunds may be provided if:
                <ul className="list-disc list-inside my-2 ml-4">
                    <li>The product delivered is damaged or defective.</li>
                    <li>The item is significantly different from the listing description.</li>
                </ul>
                Buyers must contact the seller within <strong>6–8 days</strong> of receiving the product and provide proof (images/video).
            </p>

            <p className="text-base text-gray-800 leading-relaxed mb-6">
                If the product has a manufacturer warranty, the user should contact the manufacturer directly.
                Any approved refund may take <strong>3–5 business days</strong> to reflect depending on the payment provider.
            </p>

            <p className="text-base text-gray-800 leading-relaxed">
                For platform-related issues or support, you may contact:
                <br />
                <a
                    href="mailto:hiteshsharma1175@gmail.com"
                    className="text-blue-600 underline"
                >
                    hiteshsharma1175@gmail.com
                </a>
            </p>
        </div>
    );
}

export default CancellationsAndRefunds;
