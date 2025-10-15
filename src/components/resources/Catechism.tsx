import React from 'react';
import PageLayout from '../PageLayout';

const Catechism = () => {
  const materials = [
    { id: 1, title: '초등부 교리자료', url: '/materials/elementary_catechism.pdf' },
    { id: 2, title: '중고등부 교리자료', url: '/materials/youth_catechism.pdf' },
    { id: 3, title: '예비신자 교리자료', url: '/materials/rcia_catechism.pdf' },
  ];

  return (
    <PageLayout mainMenu="자료실">
      <div>
        <h1>교리자료실</h1>
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col">번호</th>
              <th scope="col">제목</th>
              <th scope="col">다운로드</th>
            </tr>
          </thead>
          <tbody>
            {materials.map(material => (
              <tr key={material.id}>
                <th scope="row">{material.id}</th>
                <td>{material.title}</td>
                <td>
                  <a href={material.url} download className="btn btn-primary">다운로드</a>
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

export default Catechism;