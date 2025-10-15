import React from 'react';

const Sermon = () => {
  const sermons = [
    { id: 1, title: '2025년 10월 12일 강론', priest: '김신부', date: '2025-10-12', views: 100 },
    { id: 2, title: '2025년 10월 5일 강론', priest: '이신부', date: '2025-10-05', views: 200 },
    { id: 3, title: '2025년 9월 28일 강론', priest: '박신부', date: '2025-09-28', views: 300 },
  ];

  return (
    <div className="container mt-5">
      <h1>강론말씀</h1>
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">번호</th>
            <th scope="col">제목</th>
            <th scope="col">신부님</th>
            <th scope="col">날짜</th>
            <th scope="col">조회수</th>
          </tr>
        </thead>
        <tbody>
          {sermons.map(sermon => (
            <tr key={sermon.id}>
              <th scope="row">{sermon.id}</th>
              <td>{sermon.title}</td>
              <td>{sermon.priest}</td>
              <td>{sermon.date}</td>
              <td>{sermon.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-end">
        <button className="btn btn-primary">글쓰기</button>
      </div>
    </div>
  );
}

export default Sermon;
