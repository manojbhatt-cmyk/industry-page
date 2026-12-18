const roles = [
  {
    id: "lead-data-scientist", title: "Lead Data Scientist", experience: "5–9 years", location: "Gurugram", type: "Full time", department: "Advanced Analytics",
    intro: "Lead the design of data science solutions that help our clients make sharper, more confident decisions.",
    overview: "You’ll guide teams from the first business question through to a solution that is useful, explainable and ready to scale. You’ll work closely with clients, analysts and engineers to turn complex data into practical outcomes.",
    responsibilities: ["Lead end-to-end machine learning and statistical modelling engagements.", "Translate business needs into analytical approaches and clear recommendations.", "Coach data scientists and review solutions for quality, reliability and impact.", "Collaborate with engineering teams to move models into production."],
    requirements: ["5+ years of experience in data science, analytics or a related field.", "Strong Python and SQL skills, with hands-on experience in machine learning.", "Experience communicating analytical findings to business stakeholders.", "A degree in a quantitative discipline or equivalent practical experience."]
  },
  {
    id: "senior-data-scientist", title: "Senior Data Scientist", experience: "3–6 years", location: "Gurugram / Mumbai", type: "Full time", department: "Advanced Analytics",
    intro: "Build practical machine learning solutions and turn rich datasets into outcomes clients can use.",
    overview: "As a Senior Data Scientist, you’ll work across the full analytics lifecycle: understanding the problem, shaping the data, building models and helping teams put insights into action.",
    responsibilities: ["Explore data and develop statistical or machine learning models.", "Partner with business teams to understand goals and measure results.", "Prepare clear documentation and communicate findings to varied audiences.", "Work with data engineering teams to deploy and monitor analytical solutions."],
    requirements: ["3+ years in data science, analytics or a similar role.", "Proficiency in Python and SQL and familiarity with common ML libraries.", "Experience with data preparation, model evaluation and visualization.", "Strong communication and problem-solving skills."]
  },
  {
    id: "ai-engineer", title: "Artificial Intelligence Engineer", experience: "3–5 years", location: "Mumbai", type: "Full time", department: "Agentic AI",
    intro: "Create dependable AI applications that connect modern models with the real needs of businesses.",
    overview: "You’ll help design and build AI-powered applications, working with product, data and engineering teams to make new capabilities useful, safe and maintainable.",
    responsibilities: ["Build and integrate AI features using language models and related tools.", "Develop APIs and services that connect models to business data and workflows.", "Evaluate output quality, improve reliability and document limitations.", "Collaborate with stakeholders to prototype and deliver AI solutions."],
    requirements: ["3+ years of software or AI engineering experience.", "Strong Python skills and experience building APIs or backend services.", "Familiarity with LLMs, retrieval augmented generation or orchestration frameworks.", "A thoughtful approach to testing, security and responsible AI."]
  },
  {
    id: "full-stack-developer", title: "Senior Full Stack Developer (MERN / Python-FastAPI)", experience: "1–5 years", location: "Delhi / NCR", type: "Full time", department: "Data Engineering",
    intro: "Build clean, useful web experiences and robust services for data-led products.",
    overview: "You’ll contribute across the stack, shipping product features from responsive interfaces through to well-structured APIs and services.",
    responsibilities: ["Develop web applications using React and modern JavaScript.", "Build and maintain services with Node.js or Python and FastAPI.", "Connect applications to databases and external services.", "Work with designers and engineers to deliver accessible, reliable software."],
    requirements: ["1+ years of professional experience building web applications.", "Working knowledge of React, JavaScript, REST APIs and responsive design.", "Experience with MongoDB and/or Python FastAPI is useful.", "Curiosity, clear communication and care for code quality."]
  },
  {
    id: "data-science-instructor", title: "Data Science Instructor", experience: "4–7 years", location: "Gurugram", type: "Full time", department: "Academy",
    intro: "Help learners build the practical skills to do meaningful work in data science and AI.",
    overview: "You’ll create and deliver engaging learning experiences, helping learners connect core concepts with hands-on projects and industry practice.",
    responsibilities: ["Teach data science, machine learning and Python through practical examples.", "Create learning material, assignments and project-based activities.", "Mentor learners and provide thoughtful feedback on their work.", "Keep course content current with industry tools and practices."],
    requirements: ["4+ years in data science, analytics or a related field.", "Strong Python, statistics and machine learning fundamentals.", "Clear presentation skills and interest in teaching or mentoring.", "Experience creating learning content is an advantage."]
  },
  {
    id: "azure-data-engineer", title: "Data Engineer (Azure)", experience: "3–5 years", location: "Gurugram", type: "Full time", department: "Data Engineering",
    intro: "Design dependable data pipelines and platforms that help teams put their data to work.",
    overview: "You’ll build and maintain modern data solutions on Azure, working with analytics and business teams to make trusted data available when and where it is needed.",
    responsibilities: ["Develop and maintain data pipelines using Azure services.", "Model and transform data for reporting, analytics and machine learning.", "Monitor data quality, pipeline performance and platform reliability.", "Document solutions and collaborate with analysts and client teams."],
    requirements: ["3+ years of data engineering experience.", "Hands-on experience with Azure Data Factory, Azure Data Lake or Synapse.", "Strong SQL and Python skills and understanding of data modelling.", "Experience with ETL/ELT workflows and version control."]
  }
];

