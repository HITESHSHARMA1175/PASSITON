function ShippingPolicy() {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-10 mb-20">
            <h1 className="text-3xl font-bold mb-6 text-center">Shipping Policy</h1>

            <p className="text-base text-gray-800 leading-relaxed">
                PASSITON is a platform that connects student sellers and buyers. We do not manage shipping directly.
                The seller is fully responsible for product packaging, dispatch, shipping, and delivery.
                <br /><br />
                Delivery timelines depend on the courier company, postal service, or the seller’s location.
                PASSITON is not responsible for delays, loss, or damage during transit.
                <br /><br />
                Buyers will receive delivery confirmation via email provided during registration.
            </p>

            <p className="text-base text-gray-800 leading-relaxed mt-4">
                For any platform-related help, you can contact:
                <br />
                <strong>Phone:</strong> 7705074250 <br />
                <strong>Email:</strong>{" "}
                <a href="mailto:hiteshsharma1175@gmail.com" className="text-blue-600 underline">
                    hiteshsharma1175@gmail.com
                </a>
            </p>
        </div>
    );
}

export default ShippingPolicy;
