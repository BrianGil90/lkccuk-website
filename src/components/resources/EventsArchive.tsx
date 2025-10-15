import React from 'react';
import PageLayout from '../PageLayout';

const EventsArchive = () => {
  const archives = [
    { id: 1, title: '2024년 성탄절 행사 사진', url: '/archives/christmas_2024.zip' },
    { id: 2, title: '2025년 부활절 행사 영상', url: '/archives/easter_2025.zip' },
    { id: 3, title: '2025년 성모의 밤 행사 자료', url: '/archives/may_devotion_2025.zip' },
  ];

  return (
    <PageLayout mainMenu="자료실">
      <div>
        <h1>행사자료실</h1>
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col">번호</th>
              <th scope="col">제목</th>
              <th scope="col">다운로드</th>
            </tr>
          </thead>
          <tbody>
            {archives.map(archive => (
              <tr key={archive.id}>
                <th scope="row">{archive.id}</th>
                <td>{archive.title}</td>
                <td>
                  <a href={archive.url} download className="btn btn-primary">다운로드</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="d-flex justify-content-end">
          <button className="btn btn-primary">파일 올리기</button>
        </div>
      </div>
    </PageLayout>
  );
}

export default EventsArchive;