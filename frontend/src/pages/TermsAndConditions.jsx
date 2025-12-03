import React from "react";

const TermsAndConditions = () => {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-10 mb-20">
            <h1 className="text-3xl font-bold mb-6 text-center">Terms and Conditions</h1>
            <p className="text-sm text-gray-500 text-right mb-4">Last updated: December 2, 2025</p>

            <div className="space-y-6 text-gray-800 text-base leading-relaxed">
                <p>
                    Welcome to <strong>Passiton</strong>! These Terms and Conditions ("Terms") govern your access to and use
                    of the Passiton platform (“Platform”, “we”, “our”, or “us”), a student-to-student marketplace for buying
                    and selling used goods. By accessing or using Passiton, you agree to be bound by these Terms.
                </p>

                <p>
                    The content of this site is subject to change without notice. Neither we nor any third parties provide any
                    warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information
                    and materials found or offered on this website for any particular purpose. Your use of any information or materials
                    on our website and/or product pages is entirely at your own risk.
                </p>

                <h2 className="text-xl font-semibold mt-6">1. Eligibility</h2>
                <ul className="list-disc list-inside ml-4">
                    <li>Passiton is intended for university students and approved community members.</li>
                    <li>You must be at least 18 years old or legally capable to enter into these Terms.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">2. Account Registration</h2>
                <ul className="list-disc list-inside ml-4">
                    <li>Register using accurate, up-to-date information.</li>
                    <li>You're responsible for maintaining the confidentiality of your account.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">3. User Responsibilities</h2>
                <p>By using Passiton, you agree to:</p>
                <ul className="list-disc list-inside ml-4">
                    <li>Only list legal, non-prohibited, and personally owned items.</li>
                    <li>Refrain from fraudulent, misleading, or abusive behavior.</li>
                    <li>Communicate respectfully with other users and complete transactions in good faith.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">4. Prohibited Items</h2>
                <p>The following items are strictly prohibited on Passiton:</p>
                <ul className="list-disc list-inside ml-4">
                    <li>Alcohol, tobacco, or drugs</li>
                    <li>Weapons or hazardous materials</li>
                    <li>Stolen or counterfeit goods</li>
                    <li>Items violating university policies or laws</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">5. Transactions and Payments</h2>
                <ul className="list-disc list-inside ml-4">
                    <li>Passiton is a facilitator and not a party to individual transactions.</li>
                    <li>Users must agree on prices and delivery themselves.</li>
                    <li>Online payments are managed by third-party providers (e.g., Razorpay) where available.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">6. Content and Listings</h2>
                <ul className="list-disc list-inside ml-4">
                    <li>You grant Passiton a non-exclusive license to display your listing content.</li>
                    <li>Do not upload offensive or misleading content.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">7. Termination</h2>
                <p>
                    We may suspend or terminate accounts that violate these Terms or engage in harmful activities.
                </p>

                <h2 className="text-xl font-semibold mt-6">8. Liability and Disclaimers</h2>
                <p>
                    Passiton is not responsible for the quality, legality, or safety of listed items, or for any harm resulting
                    from platform use.
                </p>

                <h2 className="text-xl font-semibold mt-6">9. Modifications to Terms</h2>
                <p>
                    We may update these Terms. Continued use of the Platform after changes means you accept the new Terms.
                </p>

                <h2 className="text-xl font-semibold mt-6">10. Contact</h2>
                <p>
                    For questions or concerns, contact us at:{" "}
                    <a href="mailto:hiteshsharma1175@gmail.com" className="text-blue-600 underline">
                        hiteshsharma1175@gmail.com
                    </a>
                </p>
            </div>
        </div>
    );
};

export default TermsAndConditions;
