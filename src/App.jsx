import './App.css'
import { useEffect, useState } from 'react'
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt
} from 'react-icons/fa'

const defaultProfile = {
  profileImage: '',
  name: 'M Indra Kumar',
  headline: 'Junior Software Engineer',
  location: 'Visakhapatnam, AP, India',
  about:
    'Engineer with 2.5+ years of experience delivering reliable AWS and Azure platforms. Strong in infrastructure automation, CI/CD delivery, observability-driven operations, incident response, and building secure, scalable, and cost-efficient production systems.',
  email: 'mindrakumarindra@gmail.com',
  phone: '+91 98765 43210',
  linkedin: 'www.linkedin.com/in/indra-kumar-m-806a821b9',
  github: 'github.com/indrakumar',
  experience: '2.5+ Yrs',
  repositories: '15+',
  domain: 'Platform Reliability & Automation',
  topSkills: ['AWS', 'Azure', 'Terraform', 'Kubernetes', 'Docker', 'CI/CD', 'Incident Management', 'Observability', 'Infrastructure Automation'],
  skills: [
    'Cloud & On-Prem Platforms: AWS (EC2, EKS, CloudFront, RDS, S3, IAM, Route 53, CloudWatch), Azure (VMs, AKS, Key Vault, AD, Azure DevOps), and on-premises environments',
    'Infrastructure as Code: Terraform, CloudFormation, ARM Templates, Pulumi AI, CDK',
    'Configuration & Automation: Ansible, Python, Bash, PowerShell',
    'CI/CD & Version Control: Jenkins, GitHub Actions, AWS CodePipeline, Azure DevOps, SonarQube, Git',
    'Containers & Orchestration: Docker, ECS, Kubernetes (EKS/AKS), Helm',
    'Monitoring & Reliability: Prometheus, Grafana, CloudWatch, Azure Monitor, Datadog, Splunk, New Relic, alerting, incident triage, RCA',
    'Networking & Edge: DNS, VPC/Subnets, Load Balancers (ALB/NLB), CloudFront, Route 53',
    'Security & Governance: IAM, KMS, Azure Key Vault, RBAC, policy-based controls',
    'Operations Excellence: Production support, runbooks, change management, SLA/SLO tracking, reliability and cost optimization',
    'Operating Systems & Virtualization: Ubuntu, Amazon Linux, Windows Server, VMware vSphere, KVM, Hyper-V'
  ],
  softSkills: [
    'Collaboration & Cross-Functional Teamwork',
    'Adaptability & Effective Communication',
    'Attention to Detail & Problem-Solving',
    'Documentation'
  ],
  certifications: [
    {
      title: 'AWS Solution Architect - Associate',
      issuer: 'Udemy',
      year: '2024'
    },
    {
      title: 'Star Performer (Certificate of Excellence)',
      issuer: 'Amzur',
      year: '2024'
    }
  ],
  workExperience: [
    {
      company: 'Amzur',
      role: 'Jr. Software Engineer',
      duration: 'June 2023 - Present',
      location: 'Visakhapatnam, AP, India',
      highlights: [
        'Build and manage AWS, Azure, and on-premises infrastructure for production and non-production environments including networking, identity, storage, compute, database, CDN, and monitoring services.',
        'Implement Infrastructure as Code using Terraform, CloudFormation, and ARM templates with reusable modules, environment-specific variables, and automated validation checks.',
        'Develop configuration and automation workflows using Ansible, Python, Bash, and PowerShell to standardize deployment, maintenance, and operational tasks.',
        'Engineer CI/CD pipelines in Jenkins, GitHub Actions, AWS CodePipeline, and Azure DevOps with quality gates, security checks, and controlled release strategies.',
        'Containerize services with Docker and operate workloads on ECS/EKS/AKS with Helm-based releases, autoscaling, and rollout safety mechanisms.',
        'Establish observability using Prometheus, Grafana, CloudWatch, Azure Monitor, Datadog, and Splunk with actionable dashboards, alerts, and reliability-focused reporting.',
        'Configure networking and edge services including VPC design, subnets, DNS, Route 53, CloudFront, ALB/NLB, SSL/TLS lifecycle, and secure HTTPS routing.',
        'Apply security and governance controls using IAM, KMS, Key Vault, RBAC, policy enforcement, secrets management, and vulnerability scanning across infrastructure and containers.',
        'Lead operational excellence activities including incident handling, root-cause analysis, runbook improvements, SLA/SLO tracking, backup and disaster recovery preparedness.',
        'Optimize platform performance and cost through resource right-sizing, build/pipeline optimizations, capacity planning, and continuous reliability tuning.'
      ]
    }
  ],
  projects: [
    {
      title: 'CRM Application (.NET & Angular) - AWS',
      description:
        'Designed and automated a multi-tier AWS architecture with Terraform for networking, compute, storage, and database layers; integrated hybrid connectivity and on-premises workload dependencies; implemented CloudFront and Route 53 for secure edge delivery; built Jenkins CI/CD with SonarQube quality gates, deployment automation, and operational monitoring for stable releases.',
      tech: 'AWS (VPC, EC2, RDS, S3, IAM, CloudFront, Route 53, ALB) • On-Premises Integration • Terraform • Jenkins • SonarQube • Ansible • CloudWatch',
      stars: 'Latency -30%'
    },
    {
      title: 'Scalable Interview Platform - Azure',
      description:
        'Built a resilient 3-tier Azure platform using Terraform with secure networking, compute, and data tiers; supported hybrid patterns with on-premises system integration; automated CI/CD through Jenkins and Azure DevOps; integrated Key Vault, RBAC, policy controls, and Azure Monitor dashboards/alerts to improve reliability and governance.',
      tech: 'Azure (VNets, VMs, AKS, Key Vault, RBAC, Azure Monitor) • On-Premises Integration • Terraform • Jenkins • Azure DevOps • Policy Controls',
      stars: 'High Availability'
    },
    {
      title: 'EV Charging Network - AWS EKS Microservices',
      description:
        'Implemented AWS EKS-based microservices architecture with Terraform-provisioned infrastructure and Helm release management; integrated on-premises services in hybrid deployment workflows; established Docker build pipelines, automated deployments with Jenkins, observability with Prometheus/Grafana and CloudWatch, and scaling/reliability controls for production readiness.',
      tech: 'AWS EKS • On-Premises Integration • Terraform • Helm • Docker • Jenkins • Prometheus • Grafana • CloudWatch • CloudFront',
      stars: 'Scalable Microservices'
    }
  ],
  activities: [
    'Supporting DevOps and SRE operations for cloud-hosted services across AWS and Azure at Amzur (June 2023 - Present).',
    'Reduced latency through CDN implementations and improved reliability with Prometheus/Grafana observability.',
    'Improved cloud cost efficiency by 15-20% using right-sizing, auto-scaling, and non-prod schedule automation.'
  ],
  links: {
    connect: 'www.linkedin.com/in/indra-kumar-m-806a821b9',
    resume: '/M_Indra_Kumar_DevOps_Resume.pdf'
  }
}

