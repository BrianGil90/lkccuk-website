import React from 'react';

const Announcements = () => {
  const posts = [
    { id: 1, title: '첫번째 공지사항 입니다.', author: '관리자', date: '2025-10-14', views: 123 },
    { id: 2, title: '두번째 공지사항 입니다.', author: '관리자', date: '2025-10-15', views: 456 },
    { id: 3, title: '세번째 공지사항 입니다.', author: '관리자', date: '2025-10-16', views: 789 },
  ];

  return (
    <div className="container mt-5">
      <h1>공지사항</h1>
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">번호</th>
            <th scope="col">제목</th>
            <th scope="col">작성자</th>
            <th scope="col">작성일</th>
            <th scope="col">조회수</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <th scope="row">{post.id}</th>
              <td>{post.title}</td>
              <td>{post.author}</td>
              <td>{post.date}</td>
              <td>{post.views}</td>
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

export default Announcements;
