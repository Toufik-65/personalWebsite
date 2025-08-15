import { Link } from "react-router-dom";
import { homeTwoProjectData } from "../../data";
import Image from "../utils/Image";

const ProjectSection2 = () => {
  return (
    <section className="project-secton-2 section-padding fix">
      <div className="container">
        <div className="section-title text-center">
          <span>Our Case Study</span>
          <h2 className="char-animation">
            View Our Handpicked Digital <br /> Marketing Case Study
          </h2>
        </div>
        <div className="row">
          {homeTwoProjectData.map((project) => (
            <div className="col-xl-6 col-lg-6 col-md-6" key={project.id}>
              <div className={`project-box-items-2 ${project.styleClass}`}>
                <div className="project-img">
                  <Image
                    src={project.imgSrc}
                    alt="img"
                    width={project.width}
                    height={project.height}
                  />
                </div>
                <div className="project-content">
                  <p>{project.category}</p>
                  <h3>
                    <Link to={project.link}>{project.title}</Link>
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection2;
