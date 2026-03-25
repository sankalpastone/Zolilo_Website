import React from 'react';

const S = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-lg font-bold text-white mb-3">{title}</h2>
    <div className="text-sm text-gray-400 leading-relaxed space-y-2">{children}</div>
  </div>
);

export default function Privacy({ onBack }) {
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
            Privacy Policy
          </h1>
          <p className="text-gray-500 text-sm">
            Last updated: January 1, 2025
          </p>
        </div>

        <S title="1. Information We Collect">
          <p>
            We collect information you provide directly to us, such as when you create an account,
            connect your WhatsApp Business Account, or contact us for support. This includes:
            business name, email address, phone number, WhatsApp Business Account details, and
            usage data within our platform.
          </p>
        </S>

        <S title="2. Meta Graph API Data">
          <p>
            When you connect your WhatsApp Business Account via Meta's Graph API, we access your
            WhatsApp Business Account ID, phone number IDs, and message templates. We do NOT read
            the content of individual messages sent to your customers. All API tokens are encrypted
            at rest using AES-256 encryption.
          </p>
        </S>

        <S title="3. How We Use Your Information">
          <p>
            We use your information to provide, maintain, and improve our services; send
            transactional and service-related communications; analyze usage patterns to enhance the
            platform; and comply with legal obligations.
          </p>
        </S>

        <S title="4. Data Storage & Security">
          <p>
            Your data is stored on servers located in India and complies with applicable data
            protection laws. We implement industry-standard security measures including encryption
            in transit (TLS 1.3) and at rest, regular security audits, and access controls.
          </p>
        </S>

        <S title="5. Data Sharing">
          <p>
            We do not sell your personal data. We may share data with service providers who assist
            us in operating our platform (e.g., cloud hosting, analytics), as required by law, or
            with your explicit consent.
          </p>
        </S>

        <S title="6. Your Rights">
          <p>
            You have the right to access, update, or delete your personal information at any time.
            You may also request data portability or withdraw consent for specific processing
            activities. Contact us at shashank@zolilo.com to exercise these rights.
          </p>
        </S>

        <S title="7. Contact Us">
          <p>
            For privacy-related queries, contact Budhigence Labs LLP at: shashank@zolilo.com or
            write to us at our registered address in Bengaluru, India.
          </p>
        </S>

      </div>
    </div>
  );
}