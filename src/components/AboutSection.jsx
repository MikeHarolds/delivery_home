import aboutImage from "../assets/img/about.jpg";

function About() {
  return (
    <div className="container-fluid overflow-hidden py-2 px-lg-0">
      <div className="container about py-5 px-lg-0">
        <div className="row g-5 mx-lg-0">
          <div
            className="col-lg-6 ps-lg-0"
            data-aos="fade-right"
            data-aos-delay="100"
            style={{ minHeight: "400px" }}
          >
            <div className="position-relative h-100">
              <img
                className="position-absolute img-fluid w-100 h-100"
                src={aboutImage}
                style={{ objectFit: "cover" }}
                alt="About logistics company"
              />
            </div>
          </div>

          <div
            className="col-lg-6 about-text"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <h6 className="text-secondary text-uppercase mb-3">About Us</h6>
            <h1 className="mb-5">Quick Transport and Logistics Solutions</h1>
            <p className="mb-5">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
              Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit,
              sed stet lorem sit clita duo justo magna dolore erat amet.
            </p>

            <div className="row g-4 mb-5">
              <div
                className="col-sm-6"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <i className="fa fa-globe fa-3x text-primary mb-3"></i>
                <h5>Global Coverage</h5>
                <p className="m-0">
                  Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam
                  lorem diam justo.
                </p>
              </div>

              <div
                className="col-sm-6"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <i className="fa fa-shipping-fast fa-3x text-primary mb-3"></i>
                <h5>On Time Delivery</h5>
                <p className="m-0">
                  Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam
                  lorem diam justo.
                </p>
              </div>
            </div>

            <a href="#" className="btn btn-primary py-3 px-5">
              Explore More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;