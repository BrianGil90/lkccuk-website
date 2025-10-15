import React from 'react';

const Bulletin = () => {
  const bulletins = [
    { id: 1, title: '2025년 10월 12일 주보', date: '2025-10-12', url: '/bulletins/20251012.pdf' },
    { id: 2, title: '2025년 10월 5일 주보', date: '2025-10-05', url: '/bulletins/20251005.pdf' },
    { id: 3, title: '2025년 9월 28일 주보', date: '2025-09-28', url: '/bulletins/20250928.pdf' },
  ];

  return (
    <div className="container mt-5">
      <h1>성당주보</h1>
      <ul className="list-group">
        {bulletins.map(bulletin => (
          <li key={bulletin.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h5 className="mb-1">{bulletin.title}</h5>
              <small>{bulletin.date}</small>
            </div>
            <div>
              <a href={bulletin.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary me-2">보기</a>
              <a href={bulletin.url} download className="btn btn-secondary">다운로드</a>
            </div>
          </li>
        ))}
      </ul>
      <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-primary">주보 올리기</button>
      </div>
    </div>
  );
}

export default Bulletin;