function App() {
  const resumeFromEnv = import.meta.env.VITE_RESUME_URL || defaultProfile.links.resume
  const [profile, setProfile] = useState({
    ...defaultProfile,
    links: {
      ...defaultProfile.links,
      resume: resumeFromEnv
    }
  })
  const [imageFailed, setImageFailed] = useState(false)
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false)

  const toUrl = (value) => {
    if (!value) return ''
    if (value.startsWith('/')) return value
    if (value.startsWith('./')) return value
    return /^https?:\/\//i.test(value) ? value : `https://${value}`
  }

  const connectUrl = toUrl(profile.links?.connect || profile.linkedin)
  const resolvedResumeUrl = toUrl(profile.links?.resume)
  const profileImageUrl = toUrl(profile.profileImage)
  const linkedinUrl = toUrl(profile.linkedin)
  const githubUrl = toUrl(profile.github)
  const emailUrl = profile.email ? `mailto:${profile.email}` : ''
  const phoneUrl = profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, '')}` : ''
  const nameParts = (profile.name || '').trim().split(/\s+/)
  const brandPrimary = nameParts.slice(0, 1).join(' ') || 'Portfolio'
  const brandSecondary = nameParts.slice(1).join(' ') || 'Website'

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch('/portfolio-content.json', { cache: 'no-store' })
        if (!response.ok) return

        const data = await response.json()
        setProfile((current) => ({
          ...current,
          ...data,
          experience: data.experience || current.experience,
          topSkills: Array.isArray(data.topSkills) ? data.topSkills : current.topSkills,
          skills: Array.isArray(data.skills) ? data.skills : current.skills,
          softSkills: Array.isArray(data.softSkills) ? data.softSkills : current.softSkills,
          certifications: Array.isArray(data.certifications) ? data.certifications : current.certifications,
          workExperience: Array.isArray(data.workExperience) ? data.workExperience : current.workExperience,
          projects: Array.isArray(data.projects) ? data.projects : current.projects,
          activities: Array.isArray(data.activities) ? data.activities : current.activities,
          links: {
            ...current.links,
            ...(data.links || {})
          }
        }))
      } catch {
        return
      }
    }

    loadContent()
  }, [])

  useEffect(() => {
    setImageFailed(false)
    setIsImageViewerOpen(false)
  }, [profile.profileImage])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsImageViewerOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  const openImageViewer = () => {
    if (!profileImageUrl || imageFailed) return
    setIsImageViewerOpen(true)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Go to top">
          <span>{brandPrimary}</span>
          <span>{brandSecondary}</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about">
            About
          </a>
          <a href="#experience">
            Experience
          </a>
          <a href="#projects">
            Projects
          </a>
          <a href="#skills">
            Skills
          </a>
          <a href="#certifications">
            Certifications
          </a>
          <a href="#contact">
            Contact
          </a>
        </nav>
        <div className="header-actions">
          <div className="social-links" aria-label="Social links">
            {emailUrl ? (
              <a href={emailUrl} aria-label="Email">
                <FaEnvelope />
              </a>
            ) : null}
            {linkedinUrl ? (
              <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            ) : null}
            {githubUrl ? (
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
            ) : null}
          </div>
          <a
            className="header-cta"
            href={resolvedResumeUrl || '#'}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => {
              if (!resolvedResumeUrl) {
                event.preventDefault()
                window.alert('Set VITE_RESUME_URL in your .env file to enable resume link.')
              }
            }}
          >
            Resume
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-intro">
            <p className="hero-kicker">Build less noise. Deliver more impact.</p>
            <h1>{profile.name}</h1>
            <p className="hero-summary">{profile.about}</p>
            <p className="hero-location">{profile.location}</p>
          </div>
          <div className="stat-row">
            <article className="stat-box">
              <strong>{profile.experience}</strong>
              <span>Exp</span>
            </article>
            <article className="stat-box">
              <strong>{profile.domain}</strong>
              <span>Domain</span>
            </article>
          </div>
          <div className="hero-actions">
            <a className="btn primary" href={connectUrl} target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
            <a
              className="btn"
              href={resolvedResumeUrl || '#'}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => {
                if (!resolvedResumeUrl) {
                  event.preventDefault()
                  window.alert('Set VITE_RESUME_URL in your .env file to enable resume link.')
                }
              }}
            >
              View Resume
            </a>
          </div>
        </div>
        <aside className="hero-card">
          <div
            className={`hero-card-media ${profileImageUrl && !imageFailed ? 'hero-image-clickable' : ''}`}
            aria-label={profile.name}
            onClick={openImageViewer}
            role={profileImageUrl && !imageFailed ? 'button' : undefined}
            tabIndex={profileImageUrl && !imageFailed ? 0 : undefined}
            onKeyDown={(event) => {
              if ((event.key === 'Enter' || event.key === ' ') && profileImageUrl && !imageFailed) {
                event.preventDefault()
                openImageViewer()
              }
            }}
          >
            {profileImageUrl && !imageFailed ? (
              <img
                src={profileImageUrl}
                alt={`${profile.name} profile`}
                className="hero-card-image"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <span className="hero-card-image-fallback">IK</span>
            )}
          </div>
          <div className="hero-card-details">
            <h2>{profile.name}</h2>
            <div className="hero-links">
              <a href={emailUrl}>{profile.email}</a>
              {profile.phone ? <a href={phoneUrl}>{profile.phone}</a> : null}
            </div>
          </div>
        </aside>
      </section>

      <main>
        <section className="website-section" id="about">
          <div className="section-head">
            <h2>About</h2>
          </div>
          <p>{profile.about}</p>
          <div className="about-tags" aria-label="Top strengths">
            {[...profile.topSkills.slice(0, 5), `${profile.repositories} Repositories`].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="website-section" id="experience">
          <div className="section-head">
            <h2>Work Experience</h2>
            <p>Hands-on delivery across AWS, Azure, automation, observability, and reliability engineering.</p>
          </div>
          <div className="experience-list">
            {profile.workExperience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="experience-card">
                <div className="experience-head">
                  <h3>{item.role}</h3>
                  <span>{item.duration}</span>
                </div>
                <p className="experience-company">
                  {item.company} • {item.location}
                </p>
                <ul className="experience-points">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="website-section" id="projects">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <p>Recent cloud and platform engineering implementations.</p>
          </div>
          <div className="project-grid">
            {profile.projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="meta">
                  <span>{project.tech}</span>
                  <span>{project.stars}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="website-section" id="skills">
          <div className="section-head">
            <h2>Skills & Certifications</h2>
            <p>Core tooling, platforms, and supporting capabilities.</p>
          </div>
          <div className="skills-layout">
            <article className="panel">
              <h3>Top Skills</h3>
              <ul className="skills">
                {profile.topSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <h3 className="sub-heading">Soft Skills</h3>
              <ul className="soft-skills">
                {profile.softSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>

            <article className="panel">
              <h3>Technical Skills</h3>
              <ul className="skill-groups">
                {profile.skills.map((skillLine) => {
                  const [category, ...details] = skillLine.split(':')
                  const detailsText = details.join(':').trim()

                  return (
                    <li key={skillLine}>
                      <strong>{category}:</strong> {detailsText}
                    </li>
                  )
                })}
              </ul>
            </article>

            <article className="panel">
              <h3 id="certifications">
                Certifications
              </h3>
              <div className="cert-list">
                {profile.certifications.map((certificate) => (
                  <article key={`${certificate.title}-${certificate.year}`} className="cert-card">
                    <h4>{certificate.title}</h4>
                    <p>
                      {certificate.issuer} • {certificate.year}
                    </p>
                  </article>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="website-section" id="contact">
          <div className="section-head">
            <h2>Contact</h2>
            <p>Open to InfraOps, CloudOps, DevOps, and SRE opportunities.</p>
          </div>
          <div className="contact-grid">
            {profile.phone ? (
              <a href={phoneUrl} className="contact-card">
                <h3>
                  <FaPhoneAlt className="inline-icon" aria-hidden="true" />
                  Phone
                </h3>
                <p>{profile.phone}</p>
              </a>
            ) : null}
            <a href={emailUrl} className="contact-card">
              <h3>
                <FaEnvelope className="inline-icon" aria-hidden="true" />
                Email
              </h3>
              <p>{profile.email}</p>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="contact-card">
              <h3>
                <FaLinkedin className="inline-icon" aria-hidden="true" />
                LinkedIn
              </h3>
              <p>{profile.linkedin}</p>
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer" className="contact-card">
              <h3>
                <FaGithub className="inline-icon" aria-hidden="true" />
                GitHub
              </h3>
              <p>{profile.github}</p>
            </a>
          </div>
          <div className="activity-panel">
            <h3>Recent Highlights</h3>
            <ul className="activity-list">
              {profile.activities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React and deployed on AWS.</p>
      </footer>

      {isImageViewerOpen && profileImageUrl ? (
        <div className="image-viewer-backdrop" onClick={() => setIsImageViewerOpen(false)} role="presentation">
          <div className="image-viewer-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="image-viewer-close"
              onClick={() => setIsImageViewerOpen(false)}
              aria-label="Close image viewer"
            >
              ×
            </button>
            <img
              src={profileImageUrl}
              alt={`${profile.name} enlarged profile`}
              className="image-viewer-image"
              onError={() => {
                setImageFailed(true)
                setIsImageViewerOpen(false)
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default App
