export const metadata = {
  title: 'Terms of Service - Leone | Graphic Designer',
  description: 'Terms of service for Leone\'s design services.',
}

export default function Terms() {
  return (
    <div className="pt-24 pb-16 section-padding bg-white">
      <div className="container-max max-w-4xl">
        <h1 className="text-4xl font-display font-bold gradient-text mb-8">
          Terms of Service
        </h1>
        
        <div className="prose prose-navy max-w-none">
          <p className="text-lg text-navy-600 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Services</h2>
            <p className="text-navy-600 leading-relaxed">
              I provide graphic design services including but not limited to brand identity, 
              web design, packaging design, and illustration. All services are provided on 
              a project basis with agreed-upon timelines and deliverables.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Project Process</h2>
            <p className="text-navy-600 leading-relaxed mb-4">
              My typical project process includes:
            </p>
            <ol className="list-decimal list-inside text-navy-600 space-y-2">
              <li>Initial consultation and project brief</li>
              <li>Proposal and contract agreement</li>
              <li>Design development and client feedback</li>
              <li>Revisions and final approval</li>
              <li>Final file delivery</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Payment Terms</h2>
            <p className="text-navy-600 leading-relaxed">
              Payment terms are specified in individual project contracts. 
              Typically, a 50% deposit is required to begin work, with the 
              remaining balance due upon project completion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Intellectual Property</h2>
            <p className="text-navy-600 leading-relaxed">
              Upon full payment, clients receive full rights to the final approved designs. 
              I retain the right to showcase completed work in my portfolio unless 
              otherwise agreed upon in writing.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">Contact</h2>
            <p className="text-navy-600 leading-relaxed">
              For questions about these terms or to discuss a project, please contact me at{' '}
              <a href="mailto:hello@leone.design" className="text-electric-600 hover:text-electric-700">
                hello@leone.design
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}



