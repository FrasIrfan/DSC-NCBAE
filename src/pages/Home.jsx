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

const TEAM = [
  { name: 'Abdul Raheem', role: 'Lead DSC', file: 'expert-1.webp' },
  { name: 'Raveem Saeed', role: 'Co-Lead', file: 'expert-2.webp' },
  { name: 'Momin Munir', role: 'Lead Internal Affairs', file: 'expert-3.webp' },
  { name: 'Zainab Batool', role: 'Graphic Designing Lead', file: 'expert-4.webp', position: 'top' },
  { name: 'Subhan Abad', role: 'Development Lead', file: 'expert-5.webp' },
  { name: 'Ahmad Yaseen', role: 'Event Management Lead', file: 'ahmad-yaseen.webp' },
  { name: 'Jahandad Rao', role: 'Event Management Co-Lead', file: 'jahandad-rao.webp' },
  { name: 'Azlan Akbar', role: 'Operations Lead', file: 'azlan-akbar.webp' },
];

// Leave out `file` for anyone without a photo: the card shows a placeholder.
const FACULTY = [
  { name: 'Prof. Abdul Wahid', file: 'abdul-wahid.webp' },
  { name: "Ma'am Aina Batool", file: 'fac-4.webp', position: 'top' },
  { name: "Ma'am Arfa" },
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
        <div className="experts-grid lg:!grid-cols-4 lg:!gap-x-8 lg:!gap-y-20 max-lg:grid-cols-2 max-lg:!gap-x-4 max-lg:!gap-y-14 max-lg:mb-8">
          {TEAM.map((member) => (
            <div key={member.name} className="expert-card red-card">
              <img
                src={`/assets/images/team/${member.file}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: member.position, borderRadius: '15px' }}
                alt={member.name}
                loading="lazy"
                decoding="async"
              />
              <div className="expert-badge blue-badge whitespace-nowrap lg:max-xl:!left-3">{member.name} 🔥</div>
              <div className="expert-role-note whitespace-nowrap lg:max-xl:!left-3 max-lg:!block max-lg:!top-full max-lg:!bottom-auto max-lg:!inset-x-0 max-lg:!mt-4 max-lg:!text-[0.7rem] max-lg:text-center">{member.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="faculty-section max-lg:px-6 max-lg:py-8">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">OUR FACULTY ADVISORS</span>
          <h2 className="max-lg:!text-3xl">💡 Our Faculty Advisors 💡</h2>
        </div>
        <div className="faculty-grid lg:!grid-cols-4 lg:!gap-x-8 max-lg:grid-cols-2 max-lg:!gap-x-4 max-lg:!gap-y-7">
          {FACULTY.map((member) => (
            <div key={member.name} className="faculty-card yellow-card">
              {member.file ? (
                <img
                  className="block"
                  src={`/assets/images/faculty/${member.file}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: member.position, borderRadius: '15px' }}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="flex h-full w-full items-end justify-center overflow-hidden rounded-xl bg-[#FFF4D6] lg:rounded-[15px]">
                  <svg viewBox="0 0 100 100" className="h-[82%]" fill="#E9BE55" aria-hidden="true">
                    <circle cx="50" cy="32" r="20" />
                    <path d="M10 100c0-24 17-40 40-40s40 16 40 40z" />
                  </svg>
                </div>
              )}
              <div className="faculty-badge green-badge whitespace-nowrap lg:max-xl:!left-3">{member.name} 🛡️</div>
            </div>
          ))}
          <div className="faculty-card white-card text-card !col-auto !aspect-square !flex-col !items-center !justify-center !gap-[6%] !p-3 !text-center">
            <h3 className="!text-center !leading-tight max-lg:!text-base lg:!text-[1.7vw]">
              Learn<br />
              Connect<br />
              Grow
            </h3>
            <img
              className="text-card__logo !order-first !m-0 !h-auto !w-[48%] !rounded-none"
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
