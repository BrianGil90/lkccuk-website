import React from 'react';
import PageLayout from '../PageLayout';

const Manchester = () => {
  return (
    <PageLayout mainMenu="공소">
      <div>
        <h1>맨체스터 공소</h1>
        <div className="row">
          <div className="col-md-6">
            <img src="https://via.placeholder.com/500x400" className="img-fluid" alt="..."/>
          </div>
          <div className="col-md-6">
            <p><strong>주소:</strong> 맨체스터 주소</p>
            <p><strong>오시는길:</strong> 맨체스터 오시는길 설명</p>
            <p><strong>미사시간:</strong> 매월 둘째주 일요일 오후 2시</p>
            <p><strong>공소회장:</strong> 이 아무개</p>
            <p><strong>연락처:</strong> 012-3456-7898</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default Manchester;