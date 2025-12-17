import { useParams } from 'react-router-dom'

function LegalPage() {
  const { type } = useParams()

  const legalContent = {
    terms: {
      title: 'Terms & Conditions',
      content: [
        'By booking a travel package through WanderWave, you agree to the following terms:',
        '• All bookings are subject to availability and confirmation',
        '• Prices are subject to change until booking is confirmed',
        '• Travelers are responsible for valid passports, visas, and travel documents',
        '• We reserve the right to modify itineraries due to circumstances beyond our control',
        '• Cancellation policies vary by package and are clearly stated at booking',
        '• Travel insurance is recommended for all international trips',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      content: [
        'WanderWave is committed to protecting your privacy:',
        '• We collect personal information only for booking and service purposes',
        '• Your data is securely stored and never shared with third parties without consent',
        '• We use industry-standard encryption for payment processing',
        '• You can request access, modification, or deletion of your personal data at any time',
        '• Cookies are used to enhance your browsing experience and analyze site usage',
        '• By using our services, you consent to our privacy practices as described',
      ],
    },
    refunds: {
      title: 'Refund & Cancellation Policy',
      content: [
        'Our cancellation and refund policies are designed to be fair and transparent:',
        '• Cancellations made 30+ days before departure: 90% refund',
        '• Cancellations made 15-30 days before departure: 70% refund',
        '• Cancellations made 7-14 days before departure: 50% refund',
        '• Cancellations made less than 7 days before departure: No refund',
        '• Refunds are processed within 7-14 business days to the original payment method',
        '• Special packages may have different cancellation terms (clearly stated at booking)',
        '• Force majeure events may result in credit vouchers instead of refunds',
      ],
    },
  }

  const currentContent = legalContent[type] || legalContent.terms

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        {currentContent.title}
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Last updated: {new Date().toLocaleDateString()}
      </p>
      <div className="space-y-4 rounded-2xl bg-slate-900/80 p-6 text-xs text-slate-300 ring-1 ring-white/5">
        {currentContent.content.map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  )
}

export default LegalPage



