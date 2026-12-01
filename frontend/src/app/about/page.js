import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  FaChevronRight, 
  FaAward, 
  FaUserGraduate, 
  FaLightbulb, 
  FaUsers, 
  FaBalanceScale, 
  FaChartLine, 
  FaGraduationCap, 
  FaChalkboardTeacher, 
  FaTrophy, 
  FaMedal, 
  FaStar, 
  FaLaptopCode 
} from "react-icons/fa";

export const metadata = {
  title: "About Us — Lakshya | IIT-JEE / NEET / Foundation",
  description:
    "Learn about Lakshya Institute — our story, mission, faculty, and 19+ years of shaping India's top IIT-JEE and NEET rankers.",
};

const values = [
  {
    Icon: FaAward,
    title: "Excellence",
    desc: "We hold ourselves and our students to the highest academic standards, continuously improving our curriculum and teaching methods.",
  },
  {
    Icon: FaUserGraduate,
    title: "Student-First",
    desc: "Every decision — from course design to support systems — is made with the student's best interest and success at heart.",
  },
  {
    Icon: FaLightbulb,
    title: "Innovation",
    desc: "From digital classrooms to AI-driven analytics, we embrace technology to make learning more effective and engaging.",
  },
  {
    Icon: FaUsers,
    title: "Community",
    desc: "We build a thriving community of learners, mentors, and alumni who support each other through every step of the journey.",
  },
  {
    Icon: FaBalanceScale,
    title: "Integrity",
    desc: "We are transparent about results, honest in our communication, and committed to ethical practices in everything we do.",
  },
  {
    Icon: FaChartLine,
    title: "Results",
    desc: "We are obsessed with outcomes. Everything we do is designed to maximise the chances of our students achieving their rank goals.",
  },
];

const awards = [
  {
    Icon: FaTrophy,
    title: "Best Coaching Institute",
    body: "Education Excellence Awards, 2023",
  },
  {
    Icon: FaMedal,
    title: "Top IIT-JEE Results",
    body: "Rajasthan State Education Board, 2022 & 2023",
  },
  {
    Icon: FaStar,
    title: "Best Faculty Network",
    body: "India EdTech Summit, 2022",
  },
  {
    Icon: FaLaptopCode,
    title: "Innovation in Online Learning",
    body: "EdTech Innovators Forum, 2021",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-gray-500 hover:text-[#C8102E] transition-colors font-medium">
                Home
              </Link>
              <FaChevronRight className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[#C8102E] font-semibold">About Us</span>
            </nav>
            <p className="hidden sm:block text-xs text-gray-400 font-medium tracking-wide uppercase">
              IIT-JEE · NEET · Foundation
            </p>
          </div>
        </section>

        <section id="our-story" className="py-20 bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                  Our Story
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-5 leading-tight">
                  Born from a Belief That{" "}
                  <span className="text-[#C8102E]">Every Student</span> Can Crack IIT &amp; NEET
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Lakshya was founded in 2005 by a group of IITians and doctors who believed that
                    quality coaching should not be a privilege of the few. Starting with a single
                    classroom in Kota and 40 determined students, we set out to build an institute
                    that combined expert teaching with genuine care for students.
                  </p>
                  <p>
                    Our name <strong className="text-[#1a1a2e]">Lakshya</strong> — meaning
                    &ldquo;goal&rdquo; in Sanskrit — is at the heart of everything we do. We help
                    students define their goal, build the roadmap, and stay laser-focused until they
                    achieve it.
                  </p>
                  <p>
                    Over 19 years, we have grown from 40 students in a single room to over 50,000
                    students across offline and online programs. But the mission has never changed:
                    transform every student who walks through our doors into a confident, capable
                    rank-holder.
                  </p>
                </div>

              </div>

              <div className="relative flex justify-center">
                <div className="relative w-full max-w-sm space-y-4">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 text-[#C8102E]">
                      <FaGraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1a2e] text-sm">Founded in Kota</p>
                      <p className="text-xs text-gray-500 mt-0.5">The coaching capital of India, home to Lakshya's flagship centre since 2005.</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 ml-8">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 text-[#C8102E]">
                      <FaChalkboardTeacher className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1a2e] text-sm">150+ Expert Faculty</p>
                      <p className="text-xs text-gray-500 mt-0.5">IITians, NITians, and AIIMS doctors dedicated to your success.</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 text-[#C8102E]">
                      <FaTrophy className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1a2e] text-sm">1,000+ IIT Selections</p>
                      <p className="text-xs text-gray-500 mt-0.5">A legacy of top rankers that speaks louder than any claim.</p>
                    </div>
                  </div>

                  <div className="absolute -top-5 -right-5 bg-white text-[#C8102E] px-4 py-2 rounded-full text-xs font-bold shadow-sm border border-red-100">
                    Since 2005 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                What We Stand For
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Our Core Values
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                These six principles are the foundation of every decision we make — from how we teach to how we support our students.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-6 shadow-sm card-hover border border-gray-100 hover:border-[#C8102E]/20 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-4 transition-colors duration-200 group-hover:bg-red-100 text-[#C8102E]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] text-base mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="awards" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                Recognition
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Awards &amp; Achievements
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                Our results have been recognised by educational bodies and industry forums across India.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {awards.map(({ Icon, title, body }) => (
                <div
                  key={title}
                  className="group text-center bg-[#f7f8fc] rounded-2xl p-6 border border-gray-100 shadow-sm card-hover hover:bg-white hover:border-[#C8102E]/20"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center transition-colors duration-200 group-hover:bg-red-100 text-[#C8102E]">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] text-sm mb-1">{title}</h3>
                  <p className="text-xs text-gray-500">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-[#C8102E] via-red-700 to-[#1a1a2e] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, #F5C518 0%, transparent 50%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 40%)",
            }}
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              Ready to Begin Your{" "}
              <span className="text-[#F5C518]">Lakshya</span> Journey?
            </h2>
            <p className="text-red-100 text-lg max-w-2xl mx-auto mb-8">
              Join 50,000+ students who trusted Lakshya to guide them to IIT, AIIMS, and beyond.
              Free counselling available for all new admissions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-4 bg-[#F5C518] text-[#1a1a2e] font-extrabold rounded-full text-base hover:bg-yellow-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5"
              >
                Enroll Now — Free Counselling
              </Link>
              <Link
                href="/#courses"
                className="px-8 py-4 bg-white/10 text-white font-bold rounded-full text-base border border-white/30 hover:bg-white/20 transition-all duration-200"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
