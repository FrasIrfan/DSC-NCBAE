import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import EventsSection from '../components/EventsSection.jsx';
import Footer from '../components/Footer.jsx';
import Seo from '../components/Seo.jsx';

const COLLABORATORS = [
  { file: 'arbisoft_logo.webp', name: 'Arbisoft' },
  { file: 'cogentlabs_logo.webp', name: 'Cogent Labs' },
  { file: 'conclave.webp', name: 'Conclave' },
  { file: 'game_district_logo.webp', name: 'Game District' },
  { file: 'gdg lahore.webp', name: 'GDG Lahore' },
  { file: 'techtehwaar.webp', name: 'Tech Tehwaar' },
  { file: 'Vanar.webp', name: 'Vanar' },
];

const WHAT_WE_DO = [
  {
    title: 'Workshops',
    caption: 'Hands-on coding sessions',
    image: '/assets/images/gallery/workshop.webp',
  },
  {
    title: 'Community',
    caption: 'Networking & campus events',
    image: '/assets/images/gallery/DSC_0136.webp',
  },
  {
    title: 'Events',
    caption: 'Build, compete & showcase',
    image: '/assets/images/gallery/DSC_0075.webp',
  },
  {
    title: 'Mentorship',
    caption: 'Seniors guiding juniors',
    image: '/assets/images/gallery/dinner-shapes.webp',
  },
];

export default function Home() {
  return (
    <>
      <Seo title="Home" path="/" />

      <header className="site-header max-lg:px-3">
        <Navbar />
        <HeroCarousel />
      </header>

      <EventsSection />

      <section className="about-section max-lg:flex-col max-lg:gap-8 max-lg:py-12 max-lg:px-6">
        <div className="about-content">
          <span className="about-label">ABOUT US</span>
          <h2 className="max-lg:!text-4xl">About DSC NCBAE</h2>
          <p>Developer Student Clubs (DSC) at NCBAE is a premier, student-led tech community driven by innovation and continuous learning. Our mission is to bridge the gap between academic theory and real-world application by hosting interactive coding workshops, competitive hackathons, and cutting-edge tech seminars. Whether you are a beginner writing your first line of code or an advanced developer building scalable applications, DSC NCBAE is your platform to learn, connect, and grow alongside industry leaders.</p>
          <Link to="/about" className="btn-view-more">View More ⚡</Link>
        </div>
        <div className="about-image max-lg:h-[280px] max-lg:w-full">
          <img
            src="/assets/images/about/about-image.webp"
            alt="About DSC NCBAE"
            className="main-about-img"
            loading="lazy"
            decoding="async"
          />
          <div className="circular-badge max-lg:-top-4 max-lg:-right-4 max-lg:w-14 max-lg:h-14">
            <img
              src="/assets/images/brand/dsc-logo.webp"
              alt="DSC Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="experts-section max-lg:px-6 max-lg:py-8" id="team">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">OUR TEAM</span>
          <h2 className="max-lg:!text-3xl">🔥 Our DSC Experts 🔥</h2>
          <p className="subtitle-small">Highly Skilled Professionals</p>
        </div>
        <div className="experts-grid max-lg:grid-cols-2 max-lg:gap-4">
          <div className="expert-card red-card">
            <img src="/assets/images/team/expert-1.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Abdul Raheem" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Abdul Raheem 🔥</div>
          </div>
          <div className="expert-card red-card">
            <img src="/assets/images/team/expert-2.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Raveem Saeed" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Raveem Saeed 🔥</div>
          </div>
          <div className="expert-card red-card">
            <img src="/assets/images/team/expert-3.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Momin Munir" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Momin Munir 🔥</div>
            <div className="expert-role-note">Lead Internal Affairs</div>
          </div>
          <div className="expert-card red-card">
            <img src="/assets/images/team/expert-4.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', borderRadius: '15px' }} alt="Zainab Batool" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Zainab Batool 🔥</div>
          </div>
          <div className="expert-card red-card">
            <img src="/assets/images/team/expert-5.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Subhan Abad" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Subhan Abad 🔥</div>
          </div>
          <div className="expert-card red-card">
            <img src="/assets/images/team/ahmad-yaseen.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Ahmad Yaseen" loading="lazy" decoding="async" />
            <div className="expert-badge blue-badge">Ahmad Yaseen 🔥</div>
          </div>
        </div>
      </section>

      <section className="faculty-section max-lg:px-6 max-lg:py-8">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">OUR FACULTY ADVISORS</span>
          <h2 className="max-lg:!text-3xl">💡 Our Faculty Advisors 💡</h2>
        </div>
        <div className="faculty-grid max-lg:grid-cols-2 max-lg:gap-4">
          <div className="faculty-card yellow-card">
            <img src="/assets/images/faculty/abdul-wahid.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} alt="Prof. Abdul Wahid" loading="lazy" decoding="async" />
            <div className="faculty-badge green-badge">Prof. Abdul Wahid 🛡️</div>
          </div>
          <div className="faculty-card yellow-card">
            <img src="/assets/images/faculty/fac-4.webp" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', borderRadius: '15px' }} alt="Ma'am Aina Batool" loading="lazy" decoding="async" />
            <div className="faculty-badge green-badge">Ma&apos;am Aina Batool 🛡️</div>
          </div>
          <div className="faculty-card white-card text-card">
            <h3>
              Learn<br />
              Connect<br />
              Grow
            </h3>
            <img
              className="text-card__logo"
              src="/assets/images/brand/dsc-logo.webp"
              alt="DSC NCBAE"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="collaborators-section max-lg:px-6 max-lg:py-8">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">Our Collaborators</span>
          <h2 className="max-lg:!text-3xl">Our Highly Esteemed<br />Collaborators</h2>
        </div>
        <div className="collaborators-marquee">
          <div className="collaborators-grid animate-scroll-left">
            {[...COLLABORATORS, ...COLLABORATORS].map((collab, index) => (
              <div
                key={`${collab.file}-${index}`}
                className="collab-card"
              >
                <img
                  src={`/assets/images/collaborators/${collab.file}`}
                  alt={collab.name}
                  loading="lazy"
                  decoding="async"
                />
                <span className="collab-card__name">{collab.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="what-we-do-section max-lg:px-4" id="mission">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">Our Mission</span>
          <h2 className="max-lg:!text-3xl">What We do</h2>
        </div>
        <div className="polaroid-stack max-lg:flex-col max-lg:items-center max-lg:gap-6">
          {WHAT_WE_DO.map((item, index) => (
            <div
              key={item.title}
              className={`polaroid p${index + 1} max-lg:!rotate-0 max-lg:!mt-0 max-lg:w-[85%] max-lg:max-w-[300px]`}
            >
              <div className="polaroid-image">
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              </div>
              <div className="polaroid-text">
                <p>{item.title}</p>
                <span className="polaroid-caption">{item.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
