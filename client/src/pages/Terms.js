import React from 'react';

const S = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-lg font-bold text-white mb-3">{title}</h2>
    <div className="text-sm text-gray-400 leading-relaxed space-y-2">{children}</div>
  </div>
);

export default function Terms({ onBack }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <button
          onClick={onBack}
          className="text-brand-400 hover:text-brand-300 text-sm mb-8 flex items-center gap-1 transition"
        >
          ← Back
        </button>

        <div className="mb-10">
          <div className="text-xs text-brand-400 font-semibold uppercase tracking-widest mb-2">
            Zolilo by Budhigence Labs LLP
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Terms & Conditions
          </h1>
          <p className="text-gray-500 text-sm">
            Last updated: January 1, 2025
          </p>
        </div>

        <S title="1. Acceptance of Terms">
          <p>
            By accessing or using Zolilo (operated by Budhigence Labs LLP), you agree to be bound
            by these Terms and Conditions. If you disagree with any part, you may not access the
            service.
          </p>
        </S>

        <S title="2. Use of Meta Graph API">
          <p>
            Zolilo integrates with Meta's WhatsApp Business API. Your use of this feature must
            comply with Meta's Platform Terms, WhatsApp Business Policy, and applicable messaging
            laws. You are responsible for obtaining proper opt-in consent from your message
            recipients.
          </p>
        </S>

        <S title="3. Acceptable Use">
          <p>
            You may not use Zolilo to send spam, unsolicited messages, illegal content, or messages
            that violate WhatsApp's policies. Abuse of the platform may result in immediate account
            termination and reporting to Meta.
          </p>
        </S>

        <S title="4. Subscription & Billing">
          <p>
            Paid plans are billed monthly or annually. All prices are in Indian Rupees (INR) and
            inclusive of applicable taxes. Refunds are available within 7 days of purchase if the
            service has not been materially used.
          </p>
        </S>

        <S title="5. Intellectual Property">
          <p>
            Zolilo and its content, features, and functionality are owned by Budhigence Labs LLP
            and are protected by Indian and international copyright, trademark, and other
            intellectual property laws.
          </p>
        </S>

        <S title="6. Limitation of Liability">
          <p>
            To the maximum extent permitted by law, Budhigence Labs LLP shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages resulting from your
            use of the service.
          </p>
        </S>

        <S title="7. Governing Law">
          <p>
            These Terms shall be governed by the laws of India. Any disputes shall be subject to the
            exclusive jurisdiction of the courts of Bengaluru, Karnataka, India.
          </p>
        </S>

      </div>
    </div>
  );
}