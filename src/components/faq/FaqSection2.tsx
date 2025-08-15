import { faqData } from "../../data";
import { useState } from "react";
import Image from "../utils/Image";
interface Props {
  variant?: boolean;
  reverse?: boolean;
}
const FaqSection2 = ({ variant, reverse }: Props) => {
  const [openItemId, setOpenItemId] = useState<number | null>(1);

  const handleAccordionClick = (itemId: number) => {
    setOpenItemId((prevId) => (prevId === itemId ? null : itemId));
  };

  return (
    <section
      className={`faq-section-3 fix section-padding ${variant ? "" : "pt-0"}`}
    >
      <div className="container">
        <div className="faq-wrapper-3">
          <div className={`row g-4 ${reverse ? "flex-row-reverse" : ""}`}>
            <div className="col-lg-6">
              <div className="faq-content">
                <div className="section-title mb-5">
                  <span>Our FAQs</span>
                  <h2 className="char-animation">Frequently Asked Questions</h2>
                </div>
                <div className="faq-items style-2">
                  <div className="faq-accordion">
                    <div className="accordion">
                      {faqData.map((item) => (
                        <div
                          className={`accordion-item ar-accordion-item ${
                            item.id === faqData.length && "mb-0"
                          }`}
                          key={item.id}
                        >
                          <h5 className="accordion-header">
                            <button
                              className={`accordion-button ${
                                openItemId === item.id ? "" : "collapsed"
                              }`}
                              type="button"
                              onClick={() => handleAccordionClick(item.id)}
                              aria-expanded={
                                openItemId === item.id ? "true" : "false"
                              }
                            >
                              {item.question}
                            </button>
                          </h5>
                          <div
                            className={`ar-accordion-body ${
                              openItemId === item.id ? "show" : ""
                            }`}
                          >
                            <div className="accordion-body">{item.answer}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className={`faq-image img-custom-anim-right ${
                  reverse ? "style-2" : ""
                }`}
              >
                {variant ? (
                  <Image
                    src="assets/img/faq-2.png"
                    alt="FAQ illustration"
                    width={596}
                    height={604}
                  />
                ) : (
                  <Image
                    src="assets/img/faq.png"
                    alt="FAQ illustration"
                    width={596}
                    height={607}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection2;
