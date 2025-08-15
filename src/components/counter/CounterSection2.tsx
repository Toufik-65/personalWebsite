import { counterData } from "../../data";
import CountUp from "../utils/CountUp";

const CounterSection2 = () => {
  return (
    <section className="counter-section-2 section-padding pt-0">
      <div className="container">
        <div className="counter-wrapper-2">
          {counterData.map((counter) => (
            <div className="counter-box-items-2" key={counter.id}>
              <div className="counter-icon">
                <i className={counter.iconClass}></i>
              </div>
              <div className="counter-content">
                <CountUp
                  duration={1500}
                  value={counter.variantTargetValue}
                  suffix={counter.variantSuffix}
                />
                <p>{counter.variantLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection2;
