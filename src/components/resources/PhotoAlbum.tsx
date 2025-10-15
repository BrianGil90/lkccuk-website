import React from 'react';
import PageLayout from '../PageLayout';

const PhotoAlbum = () => {
  const photos = [
    { id: 1, title: '성탄절', imageUrl: 'https://via.placeholder.com/400x300' },
    { id: 2, title: '부활절', imageUrl: 'https://via.placeholder.com/400x300' },
    { id: 3, title: '성모의 밤', imageUrl: 'https://via.placeholder.com/400x300' },
    { id: 4, title: '여름 캠프', imageUrl: 'https://via.placeholder.com/400x300' },
    { id: 5, title: '본당의 날', imageUrl: 'https://via.placeholder.com/400x300' },
    { id: 6, title: '성지순례', imageUrl: 'https://via.placeholder.com/400x300' },
  ];

  return (
    <PageLayout mainMenu="자료실">
      <div>
        <h1>포토앨범</h1>
        <div className="row">
          {photos.map(photo => (
            <div key={photo.id} className="col-md-4 mb-4">
              <div className="card">
                <img src={photo.imageUrl} className="card-img-top" alt={photo.title} />
                <div className="card-body">
                  <p className="card-text">{photo.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-end">
          <button className="btn btn-primary">사진 올리기</button>
        </div>
      </div>
    </PageLayout>
  );
}

export default PhotoAlbum;