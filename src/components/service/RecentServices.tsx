import { Link } from "react-router-dom";
import { services } from "../../data";

const RecentServices = () => {
  return (
    <div className="sidebar-widget">
      <div className="sideber-title">
        <h4>Our Services</h4>
      </div>
      <ul>
        {services.slice(0, 5).map((item) => (
          <li key={item.id}>
            <Link to={`/service/${item.slug}`}>
              <span>{item.title} </span>
              <span className="icon">
                <i className="far fa-long-arrow-right"></i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentServices;
