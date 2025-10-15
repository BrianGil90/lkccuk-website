import React from 'react';

const MassTimes = () => {
  return (
    <div className="container mt-5">
      <h3 className="mb-4">미사 시간 안내</h3>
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
      <footer className="text-center text-muted mt-5">
        <p>※ 어린이/청소년 미사는 매월 첫째–셋째 주일에만 있습니다.</p>
      </footer>
    </div>
  );
}

export default MassTimes;