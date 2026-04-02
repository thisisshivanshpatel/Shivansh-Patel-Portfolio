import React from "react";

export default function Portfolio() {
  const primaryColor = "#6FAF4F";

  const skills = [
    { category: "Programming Languages", items: "JavaScript, Java, C++" },
    {
      category: "Frontend",
      items: "React, Next.js, HTML5, CSS3, Tailwind CSS, Material UI",
    },
    { category: "Backend", items: "Node.js, Express.js, Nest.js" },
    { category: "Database", items: "MongoDB, Postgres" },
    { category: "Other Technologies", items: "Redis, MQTT, CodeSpace, AWS" },
    {
      category: "VCS & OS",
      items: "Git, GitHub, GitLab | Windows, Linux, Mac",
    },
  ];

  const projects = [
    {
      name: "Chatting Application",
      desc: "A chat application supporting chat rooms using Node.js, Express, and Socket.io.",
      link: "https://prorooms.herokuapp.com/",
    },
    {
      name: "E-Commerce Website",
      desc: "E-Commerce platform built with HTML, CSS, and JavaScript.",
      link: "https://thisisshivanshpatel.github.io/Ecommerce-website/",
    },
    {
      name: "System Info Checker",
      desc: "Checks hardware and software specifications using Node.js and Express.",
      link: "https://systeminfo-checker.herokuapp.com/",
    },
    {
      name: "Json Database",
      desc: "A database system utilizing JSON for storage.",
      link: "https://json-datatbase.herokuapp.com/",
    },
    {
      name: "Interview Platform",
      desc: "Coding assessment platform similar to HackerRank for competitive programming.",
      link: "#",
    },
  ];

  return (
    <div
      className="min-h-screen font-sans text-gray-800 bg-gray-50 selection:text-white"
      style={{ "--tw-selection-bg": primaryColor } as React.CSSProperties}
    >
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">
          <h1
            className="text-2xl font-extrabold tracking-tight"
            style={{ color: primaryColor }}
          >
            Shivansh Patel
          </h1>
          <div className="hidden gap-6 font-medium text-gray-600 md:flex">
            <a href="#about" className="transition-colors hover:text-gray-900">
              About
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-gray-900"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-gray-900"
            >
              Projects
            </a>
          </div>
          <a
            href="Resume/Shivansh patel.pdf"
            className="px-5 py-2 text-white transition-opacity rounded-md shadow hover:opacity-90"
            style={{ backgroundColor: primaryColor }}
          >
            Resume
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center max-w-6xl gap-10 px-6 py-20 mx-auto md:flex-row">
        <img
          src="https://media.licdn.com/dms/image/v2/D4D03AQES5Inb1u8eCw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1689574663989?e=1776902400&v=beta&t=eOhYpIAYDut2CBuFrVsQeUSwiU6dWd9WlqzgJepBp6U"
          alt="Shivansh Patel"
          className="object-cover w-56 h-56 border-4 rounded-full shadow-xl"
          style={{ borderColor: primaryColor }}
        />
        <div className="text-center md:text-left">
          <h2 className="mb-4 text-5xl font-bold text-gray-900">
            Hi, I'm <span style={{ color: primaryColor }}>Shivansh</span>
          </h2>
          <p className="max-w-2xl mb-6 text-xl leading-relaxed text-gray-600">
            I'm a Full Stack Developer with expertise in building scalable web
            applications. Learning to code gave me problem-solving skills and a
            technical way to communicate ideas.
          </p>
          <div className="flex justify-center gap-4 md:justify-start">
            <a
              href="#contact"
              className="px-6 py-3 font-semibold text-white transition-transform rounded-lg shadow-md hover:-translate-y-1"
              style={{ backgroundColor: primaryColor }}
            >
              Connect With Me
            </a>
            <a
              href="https://github.com/thisisshivanshpatel"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 font-semibold text-white transition-transform bg-gray-800 rounded-lg shadow-md hover:-translate-y-1"
            >
              View GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      <section id="about" className="py-16 bg-white border-gray-200 border-y">
        <div className="max-w-6xl px-6 mx-auto">
          <h3
            className="mb-8 text-3xl font-bold text-center"
            style={{ color: primaryColor }}
          >
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 transition-shadow border border-gray-100 shadow-sm rounded-xl hover:shadow-md bg-gray-50"
              >
                <h4 className="mb-2 text-lg font-bold text-gray-800">
                  {skill.category}
                </h4>
                <p className="text-gray-600">{skill.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-6xl px-6 py-20 mx-auto">
        <h3
          className="mb-10 text-3xl font-bold text-center"
          style={{ color: primaryColor }}
        >
          Work Experience
        </h3>
        <div className="space-y-12">
          {/* Experience Item 1 */}
          <div className="flex flex-col gap-6 p-8 bg-white border border-gray-100 shadow-sm md:flex-row rounded-2xl">
            <div className="md:w-1/4">
              <h4 className="text-xl font-bold text-gray-900">Green Story</h4>
              <p style={{ color: primaryColor }} className="font-medium">
                Jul 2022 - Present
              </p>
            </div>
            <div className="md:w-3/4">
              <p className="text-gray-600">Full Stack Developer</p>
            </div>
          </div>

          {/* Experience Item 2 */}
          <div className="flex flex-col gap-6 p-8 bg-white border border-gray-100 shadow-sm md:flex-row rounded-2xl">
            <div className="md:w-1/4">
              <h4 className="text-xl font-bold text-gray-900">Wendor</h4>
              <p style={{ color: primaryColor }} className="font-medium">
                Dec 2021 - Aug 2022
              </p>
            </div>
            <div className="space-y-4 md:w-3/4">
              <div>
                <h5 className="font-bold text-gray-800">
                  Dashboard & Kiosk APIs
                </h5>
                <ul className="mt-2 space-y-1 text-gray-600 list-disc list-inside">
                  <li>Migrated dashboard API from PHP to Nest.js.</li>
                  <li>
                    Built Authentication system and TypeORM configurations from
                    scratch.
                  </li>
                  <li>
                    Optimized DB calls using caching techniques for vending
                    machines.
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="mt-4 font-bold text-gray-800">
                  Payment & Admin Services
                </h5>
                <ul className="mt-2 space-y-1 text-gray-600 list-disc list-inside">
                  <li>
                    Integrated Stripe, Razorpay, and Paytm with automated
                    webhooks.
                  </li>
                  <li>Set up MQTT to send responses to Vending machines.</li>
                  <li>
                    Built entire dashboard frontend using Next.js and Material
                    UI.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Experience Item 3 */}
          <div className="flex flex-col gap-6 p-8 bg-white border border-gray-100 shadow-sm md:flex-row rounded-2xl">
            <div className="md:w-1/4">
              <h4 className="text-xl font-bold text-gray-900">Code B</h4>
              <p style={{ color: primaryColor }} className="font-medium">
                Jun 2021 - Nov 2021
              </p>
            </div>
            <div className="md:w-3/4">
              <ul className="space-y-2 text-gray-600 list-disc list-inside">
                <li>
                  <strong>Chingari:</strong> Built explore page and admin
                  dashboard. Integrated Razorpay (React, Node, MongoDB).
                </li>
                <li>
                  <strong>CreditVine:</strong> Maintained backend using Nest.js,
                  built features and wrote Jest test cases.
                </li>
                <li>
                  <strong>Timelogger:</strong> Maintained productivity app
                  across frontend and backend.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 bg-white border-gray-200 border-y"
      >
        <div className="max-w-6xl px-6 mx-auto">
          <h3
            className="mb-10 text-3xl font-bold text-center"
            style={{ color: primaryColor }}
          >
            Featured Projects
          </h3>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="block group"
              >
                <div className="h-full p-6 transition-all duration-300 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl">
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#79AE6F] transition-colors">
                    {project.name}
                  </h4>
                  <p className="mb-4 text-gray-600">{project.desc}</p>
                  <span
                    className="font-semibold"
                    style={{ color: primaryColor }}
                  >
                    View Project →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Hobbies Section */}
      <section className="grid max-w-6xl gap-12 px-6 py-20 mx-auto md:grid-cols-2">
        <div>
          <h3
            className="mb-6 text-2xl font-bold"
            style={{ color: primaryColor }}
          >
            Education
          </h3>
          <div className="space-y-6">
            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
              <h4 className="text-lg font-bold text-gray-900">
                Master of Computer Application (MCA)
              </h4>
              <p className="text-gray-500">
                Pillai College of Engineering, Mumbai | 2022 - Present
              </p>
            </div>
            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
              <h4 className="text-lg font-bold text-gray-900">
                Bachelor of Computer Application (BCA)
              </h4>
              <p className="text-gray-500">
                CV RAMAN UNIVERSITY, Mumbai | 2018 - 2021
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3
            className="mb-6 text-2xl font-bold"
            style={{ color: primaryColor }}
          >
            Hobbies
          </h3>
          <div className="flex flex-wrap gap-4">
            {["Coding", "Painting", "Listening to Music"].map((hobby, i) => (
              <span
                key={i}
                className="px-6 py-3 font-medium text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm"
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-12 text-center text-white bg-gray-900">
        <h3 className="mb-6 text-2xl font-bold">Let's Connect</h3>
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="https://github.com/thisisshivanshpatel"
            className="transition-opacity hover:opacity-80"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
              alt="GitHub"
              className="w-8 h-8 filter invert"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/shivansh-patel-4915b4171/"
            className="transition-opacity hover:opacity-80"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
              alt="LinkedIn"
              className="w-8 h-8 filter invert"
            />
          </a>
        </div>
        <p className="text-gray-500">
          © {new Date().getFullYear()} Shivansh Patel. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
