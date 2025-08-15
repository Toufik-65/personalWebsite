import { serviceKeyFacts } from "../../data";

const ServiceDetailKeyFacts = () => {
  return (
    <div className="row g-4">
      {serviceKeyFacts.map((item) => (
        <div className="col-lg-6" key={item.id}>
          <div className="icon-box-items">
            <div className="icon-box">
              <i className={item.icon}></i>
            </div>
            <div className="icon-contnet">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceDetailKeyFacts;