const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const listMarkup = items => items.map(item => `<li>${esc(item)}</li>`).join("");

function renderOpenings() {
  const list = document.getElementById("job-list");
  if (!list) return;
  const search = document.getElementById("job-search");
  const count = document.getElementById("role-count");
  const empty = document.getElementById("no-results");
  const update = () => {
    const query = search.value.trim().toLowerCase();
    const filtered = roles.filter(role => `${role.title} ${role.location} ${role.department}`.toLowerCase().includes(query));
    count.textContent = `${filtered.length} ${filtered.length === 1 ? "role" : "roles"}`;
    empty.hidden = filtered.length !== 0;
    list.innerHTML = filtered.map((role, index) => `<article class="job-card" style="--card-order:${index}">
      <div class="job-card-main"><span class="job-department">${esc(role.department)}</span><h3>${esc(role.title)}</h3><div class="job-tags"><span>${esc(role.experience)} experience</span><span>${esc(role.location)}</span><span>${esc(role.type)}</span></div></div>
      <a class="job-apply" href="job.html?role=${encodeURIComponent(role.id)}">View role <span aria-hidden="true">↗</span></a>
    </article>`).join("");
  };
  search.addEventListener("input", update);
  update();
}

function renderRole() {
  const page = document.getElementById("job-page");
  if (!page) return;
  const id = new URLSearchParams(window.location.search).get("role");
  const role = roles.find(item => item.id === id);
  if (!role) {
    document.getElementById("job-title").textContent = "This role isn’t available.";
    document.getElementById("job-intro").textContent = "The opening may have closed or the link may be outdated. Explore all current roles to find another opportunity.";
    document.querySelector(".job-layout").hidden = true;
    document.querySelector(".job-hero").insertAdjacentHTML("beforeend", '<a class="primary-button" href="index.html#openings">Browse open roles <span aria-hidden="true">↗</span></a>');
    document.title = "Role unavailable | Careers at TransOrg";
    return;
  }
  document.title = `${role.title} | Careers at TransOrg`;
  document.getElementById("job-title").textContent = role.title;
  document.getElementById("job-intro").textContent = role.intro;
  document.getElementById("job-overview").textContent = role.overview;
  document.getElementById("job-meta").innerHTML = `<span>${esc(role.location)}</span><span>${esc(role.experience)} experience</span><span>${esc(role.type)}</span>`;
  document.getElementById("job-responsibilities").innerHTML = listMarkup(role.responsibilities);
  document.getElementById("job-requirements").innerHTML = listMarkup(role.requirements);
  document.getElementById("aside-role-name").textContent = role.title;
  document.getElementById("form-role").value = role.title;
  // Naukri opens the company role search; replace with a specific posting URL when available.
  const naukri = new URL("https://www.naukri.com/transorg-jobs");
  naukri.searchParams.set("k", role.title);
  document.getElementById("naukri-link").href = naukri.toString();
}

function setupApplication() {
  const form = document.getElementById("application-form");
  if (!form) return;
  const resume = document.getElementById("resume");
  const resumeName = document.getElementById("resume-name");
  const status = document.getElementById("form-status");
  resume.addEventListener("change", () => {
    const file = resume.files[0];
    if (!file) { resumeName.textContent = "Upload your resume"; return; }
    const allowed = /\.(pdf|doc|docx)$/i.test(file.name);
    const smallEnough = file.size <= 5 * 1024 * 1024;
    if (!allowed || !smallEnough) {
      resume.value = "";
      resumeName.textContent = "Upload your resume";
      status.textContent = "Choose a PDF, DOC or DOCX file that is 5 MB or smaller.";
      status.classList.add("is-error");
      return;
    }
    resumeName.textContent = file.name;
    status.textContent = "";
    status.classList.remove("is-error");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    status.classList.remove("is-error");
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const role = formData.get("role");
    const subject = encodeURIComponent(`Application: ${role}`);
    const body = encodeURIComponent(`Role: ${role}\nName: ${formData.get("firstName")} ${formData.get("lastName")}\nEmail: ${formData.get("email")}\nPhone: ${formData.get("phone")}\nExperience: ${formData.get("experience")}\nLinkedIn: ${formData.get("linkedin") || "Not provided"}\n\nPlease attach the resume file selected on the application page before sending.`);
    status.textContent = "Opening your email app. Please attach the resume you selected before sending your application.";
    window.location.href = `mailto:careers@transorg.com?subject=${subject}&body=${body}`;
  });
}

renderOpenings();
renderRole();
setupApplication();
