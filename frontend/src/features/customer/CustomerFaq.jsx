import { faqs } from './content';

function CustomerFaq() {
  return (
<section className="faq-section">
          <div className="section-heading center" data-reveal="up">
            <span className="eyebrow orange">FAQ</span>
            <h2>Frequently asked question</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="faq-item"
                data-reveal={index % 2 === 0 ? 'left' : 'right'}
                style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
              >
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
  );
}

export default CustomerFaq;
