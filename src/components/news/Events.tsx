import React from 'react';

const Events = () => {
  const events = [
    { id: 1, title: '성탄절 행사 안내', date: '2025-12-25', views: 500 },
    { id: 2, title: '부활절 행사 안내', date: '2026-04-12', views: 400 },
    { id: 3, title: '성모의 밤 행사 안내', date: '2026-05-31', views: 300 },
  ];

  return (
    <div className="container mt-5">
      <h1>행사안내</h1>
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">번호</th>
            <th scope="col">제목</th>
            <th scope="col">날짜</th>
            <th scope="col">조회수</th>
          </tr>
        </thead>
        <tbody>
          {events.map(event => (
            <tr key={event.id}>
              <th scope="row">{event.id}</th>
              <td>{event.title}</td>
              <td>{event.date}</td>
              <td>{event.views}</td>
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

export default Events;
