import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import heroimage1 from "../assets/img/carousel-1.jpg";
import heroimage2 from "../assets/img/carousel-2.jpg";

function Hero() {
  return (
    <div className="container-fluid p-0 pb-5">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="header-carousel position-relative mb-5"
      >
        <SwiperSlide>
          <div className="position-relative">
            <img className="img-fluid w-100" src={heroimage1} alt="Hero" />
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
              style={{ background: "rgba(6, 3, 21, .5)" }}
            >
              <div className="container">
                <div className="row justify-content-start">
                  <div className="col-10 col-lg-8">
                    <h5 className="text-white text-uppercase mb-3 animate__animated animate__slideInDown">
                      Transport & Logistics Solution
                    </h5>

                    <h1 className="display-3 text-white mb-4 animate__animated animate__slideInDown">
                      #1 Place For Your <span className="text-primary">Logistics</span> Solution
                    </h1>

                    <p
                      className="fs-5 fw-medium text-white mb-4 pb-2"
                      data-aos="fade-up"
                    >
                      Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no.
                      Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.
                    </p>

                    <a
                      href="#"
                      className="btn btn-primary py-md-3 px-md-5 me-3 animate__animated animate__slideInLeft"
                    >
                      Read More
                    </a>

                    <a
                      href="#"
                      className="btn btn-secondary py-md-3 px-md-5 animate__animated animate__slideInRight"
                    >
                      Free Quote
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="position-relative">
            <img className="img-fluid w-100" src={heroimage2} alt="Hero" />
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
              style={{ background: "rgba(6, 3, 21, .5)" }}
            >
              <div className="container">
                <div className="row justify-content-start">
                  <div className="col-10 col-lg-8">
                    <h5 className="text-white text-uppercase mb-3 animate__animated animate__slideInDown">
                      Transport & Logistics Solution
                    </h5>

                    <h1 className="display-3 text-white mb-4 animate__animated animate__slideInDown">
                      #1 Place For Your <span className="text-primary">Transport</span> Solution
                    </h1>

                    <p
                      className="fs-5 fw-medium text-white mb-4 pb-2"
                      data-aos="fade-up"
                    >
                      Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no.
                      Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.
                    </p>

                    <a
                      href="#"
                      className="btn btn-primary py-md-3 px-md-5 me-3 animate__animated animate__slideInLeft"
                    >
                      Read More
                    </a>

                    <a
                      href="#"
                      className="btn btn-secondary py-md-3 px-md-5 animate__animated animate__slideInRight"
                    >
                      Free Quote
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Hero;