import React from 'react';

const Choir = () => {
  return (
    <div className="container mt-5">
      <h1>성가대</h1>
      <p>성가대는 미사 전례를 더욱 풍요롭게 하고, 신자들이 기도에 더 깊이 참여할 수 있도록 돕는 역할을 합니다. 아름다운 성가로 하느님께 찬미를 드립니다.</p>
      
      <div className="row mt-4">
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
        <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300" className="img-fluid" alt="..."/>
        </div>
      </div>

      <div className="mt-4">
        <h5>단체장 및 가입문의</h5>
        <p><strong>성가대장:</strong> 최 아무개</p>
        <p><strong>연락처:</strong> 012-3456-7893</p>
      </div>
    </div>
  );
}

export default Choir;
