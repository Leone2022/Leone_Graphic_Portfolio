export const metadata = {
  title: 'Privacy Policy - Leone | Graphic Designer',
  description: 'Privacy policy for Leone\'s portfolio website.',
}

export default function Privacy() {
  return (
    <div className="pt-24 pb-16 section-padding bg-white">
      <div className="container-max max-w-4xl">
        <h1 className="text-4xl font-display font-bold gradient-text mb-8">
          Privacy Policy
        </h1>
        
        <div className="prose prose-navy max-w-none">
          <p className="text-lg text-navy-600 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Information We Collect</h2>
            <p className="text-navy-600 leading-relaxed mb-4">
              When you contact me through the contact form, I collect the following information:
            </p>
            <ul className="list-disc list-inside text-navy-600 space-y-2">
              <li>Leone Chirodza</li>
              <li>leonechirodza@gmail.com</li>
              <li>Graphic Designer</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">How We Use Your Information</h2>
            <p className="text-navy-600 leading-relaxed mb-4">
              The information you provide is used solely to:
            </p>
            <ul className="list-disc list-inside text-navy-600 space-y-2">
              <li>Respond to your inquiries</li>
              <li>Provide information about my design services</li>
              <li>Communicate about potential projects</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Information Sharing</h2>
            <p className="text-navy-600 leading-relaxed">
              I do not sell, trade, or share your personal information with third parties. 
              Your information is kept confidential and secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Contact</h2>
            <p className="text-navy-600 leading-relaxed">
              If you have any questions about this privacy policy, please contact me at{' '}
              <a href="mailto:leonechirodza@gmail.com" className="text-electric-600 hover:text-electric-700">
                leonechirodza@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}



