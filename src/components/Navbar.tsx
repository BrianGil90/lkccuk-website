import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link to="/" className="navbar-brand fs-4 fw-bold d-flex align-items-center">
          <img src="/logo.png" alt="런던한인성당 로고" height="50" className="d-inline-block me-2" />
          런던한인성당
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item dropdown me-5">
              <Link to="/about" className="nav-link">
                성당소개
              </Link>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li><Link to="/about/history" className="dropdown-item">성당연혁</Link></li>
                <li><Link to="/about/priests" className="dropdown-item">역대주임신부</Link></li>
                <li><Link to="/about/mass-times" className="dropdown-item">미사시간</Link></li>
                <li><Link to="/about/location" className="dropdown-item">오시는길</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown me-5">
              <Link to="/news" className="nav-link">
                성당소식
              </Link>
              <ul className="dropdown-menu" aria-labelledby="newsDropdown">
                <li><Link to="/news/announcements" className="dropdown-item">공지사항</Link></li>
                <li><Link to="/news/bulletin" className="dropdown-item">성당주보</Link></li>
                <li><Link to="/news/sermon" className="dropdown-item">강론말씀</Link></li>
                <li><Link to="/news/events" className="dropdown-item">행사안내</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown me-5">
              <Link to="/community" className="nav-link">
                제단체
              </Link>
              <ul className="dropdown-menu" aria-labelledby="communityDropdown">
                <li><Link to="/community/pastoral-council" className="dropdown-item">사목회</Link></li>
                <li><Link to="/community/legion-of-mary" className="dropdown-item">레지오 마리애</Link></li>
                <li><Link to="/community/curia" className="dropdown-item">꾸리아</Link></li>
                <li><Link to="/community/choir" className="dropdown-item">성가대</Link></li>
                <li><Link to="/community/sunday-school" className="dropdown-item">주일학교</Link></li>
                <li><Link to="/community/youth-group" className="dropdown-item">청년회</Link></li>
                <li><Link to="/community/youth-bible-study" className="dropdown-item">청년성서모임</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown me-5">
              <Link to="/resources" className="nav-link">
                자료실
              </Link>
              <ul className="dropdown-menu" aria-labelledby="resourcesDropdown">
                <li><Link to="/resources/forms" className="dropdown-item">서식 자료실</Link></li>
                <li><Link to="/resources/catechism" className="dropdown-item">교리자료실</Link></li>
                <li><Link to="/resources/liturgy" className="dropdown-item">전례자료실</Link></li>
                <li><Link to="/resources/events-archive" className="dropdown-item">행사자료실</Link></li>
                <li><Link to="/resources/photo-album" className="dropdown-item">포토앨범</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <Link to="/missions" className="nav-link">
                공소
              </Link>
              <ul className="dropdown-menu" aria-labelledby="missionsDropdown">
                <li><Link to="/missions/london" className="dropdown-item">런던시내</Link></li>
                <li><Link to="/missions/manchester" className="dropdown-item">맨체스터</Link></li>
                <li><Link to="/missions/oxford" className="dropdown-item">옥스포드</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;