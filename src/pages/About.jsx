import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Seo from '../components/Seo.jsx';

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="About DSC NCBAE — our history, community, and student leaders."
        path="/about"
      />

      <header className="site-header max-lg:px-3">
        <Navbar />
      </header>

      <section className="about-hero-image max-lg:px-4 max-lg:mt-4">
        <img
          src="/assets/images/about/about-image.webp"
          alt="DSC Group Photo"
          className="max-lg:rounded-2xl max-lg:h-[40vh] max-lg:min-h-[240px]"
          fetchPriority="high"
          decoding="async"
        />
      </section>

      <section className="history-text-section max-lg:px-4 max-lg:my-8">
        <h3>OUR HISTORY</h3>
        <h2 className="max-lg:!text-3xl">The Journey So Far</h2>
        <div className="history-text-body">
          <p>
            What started as an official Google Developer Student Club at NCBAE has evolved into something much greater—a dynamic, independent community of visionary builders, thinkers, and problem-solvers.
          </p>
          <p>
            From hosting our very first coding workshops to organizing campus-wide hackathons, our journey has always been fueled by one core belief: technology is best learned together. Today, DSC NCBAE is more than just a tech society; it is a launchpad for ambition, a space for boundless curiosity, and a network of students who refuse to stop creating.
          </p>
        </div>
      </section>

      <section className="tenure-section">
        <div className="section-header max-lg:px-4">
          <span className="section-subtitle">LEADERSHIP</span>
          <h2 className="max-lg:!text-3xl">Our Leaders</h2>
        </div>

        <div className="tenure-card tenure-card--profile max-lg:!flex-col max-lg:!h-auto max-lg:rounded-3xl">
          <div className="tenure-image max-lg:!max-w-none max-lg:!flex-none max-lg:w-[calc(100%-1.7rem)] max-lg:mx-auto max-lg:aspect-[4/3] max-lg:!m-3">
            <img src="/assets/images/leadership/maaz.webp" alt="Maaz" loading="lazy" decoding="async" />
          </div>
          <div className="tenure-info max-lg:px-4 max-lg:pb-6 max-lg:pt-2">
            <h2 className="max-lg:!text-2xl">Maaz</h2>
            <h4>Tenure 2022–2023</h4>
            <p>
              Maaz is the founder who first built DSC at NCBAE and laid the foundations this community still stands on. His vision turned an idea into a real space for students to learn, build, and grow together.<br />
              Every workshop, every project, and every future lead traces back to the groundwork he set. Thank you, Maaz — for starting it all.
            </p>
          </div>
        </div>

        <div className="tenure-card reverse max-lg:!flex-col max-lg:!h-auto max-lg:rounded-3xl">
          <div className="tenure-image max-lg:!max-w-none max-lg:!flex-none max-lg:w-[calc(100%-1.7rem)] max-lg:mx-auto max-lg:aspect-[4/3] max-lg:!m-3">
            <img src="/assets/images/leadership/hoorab.webp" alt="Hoorab" loading="lazy" decoding="async" />
          </div>
          <div className="tenure-info max-lg:px-4 max-lg:pb-6 max-lg:pt-2">
            <h2 className="max-lg:!text-2xl">Hoorab</h2>
            <h4>Tenure 2023–2024</h4>
            <p>
              Hoorab made history as the first girl to become a lead on campus — a milestone that inspired students far beyond DSC. Her leadership showed that empowerment is not just a message, but a path others can follow.<br />
              Through her tenure, she gave hope to many who needed to see someone like them at the front. Her courage helped open doors that will stay open for years to come.
            </p>
          </div>
        </div>

        <div className="tenure-card tenure-card--profile max-lg:!flex-col max-lg:!h-auto max-lg:rounded-3xl">
          <div className="tenure-image max-lg:!max-w-none max-lg:!flex-none max-lg:w-[calc(100%-1.7rem)] max-lg:mx-auto max-lg:aspect-[4/3] max-lg:!m-3">
            <img src="/assets/images/leadership/fras.webp" alt="Fras Irfan" loading="lazy" decoding="async" />
          </div>
          <div className="tenure-info max-lg:px-4 max-lg:pb-6 max-lg:pt-2">
            <h2 className="max-lg:!text-2xl">Fras Irfan</h2>
            <h4>Tenure 2024–2025</h4>
            <p>
              Fras brought strong leadership and a deep focus on teamwork that helped DSC grow like never before. Under his tenure, collaboration became the culture — and the team&apos;s growth accelerated across every front.<br />
              He proved that great leadership is not about standing alone, but about lifting the whole team with you. The momentum he built continues to shape how DSC works today.
            </p>
          </div>
        </div>

        <div className="tenure-card reverse max-lg:!flex-col max-lg:!h-auto max-lg:rounded-3xl">
          <div className="tenure-image max-lg:!max-w-none max-lg:!flex-none max-lg:w-[calc(100%-1.7rem)] max-lg:mx-auto max-lg:aspect-[4/3] max-lg:!m-3">
            <img src="/assets/images/leadership/Abd rah.webp" alt="Abdul-Raheem" loading="lazy" decoding="async" />
          </div>
          <div className="tenure-info max-lg:px-4 max-lg:pb-6 max-lg:pt-2">
            <h2 className="max-lg:!text-2xl">Abdul-Raheem</h2>
            <h4>Tenure 2025–2026</h4>
            <p>
              Abdul-Raheem is our community architect, constantly fostering engagement and bringing new talent into the fold. His energetic approach to relationship building has expanded our reach immensely.<br />
              He champions an inclusive environment where every voice is heard and valued. Under his guidance, members find not just a tech hub, but a family of forward-thinkers.
            </p>
          </div>
        </div>
      </section>

      <Footer variant="red" />
    </>
  );
}
