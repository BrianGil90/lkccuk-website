import React from 'react';
import PageLayout from '../PageLayout';

const London = () => {
  return (
    <PageLayout mainMenu="공소">
      <div>
        <h1>런던시내 공소</h1>
        <div className="row">
          <div className="col-md-6">
            <img src="https://via.placeholder.com/500x400" className="img-fluid" alt="..."/>
          </div>
          <div className="col-md-6">
            <p><strong>주소:</strong> 런던시내 주소</p>
            <p><strong>오시는길:</strong> 런던시내 오시는길 설명</p>
            <p><strong>미사시간:</strong> 매월 첫째주 일요일 오후 2시</p>
            <p><strong>공소회장:</strong> 김 아무개</p>
            <p><strong>연락처:</strong> 012-3456-7897</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default London;