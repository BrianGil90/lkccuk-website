import React from 'react';
import PageLayout from '../PageLayout';

const Forms = () => {
  const forms = [
    { id: 1, title: '세례신청서', url: '/forms/baptism_form.pdf' },
    { id: 2, title: '혼인신청서', url: '/forms/marriage_form.pdf' },
    { id: 3, title: '견진신청서', url: '/forms/confirmation_form.pdf' },
  ];

  return (
    <PageLayout mainMenu="자료실">
      <div>
        <h1>서식 자료실</h1>
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col">번호</th>
              <th scope="col">제목</th>
              <th scope="col">다운로드</th>
            </tr>
          </thead>
          <tbody>
            {forms.map(form => (
              <tr key={form.id}>
                <th scope="row">{form.id}</th>
                <td>{form.title}</td>
                <td>
                  <a href={form.url} download className="btn btn-primary">다운로드</a>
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

export default Forms;