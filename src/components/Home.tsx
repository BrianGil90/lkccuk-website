import React from 'react';

const Home = () => {
  return (
    <div>
      {/* Image Slider */}
      <div className="container">
        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel" data-bs-interval="6000">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/images/slide1.jpg" className="d-block w-100" alt="Slide 1" style={{height: '500px', objectFit: 'cover'}} />
            </div>
            <div className="carousel-item">
              <img src="/images/slide2.jpg" className="d-block w-100" alt="Slide 2" style={{height: '500px', objectFit: 'cover'}} />
            </div>
            <div className="carousel-item">
              <img src="/images/slide3.jpg" className="d-block w-100" alt="Slide 3" style={{height: '500px', objectFit: 'cover'}} />
            </div>
            <div className="carousel-item">
              <img src="/images/slide4.jpg" className="d-block w-100" alt="Slide 4" style={{height: '500px', objectFit: 'cover'}} />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <section className="container-fluid py-4 mt-5" style={{backgroundColor: '#f5f4f4'}}>
        <div className="container mass-times-content">
          <h3 className="mb-4">미사 시간 안내</h3>

        <div>
          <div>
            <div className="row">
              <div className="col-md-6 mb-4 mb-md-0">
                <h4 className="card-title h5 mb-3 d-inline-block border-bottom border-dark">주일 미사</h4>
                <div className="row align-items-center mb-2 ps-3">
                  <div className="col-4">
                    <h5 className="h6">어린이/청소년</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="10:00" className="badge bg-primary rounded-pill px-2 py-1">오전 10:00</time>
                  </div>
                </div>
                <div className="row align-items-center ps-3">
                  <div className="col-4">
                    <h5 className="h6">교중 미사</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="11:00" className="badge bg-primary rounded-pill px-2 py-1">오전 11:00</time>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <h4 className="card-title h5 mb-3 d-inline-block border-bottom border-dark">평일 미사</h4>
                <div className="row align-items-center mb-2 ps-3">
                  <div className="col-4">
                    <h5 className="h6">화요일</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="19:30" className="badge bg-secondary rounded-pill px-2 py-1">오후 7:30</time>
                  </div>
                </div>
                <div className="row align-items-center mb-2 ps-3">
                  <div className="col-4">
                    <h5 className="h6">수요일</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="10:00" className="badge bg-secondary rounded-pill px-2 py-1">오전 10:00</time>
                  </div>
                </div>
                <div className="row align-items-center mb-2 ps-3">
                  <div className="col-4">
                    <h5 className="h6">목요일</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="10:00" className="badge bg-secondary rounded-pill px-2 py-1">오전 10:00</time>
                  </div>
                </div>
                <div className="row align-items-center ps-3">
                  <div className="col-4">
                    <h5 className="h6">금요일</h5>
                  </div>
                  <div className="col-8">
                    <time dateTime="10:00" className="badge bg-secondary rounded-pill px-2 py-1">오전 10:00</time>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center text-muted mt-5">
          <p>※ 어린이/청소년 미사는 매월 첫째–셋째 주일에만 있습니다.</p>
        </footer>
        </div>
      </section>
        {/* Location */}
        <div className="container">
          <div className="row mt-4">
            <div className="col-md-12 mb-4">
              <div className="card rounded shadow-sm p-4">
                <h2>오시는길</h2>
                <p><strong>주소:</strong> 104-106 Benhill Wood Rd, Sutton SM1 3SR</p>
                {/* Google Maps Placeholder */}
                <img src="/images/map_placeholder.png" alt="Map of London Korean Catholic Church" className="img-fluid" style={{width:"100%", height:"450px", objectFit:"cover"}} />
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default Home;