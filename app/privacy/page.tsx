import React from 'react'

export default function PrivacyPage() {
  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-cormorant font-semibold text-[48px] md:text-[64px] text-hw-cream mb-12">Privacy Policy</h1>
          
          <div className="prose prose-invert max-w-none font-sans text-[15px] text-hw-silver leading-relaxed space-y-8">
            <p className="font-mono text-[11px] text-hw-gold uppercase tracking-widest">Last updated: May 2026</p>
            
            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">1. Introduction</h2>
              <p>
                Hartwell Motor Group ("we", "our", or "us") is committed to protecting and respecting your privacy. This policy sets out the basis on which any personal data we collect from you, or that you provide to us, will be processed.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">2. Information we collect</h2>
              <p>We may collect and process the following data about you:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Information you provide by filling in forms on our website (hartwell.forecouriq.co.uk).</li>
                <li>If you contact us, we may keep a record of that correspondence.</li>
                <li>Details of transactions you carry out through our site.</li>
                <li>Details of your visits to our site including, but not limited to, traffic data, location data, and other communication data.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">3. How we use your information</h2>
              <p>We use information held about you in the following ways:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>To provide you with information, products, or services that you request from us.</li>
                <li>To carry out our obligations arising from any contracts entered into between you and us.</li>
                <li>To notify you about changes to our service.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">4. Data Storage</h2>
              <p>
                All information you provide to us is stored on secure servers. Any payment transactions will be encrypted. Where we have given you (or where you have chosen) a password which enables you to access certain parts of our site, you are responsible for keeping this password confidential.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">5. Your Rights</h2>
              <p>
                Under the GDPR, you have the right to access information held about you. Your right of access can be exercised in accordance with the Act.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider">6. Contact</h2>
              <p>
                Questions, comments, and requests regarding this privacy policy are welcomed and should be addressed to info@hartwellprestige.co.uk.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}
