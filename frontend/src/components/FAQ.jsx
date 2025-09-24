'use client';

export default function FAQ() {
  return (
    <section className="our-faqs">
      <div className="container">
        <div className="row section-row align-items-center">
          <div className="col-lg-6">
            {/* Section Title Start */}
            <div className="section-title">
              <h3 className="wow fadeInUp">FAQs</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">Frequently Asked <span>Questions</span></h2>
            </div>
            {/* Section Title End */}
          </div>

          <div className="col-lg-6">
            {/* Section Button Start */}
            <div className="section-btn wow fadeInUp" data-wow-delay="0.2s">
              <a href="faqs.html" className="btn-default">view all faqs</a>
            </div>
            {/* Section Button End */}
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6">
            {/* Our FAQs Content Start */}
            <div className="our-faqs-content">
              {/* FAQ Accordion Start */}
              <div className="faq-accordion" id="accordion">
                {/* FAQ Item Start */}
                <div className="accordion-item wow fadeInUp">
                  <h2 className="accordion-header" id="heading1">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                      What is Plant Chat®?
                    </button>
                  </h2>
                  <div id="collapse1" className="accordion-collapse collapse show" aria-labelledby="heading1" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>Plant Chat® is a wellness platform that combines AI-driven insights with community research on plant-based therapies.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
        
                {/* FAQ Item Start */}
                <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                  <h2 className="accordion-header" id="heading2">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                      How do I participate in surveys?
                    </button>
                  </h2>
                  <div id="collapse2" className="accordion-collapse collapse" aria-labelledby="heading2" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>Simply sign up, complete your demographic profile, and start taking surveys from your dashboard.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
        
                {/* FAQ Item Start */}
                <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                  <h2 className="accordion-header" id="heading3">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                      Is my data private?
                    </button>
                  </h2>
                  <div id="collapse3" className="accordion-collapse collapse" aria-labelledby="heading3" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>Yes. We protect your information and use anonymized data only for research purposes.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
        
                {/* FAQ Item Start */}
                <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                  <h2 className="accordion-header" id="heading4">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                      Who can use Plant Chat®?
                    </button>
                  </h2>
                  <div id="collapse4" className="accordion-collapse collapse" aria-labelledby="heading4" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>Anyone interested in learning about plant-based wellness and contributing to community-driven research.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}

                {/* FAQ Item Start */}
                <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                  <h2 className="accordion-header" id="heading5">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                       Is there a paid version?
                    </button>
                  </h2>
                  <div id="collapse5" className="accordion-collapse collapse" aria-labelledby="heading5" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>We are working on Premium and Advanced versions with exclusive features—stay tuned.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
              </div>
              {/* FAQ Accordion End */}
            </div>
            {/* Our FAQs Content End */}
          </div>

          <div className="col-lg-6">
            {/* Faqs Image Start */}
            <div className="faqs-image">
              <figure className="image-anime">
                <img src="/img/faqs-img.webp" alt="image" className="img-fluid" />
              </figure>

              {/* Faqs Contact Box Start */}
              <div className="faqs-contact-box">
                <div className="icon-box">
                  <i className="fa-solid fa-phone-volume"></i>
                </div>
                <div className="faqs-contact-box-content">
                  <h3>Still have Question?</h3>
                  <p><a href="tel:+18056179539">+1 (805)617-9539</a></p>
                </div>
              </div>
              {/* Faqs Contact Box End */}
            </div>
            {/* Faqs Image End */}
          </div>
        </div>
      </div>
    </section>
  );
}
