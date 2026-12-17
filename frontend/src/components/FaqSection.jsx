import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { agencyFaqs } from '../data/faqData';
import '../styles/FaqSection.css';

function FaqSection() {
  const [openId, setOpenId] = useState(agencyFaqs[0]?.id || null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="section section-muted faq"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq__header text-center fadeIn">
          <span className="eyebrow">
            <HelpCircle size={14} aria-hidden="true" />
            <span>Common Questions</span>
          </span>
          <h2 id="faq-heading" className="section-heading">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="faq__subtitle">
            Clear answers about our Reels editing, digital advertising,
            websites, and consultation workflow.
          </p>
        </div>

        <div className="faq__list">
          {agencyFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`card faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleFaq(item.id)}
                >
                  <span className="faq-item__question">{item.question}</span>
                  <ChevronDown
                    size={19}
                    className={`faq-item__icon ${
                      isOpen ? 'faq-item__icon--rotated' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="faq-item__panel fadeIn"
                  >
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
