// ...existing code...
import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
  const { error, isPending, data: blogs } = useFetch("http://localhost:8000/blogs");

  const stats = [
    { value: "12k+", label: "Students trained" },
    { value: "89%", label: "Placement success" },
    { value: "45+", label: "Expert trainers" },
    { value: "30+", label: "Courses offered" }
  ];




  const programs = [
    {
      title: "Computer Courses",
      description: "Learn practical digital skills in programming, networking, IT support, and office automation.",
      icon: ""
    
    },
    {
      title: "Web Development",
      description: "Master HTML, CSS, JavaScript, React, and modern full-stack web development techniques.",
      icon: "🌐"
    },
    {
      title: "English & Language School",
      description: "Improve your speaking, writing, and confidence with expert language coaching and IELTS prep.",
      icon: "🗣️"
    },
    {
      title: "Professional Training",
      description: "Career-ready programs for business, communication, productivity, and workplace excellence.",
      icon: "📘"
    }
  ];

  const reasons = [
    "Experienced instructors and mentors",
    "Hands-on project-based learning",
    "Flexible weekday and weekend classes",
    "Support for job placement and career guidance",
    "Modern classrooms and digital labs",
    "Friendly environment for beginners and adults"
  ];

  const testimonials = [
    {
      name: "Aisha Rahman",
      role: "Web Developer",
      quote:
        "The training was practical, supportive, and very career-focused. I gained confidence and landed my first role quickly."
    },
    {
      name: "Daniel Brown",
      role: "Business Student",
      quote:
        "The language classes helped me improve my communication skills and prepare for international opportunities."
    },
    {
      name: "Mina Hassan",
      role: "IT Support Specialist",
      quote:
        "The computer course was structured perfectly. I learned real-world skills that I use every day in my work."
    }
  ];

  return (
    <div className="home-page">
    
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow"><span style={{color:'red',}}>Top</span> Training<span style={{color:'green',}}>Institute</span></span>
          <h1 style={{color:'red',}}>Build skills. Learn smarter. Grow faster.</h1>
          <p style={{color:'green',}}>
            We help students, professionals, and beginners unlock their potential through
            career-focused computer training and engaging language education.
          </p>
         
          <div className="hero-actions">
            <a href="#programs" style={{color:'blue',width:'100px',backgroundColor:'yellow',}}>Explore Courses</a>
            <a href="#contact" className="secondary-btn"><span style={{color:'green',}}>Apply Now</span></a>
             <a href="#contact" className="primary-btn">Get in Touch</a>
          </div>

          <div className="hero-points">
            <span style={{color:'green',}}>✔ Name </span>
             <span style={{color:'brown',}}>✔ Flexible schedules</span>
          </div>
        </div>

        <div className="hero-card">
          <img src="../public/natb.avif"/>
          <div style={{backgroundColor:'red',}} className="mini-card ">
            <strong>1000+</strong>
            <span>Students Enrolled</span>
          </div>
          <div className="mini-card " style={{backgroundColor:'blue',}}  >
            <strong>4.9/5</strong>
            <span>Average Review</span>
          </div>
          <div style={{backgroundColor:'gray',}}  className="mini-card">
            <strong>Professional</strong>
            <span>Career Guidance</span>
          </div>
        </div>
      
      </section>


     <section className="stats-bar">
        {stats.map((item) => (
          <div key={item.label} className="stat-item" style={{backgroundColor:'lightgray',}}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>








      <section id="programs" className="programs-section">
        <div className="section-heading">
          <span className="eyebrow">Our Courses</span>
          <h2 style={{color:'red',}}>Popular programs designed for real success</h2>
        </div>

        <div className="program-grid">
          {programs.map((program) => (
            <div key={program.title} className="program-card" >
              <div className="program-icon">{program.icon}</div>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <a href="#contact">Learn more</a>
            </div>
          ))}
        </div>
      </section>





      <section className="why-us" >
        <diV className="section-heading left"  ></diV>
          <span className="eyebrow">Why choose us</span>
          <h2 style={{color:'red',}}>Learning that is practical, supportive, and inspiring</h2>
        <div className="benefits-layout"   >
          <div className="benefits-list" >
            {reasons.map((reason) => (
              <div key={reason} className="benefit-item "  style={{backgroundColor:'orange', color:"red"}}   >
                <span className="check">✓</span>
                <p>{reason}</p>
                <a href="#contact">learn</a>
                </div>
              
            ))}
          </div>

          <div className="feature-panel"  >
            <h3>What makes us different</h3>
            <ul>
              <li>Small class sizes for personal attention</li>
              <li>Updated curriculum with industry relevance</li>
              <li>Interactive activities and real-life practice</li>
              <li>Mentoring for academic and career growth</li>
            </ul>
          </div>
        </div>
      </section>



      <section className="experience-section" style={{ background:'gray',}}>
        <div className="experience-content">
          <div className="experience-text">
            <span className="eyebrow">Our promise</span>
            <h2 style={{color:'red',}}>From beginners to confident professionals</h2>
            <p style={{color:'green',}} >
              Whether you want to improve your computer literacy, learn coding, or speak English with
              confidence, our experienced teachers are here to guide you every step of the way.
            </p>
          </div>

          <div className="experience-boxes">
            <div className="small-box"style={{ background:'blue',color:'red',}} >
              <strong>Skill-based</strong>
              <span>Learning by doing</span>
            </div>
            <div className="small-box" style={{ background:'red',color:'blue',}} >
              <strong>Flexible</strong>
              <span>Weekend and evening classes</span>
            </div>
            <div className="small-box" style={{ background:'yellow',color:'red',}} >
              <strong>Supportive</strong>
              <span>Friendly mentorship</span>
            </div>
          </div>
        </div>
      </section>





      <section className="testimonials-section">
        <div className="section-heading">
          <span className="eyebrow">Testimonials</span>
          <h2 style={{ background:'blue',color:'yellow',}} >Students love learning with us</h2>
        </div>

        <div className="testimonial-grid" >
          {testimonials.map((item) => (
            <div key={item.name} className="testimonial-card"  style={{ background:'lightgreen',}} >
              <p className="quote">“{item.quote}”</p>
              <div className="person" >
                <strong>{item.name}</strong>
                <span>{item.role}</span>
                <a href="#contact">Register</a>
              </div>
            </div>
          ))}
        </div>
      </section>


      {error && <div className="info-banner error">{error}</div>}
      {isPending && <div className="info-banner">Loading latest news...</div>}
      {blogs && blogs.length > 0 && (
        

        <section className="news-section">
          <div className="section-heading">
            <span className="eyebrow">Latest news</span>
            <h2 style={{ color:'red',}} >Updates from our academy</h2>
          </div>
          <BlogList blogs={blogs.slice(0, 3)} />
      </section>
      )}


      <section id="contact" className="cta-section">
        <div className="cta-box">
          <div>
            <span className="eyebrow">Start your journey</span>
            <h2>Ready to learn something new?</h2>
          </div>
          <a href="mailto:admissions@school.com" className="primary-btn">Contact Admissions</a>
        </div>
      </section>






      <style>{`
        * {
          box-sizing: border-box;
        }

        .home-page {
          width: 100%;
          background: linear-gradient(180deg, #f5f9ff 0%, #ffffff 100%);
          color: #1f2937;
          font-family: Arial, sans-serif;
        }

        .hero-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 24px 40px;
          display: grid;
          grid-template-columns: 1.4fr 0.8fr;
          gap: 32px;
          align-items: center;
        
          
        }

        .eyebrow {
          display: inline-block;
          background: #e0f2fe;
          color: #0369a1;
          padding: 14px 16px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          width: 200px;
          height: 50px;
        }

        .hero-content h1 {
          margin: 18px 0 16px;
          font-size: clamp(2.3rem, 4vw, 4rem);
          line-height: 1.1;
          color: #0f172a;
        }

        .hero-content p {
          margin: 0;
          max-width: 620px;
          font-size: 1.08rem;
          color: #475569;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 28px;
        }

        .primary-btn,
        .secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 0 22px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .primary-btn {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: #fff;
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.2);
        }

        .secondary-btn {
          background: #fff;
          color: #0f172a;
          border: 1px solid #dbeafe;
        }

        .primary-btn:hover,
        .secondary-btn:hover {
          transform: translateY(-2px);
        }

        .hero-points {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 22px;
          color: #334155;
          font-size: 0.95rem;
          font-weight: 600;
        }

        .hero-card {
          background-color:green ;
          border-radius: 24px;
          padding: 26px;
          min-height: 420px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 18px;
          box-shadow: 0 25px 50px rgba(15, 23, 42, 0.15);

        }

        .mini-card {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 18px;
          padding: 22px 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: #e2e8f0;
          
        }

        .mini-card strong {
          font-size: 1.6rem;
          color: #fff;
        }

        .mini-card.highlight {
          background: linear-gradient(135deg, #38bdf8, #2563eb);
        }

        .stats-bar {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px 30px;
          display: grid;
          grid-template-columns: repeat(4, minmax(180px, 1fr));
          gap: 20px;
        }

        .stat-item {
          
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 24px 18px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
        }

        .stat-item strong {
          display: block;
          font-size: clamp(1.5rem, 2vw, 2.2rem);
          color: #0f172a;
        }

        .stat-item span {
          color: #475569;
          font-size: 0.95rem;
        }

        .programs-section,
        .why-us,
        .testimonials-section,
        .news-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 50px 24px 20px;
        }

        .section-heading {
          margin-bottom: 28px;
          text-align: center;
          
        }

        .section-heading.left {
          text-align: left;
        }

        .section-heading h2 {
          margin: 14px 0 0;
          font-size: clamp(1.8rem, 3vw, 2.8rem);
          color: #0f172a;
        }

        .program-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(220px, 1fr));
          gap: 22px;
          
        }

        .program-card {
          background: lightblue;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 24px 20px;
          box-shadow: 0 10px 22px rgba(15, 23, 42, 0.04);
          transition: 0.25s ease;
          
        }

        .program-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 35px rgba(37, 99, 235, 0.08);
        }

        .program-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: #dbeafe;
          font-size: 2rem;
          margin-bottom: 18px;
        }

        .program-card h3 {
          margin: 0 0 10px;
          color: #0f172a;
          font-size: 1.3rem;
        }

        .program-card p {
          margin: 0 0 18px;
          color: #475569;
          line-height: 1.7;
        }

        .program-card a {
          text-decoration: none;
          color: #2563eb;
          font-weight: 700;
        }

        .benefits-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 26px;
          align-items: start;
        }

        .benefits-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(220px, 1fr));
          gap: 18px;
        }

        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 18px 16px;
        }

        .check {
          width: 28px;
          height: 28px;
          min-width: 28px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #dcfce7;
          color: #166534;
          font-weight: 700;
        }

        .benefit-item p {
          margin: 0;
          color: #334155;
          line-height: 1.6;
        }

        .feature-panel {
          background: red;
          border-radius: 22px;
          padding: 28px 24px;
          color: #e2e8f0;
        }

        .feature-panel h3 {
          margin-top: 0;
          font-size: 1.6rem;
          color: #fff;
        }

        .feature-panel ul {
          margin: 18px 0 0;
          padding-left: 20px;
          line-height: 2;
          color: #cbd5e1;
        }

        .experience-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 24px 20px;
        }

        .experience-content {
          background: linear-gradient(135deg, #eff6ff, #f8fafc);
          border: 1px solid #dbeafe;
          border-radius: 24px;
          padding: 32px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 22px;
          align-items: center;
        }

        .experience-text h2 {
          margin: 14px 0 10px;
          font-size: clamp(1.9rem, 3vw, 2.8rem);
          color: #0f172a;
        }

        .experience-text p {
          margin: 0;
          color: #475569;
          line-height: 1.8;
        }

        .experience-boxes {
          display: grid;
          gap: 18px;
        }

        .small-box {
          background: #fff;
          border: 1px solid #dbeafe;
          border-radius: 16px;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .small-box strong {
          color: #0f172a;
          font-size: 1.2rem;
        }

        .small-box span {
          color: #475569;
        }

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(220px, 1fr));
          gap: 22px;
        }

        .testimonial-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 24px 20px;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
        }

        .quote {
          font-size: 1.02rem;
          line-height: 1.8;
          color: #334155;
          margin: 0 0 22px;
        }

        .person {
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: #0f172a;
        }

        .person span {
          color: #64748b;
        }

        .info-banner {
          max-width: 1200px;
          margin: 20px auto 0;
          padding: 14px 24px;
          border-radius: 12px;
          background: #eff6ff;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
          font-weight: 600;
        }

        .info-banner.error {
          background: #fef2f2;
          color: #b91c1c;
          border-color: #fecaca;
        }

        .cta-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 24px 80px;
        }

        .cta-box {
          background: gray;
          border-radius: 24px;
          padding: 30px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          color: yellow;
        }

        .cta-box h2 {
          margin: 10px 0 0;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
        
        }

        .cta-box .eyebrow {
          background: rgba(255, 255, 255, 0.12);
          color: #e0f2fe;
        }

        @media (max-width: 1024px) {
          .hero-section,
          .experience-content,
          .benefits-layout {
            grid-template-columns: 1fr;
          }

          .program-grid {
            grid-template-columns: repeat(2, minmax(200px, 1fr));
          }

          .testimonial-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 52px;
          }

          .stats-bar,
          .benefits-list,
          .program-grid {
            grid-template-columns: 1fr;
          }

          .cta-box {
            flex-direction: column;
            align-items: flex-start;
          }

          .hero-points {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;