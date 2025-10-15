import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';

// About
import History from './components/about/History';
import Priests from './components/about/Priests';
import MassTimes from './components/about/MassTimes';
import Location from './components/about/Location';

// News
import Announcements from './components/news/Announcements';
import Bulletin from './components/news/Bulletin';
import Sermon from './components/news/Sermon';
import Events from './components/news/Events';

// Community
import PastoralCouncil from './components/community/PastoralCouncil';
import LegionOfMary from './components/community/LegionOfMary';
import Curia from './components/community/Curia';
import Choir from './components/community/Choir';
import SundaySchool from './components/community/SundaySchool';
import YouthGroup from './components/community/YouthGroup';
import YouthBibleStudy from './components/community/YouthBibleStudy';

// Resources
import Forms from './components/resources/Forms';
import Catechism from './components/resources/Catechism';
import Liturgy from './components/resources/Liturgy';
import EventsArchive from './components/resources/EventsArchive';
import PhotoAlbum from './components/resources/PhotoAlbum';

// Missions
import London from './components/missions/London';
import Manchester from './components/missions/Manchester';
import Oxford from './components/missions/Oxford';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="mt-4">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<Navigate to="/about/history" />} />
          <Route path="/about/history" element={<History />} />
          <Route path="/about/priests" element={<Priests />} />
          <Route path="/about/mass-times" element={<MassTimes />} />
          <Route path="/about/location" element={<Location />} />

          {/* News */}
          <Route path="/news" element={<Navigate to="/news/announcements" />} />
          <Route path="/news/announcements" element={<Announcements />} />
          <Route path="/news/bulletin" element={<Bulletin />} />
          <Route path="/news/sermon" element={<Sermon />} />
          <Route path="/news/events" element={<Events />} />

          {/* Community */}
          <Route path="/community" element={<Navigate to="/community/pastoral-council" />} />
          <Route path="/community/pastoral-council" element={<PastoralCouncil />} />
          <Route path="/community/legion-of-mary" element={<LegionOfMary />} />
          <Route path="/community/curia" element={<Curia />} />
          <Route path="/community/choir" element={<Choir />} />
          <Route path="/community/sunday-school" element={<SundaySchool />} />
          <Route path="/community/youth-group" element={<YouthGroup />} />
          <Route path="/community/youth-bible-study" element={<YouthBibleStudy />} />

          {/* Resources */}
          <Route path="/resources" element={<Navigate to="/resources/forms" />} />
          <Route path="/resources/forms" element={<Forms />} />
          <Route path="/resources/catechism" element={<Catechism />} />
          <Route path="/resources/liturgy" element={<Liturgy />} />
          <Route path="/resources/events-archive" element={<EventsArchive />} />
          <Route path="/resources/photo-album" element={<PhotoAlbum />} />

          {/* Missions */}
          <Route path="/missions" element={<Navigate to="/missions/london" />} />
          <Route path="/missions/london" element={<London />} />
          <Route path="/missions/manchester" element={<Manchester />} />
          <Route path="/missions/oxford" element={<Oxford />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;