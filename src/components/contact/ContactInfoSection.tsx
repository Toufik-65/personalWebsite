const ContactInfoSection = () => {
  return (
    <div className="contact-info-inner">
      <div className="container">
        <div className="contact-info-inner-wrapper">
          <div className="icon-items">
            <div className="icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="content">
              <h3>New York, USA</h3>
              <p>27 Division 10002 Main road</p>
            </div>
          </div>
          <div className="icon-items">
            <div className="icon">
              <i className="fas fa-phone-alt"></i>
            </div>
            <div className="content">
              <h3>Call Us</h3>
              <p>
                <a href="tel:+00479394888">+00 (47) 939 4888</a>
              </p>
            </div>
          </div>
          <div className="icon-items">
            <div className="icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="content">
              <h3>Call Us</h3>
              <p>
                <a href="mailto:info@example.com" className="link">
                  info@example.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoSection;
