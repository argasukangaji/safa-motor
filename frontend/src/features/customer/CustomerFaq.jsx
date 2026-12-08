import { faqs } from './content';

function CustomerFaq() {
  return (
<section className="faq-section">
          <div className="section-heading center">
            <span className="eyebrow orange">FAQ</span>
            <h2>Frequently asked question</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq) => (
              <div key={faq.question} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
  );
}

export default CustomerFaq;
