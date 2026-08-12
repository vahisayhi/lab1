import banner1 from "../Images/banner1.jpg";
import banner2 from "../Images/banner2.jpg";
import banner3 from "../Images/banner3.jpg";

function HeroBanner() {
    return (
        <div className="container mt-4">
            <div
                id="carouselExample"
                className="carousel slide"
                data-bs-ride="carousel"
            >
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img
                            src={banner1}
                            className="d-block w-100"
                            alt="Slide 1"
                            style={{
                                height: "450px",
                                objectFit: "cover"
                            }}
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src={banner2}
                            className="d-block w-100"
                            alt="Slide 2"
                            style={{
                                height: "450px",
                                objectFit: "cover"
                            }}
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src={banner3}
                            className="d-block w-100"
                            alt="Slide 3"
                            style={{
                                height: "450px",
                                objectFit: "cover"
                            }}
                        />
                    </div>
                </div>

                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselExample"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselExample"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>
        </div>
    );
}

export default HeroBanner;