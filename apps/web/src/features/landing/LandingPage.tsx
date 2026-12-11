import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import API from '../../services/api';
import PresentationDownloadModal from '../../components/PresentationDownloadModal';
import './landing.css';
import {
  IoCheckmarkCircle,
  IoCloseOutline,
  IoMailOutline,
  IoMenuOutline,
  IoSendOutline
} from 'react-icons/io5';

const StackPilotLogoMark: React.FC = () => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" className="shrink-0">
    <rect width="32" height="32" rx="8" fill="#15803d" />
    <path d="M8 23 16 7l8 16-8-4z" fill="#fff" />
  </svg>
);

const features = [
  {
    tag: 'CRM',
    title: 'Client CRM and lead pipeline',
    description:
      'Track leads, customers and deals from enquiry to won. Move cards through stages and convert a won client into a project.'
  },
  {
    tag: 'Projects',
    title: 'Project and sprint management',
    description:
      'Plan sprints, set budgets and deadlines, assign team leads and see which projects are on track, at risk or delayed.'
  },
  {
    tag: 'Tasks',
    title: 'Kanban task board',
    description:
      'Seven stages from Backlog to Completed, with priorities, subtasks, checklists, time logs and filters.'
  },
  {
    tag: 'Billing',
    title: 'Automated invoicing',
    description:
      'Create itemised invoices, calculate 18% tax, track payment status and export client-ready PDFs.'
  },
  {
    tag: 'AI',
    title: 'AI assistant workspace',
    description:
      'Generate requirement documents (SRS, BRD), test cases, bug reports, cost estimates and client emails in seconds.'
  },
  {
    tag: 'Time',
    title: 'Timesheets and approvals',
    description:
      'Log billable hours, then approve invoices, scope changes and leave requests with a clear sign-off history.'
  },
  {
    tag: 'Reports',
    title: 'Reports and analytics',
    description:
      'See project performance, team workload, revenue and financial health on one dashboard.'
  },
  {
    tag: 'Documents',
    title: 'Document and contract management',
    description:
      'Keep specifications, contracts, NDAs and meeting notes in one searchable place, with renewal dates.'
  },
  {
    tag: 'Calendar',
    title: 'Operations calendar',
    description:
      'See sprint dates, delivery deadlines, client meetings and maintenance windows together.'
  }
];

const whyItems = [
  {
    title: 'All-in-one platform',
    description: 'Cut app switching and keep your team data in a single place.'
  },
  {
    title: 'AI-assisted work',
    description: 'Draft specs, test cases and emails faster, then review before sending.'
  },
  {
    title: 'Security controls',
    description:
      'Role-based access, JWT sign-in with hashed passwords, and an audit log of key actions.'
  },
  {
    title: 'Customised for you',
    description: 'Modules, roles, reports, domain and branding tailored to your company.'
  }
];

const useCases = [
  {
    title: 'CRM software for software agencies',
    description:
      'Capture enquiries, track proposals and negotiations, and turn won deals into projects without re-typing.'
  },
  {
    title: 'Project management for IT companies',
    description:
      'Run sprints, assign work, track delivery health and keep every stakeholder updated.'
  },
  {
    title: 'Requirements and SRS generator',
    description:
      'Turn unstructured client briefs into structured specifications and user stories with AI.'
  },
  {
    title: 'Client portal and approvals',
    description:
      'Give clients clear project visibility and a simple way to sign off requirements and changes.'
  },
  {
    title: 'Timesheet and invoicing software',
    description:
      'Connect tracked hours to invoices, apply tax automatically and share professional PDFs.'
  },
  {
    title: 'Business operations management',
    description:
      'Manage team workload, contracts, documents and reports from one dashboard.'
  }
];

const quoteSteps = [
  {
    title: 'Share your needs',
    description:
      'Tell us your team size, the modules you want and any special workflows.'
  },
  {
    title: 'See a demo',
    description:
      'Get a short walkthrough of StackPilot AI using your own business scenarios.'
  },
  {
    title: 'Receive your quote',
    description:
      'Get a clear, fixed estimate covering setup, customisation and support.'
  }
];

const quoteFactors = [
  'Team size',
  'Modules needed',
  'Custom workflows',
  'Branding and domain',
  'Integrations',
  'Hosting and support'
];

const faqs = [
  {
    q: 'What makes StackPilot AI different from standard project management tools?',
    a: 'StackPilot AI combines CRM, project boards, automated billing, document generation and reporting in one platform, so you do not need to buy and connect several separate tools.',
    defaultOpen: true
  },
  {
    q: 'How much does StackPilot AI cost?',
    a: 'Pricing depends on your team size, modules, customisation and branding needs. Request a quote and we will send a clear estimate after a short discovery call.'
  },
  {
    q: 'Can non-technical team members use StackPilot AI easily?',
    a: 'Yes. It uses plain business language, so managers, finance teams and clients can follow progress without technical knowledge.'
  },
  {
    q: 'Can StackPilot AI be customised for my business?',
    a: 'Yes. We can adapt workflows, roles, reports, modules, domain and branding to how your company works.'
  },
  {
    q: 'Is my business data secure?',
    a: 'StackPilot AI uses role-based access control, JWT authentication with hashed passwords, and an audit log that records important actions.'
  },
  {
    q: 'How can I request a live demo or the product deck?',
    a: 'Click Try the live demo to reach our contact form, request the product deck via email, or message us on WhatsApp for a guided walkthrough.'
  },
  {
    q: 'Who provides support?',
    a: 'StackPilot AI is built and supported by Creovix Stack, with direct help over WhatsApp and email.'
  }
];

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  requestType: string;
  message: string;
}

const initialContactState: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  companyName: '',
  requestType: 'Live Demo Request',
  message: ''
};

export const LandingPage: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPptModalOpen, setIsPptModalOpen] = useState(false);
  const [isRequirementModalOpen, setIsRequirementModalOpen] = useState(false);

  const contactNameInputRef = useRef<HTMLInputElement | null>(null);

  // On-page Contact Form state
  const [contactForm, setContactForm] = useState<ContactFormState>(initialContactState);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  // Requirements Popup Form state
  const [reqForm, setReqForm] = useState<ContactFormState>({
    ...initialContactState,
    requestType: 'Project Requirements & Quote'
  });
  const [reqLoading, setReqLoading] = useState(false);
  const [reqSuccess, setReqSuccess] = useState(false);
  const [reqError, setReqError] = useState('');

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToContactForm = (requestType = 'Live Demo Request') => {
    setIsMobileMenuOpen(false);
    setContactSuccess(false);
    setContactError('');
    setContactForm((prev) => ({ ...prev, requestType }));
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        contactNameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const openRequirementsModal = () => {
    setReqSuccess(false);
    setReqError('');
    setIsRequirementModalOpen(true);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');

    const trimmedName = contactForm.name.trim();
    const trimmedEmail = contactForm.email.trim();
    const trimmedMessage = contactForm.message.trim();

    if (!trimmedName || !trimmedEmail) {
      setContactError('Please enter your name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }

    if (!trimmedMessage) {
      setContactError('Please share your requirements or demo details.');
      return;
    }

    setContactLoading(true);
    try {
      await API.enquiries.create({
        name: trimmedName,
        email: trimmedEmail,
        phone: contactForm.phone.trim(),
        companyName: contactForm.companyName.trim(),
        requestType: contactForm.requestType,
        message: trimmedMessage
      });
      setContactSuccess(true);
      setContactForm(initialContactState);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setContactError('Unable to send right now. Please try again.');
    } finally {
      setContactLoading(false);
    }
  };

  const handleRequirementModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReqError('');

    const trimmedName = reqForm.name.trim();
    const trimmedEmail = reqForm.email.trim();
    const trimmedMessage = reqForm.message.trim();

    if (!trimmedName || !trimmedEmail) {
      setReqError('Please enter your name and email ID.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setReqError('Please enter a valid email ID.');
      return;
    }

    if (!trimmedMessage) {
      setReqError('Please describe your requirements.');
      return;
    }

    setReqLoading(true);
    try {
      await API.enquiries.create({
        name: trimmedName,
        email: trimmedEmail,
        phone: reqForm.phone.trim(),
        companyName: reqForm.companyName.trim(),
        requestType: 'Project Requirements & Quote',
        message: trimmedMessage
      });
      setReqSuccess(true);
    } catch (err) {
      console.error('Requirement modal submission error:', err);
      setReqError('Unable to send right now. Please try again.');
    } finally {
      setReqLoading(false);
    }
  };

  return (
    <div className="landing-theme min-h-screen relative overflow-x-hidden">
      <SEO
        title="StackPilot AI | CRM, Project Management & Invoicing Software for Software Teams in India"
        description="StackPilot AI is all-in-one business software: CRM, project management, task boards, AI requirement (SRS) generator, timesheets and invoicing in one workspace. Customised to your needs. Request a quote."
        keywords="CRM and project management software, project management software India, CRM software for small business, software agency management software, IT company management software, task management software, kanban board software, AI SRS generator, requirements management tool, automated invoicing software, timesheet software, client portal software, business operations software, all-in-one business management software, custom business management software, StackPilot AI"
        ogImage="/images/stackpilot-workspace.webp"
      />

      {/* Sticky Header */}
      <header className="landing-header">
        <div className="landing-wrap h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 font-head font-extrabold text-[1.2rem] text-[var(--ink)] no-underline"
          >
            <StackPilotLogoMark />
            <span>
              StackPilot<span className="text-[var(--teal-dark)]"> AI</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-5.5">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('features');
              }}
              className="text-[0.96rem] text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              Features
            </a>
            <a
              href="#why"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('why');
              }}
              className="text-[0.96rem] text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              Why StackPilot
            </a>
            <a
              href="#use-cases"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('use-cases');
              }}
              className="text-[0.96rem] text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              Use cases
            </a>
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('quote');
              }}
              className="text-[0.96rem] text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              Get a quote
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('faq');
              }}
              className="text-[0.96rem] text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              FAQ
            </a>
            <Link
              to="/login"
              className="text-[0.96rem] font-semibold text-[var(--ink-soft)] hover:text-[var(--ink)] no-underline transition-colors"
            >
              Log in
            </Link>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                goToContactForm('Project Requirements & Quote');
              }}
              className="landing-btn landing-btn-primary landing-btn-sm"
            >
              Request a quote
            </a>
          </nav>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                goToContactForm('Project Requirements & Quote');
              }}
              className="landing-btn landing-btn-primary landing-btn-sm"
            >
              Request a quote
            </a>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-lg border border-[var(--line)] bg-[var(--white)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <IoCloseOutline size={20} /> : <IoMenuOutline size={20} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-[var(--line)] bg-[var(--paper)] px-6 py-3 flex flex-col gap-1"
          >
            {[
              { label: 'Features', id: 'features' },
              { label: 'Why StackPilot', id: 'why' },
              { label: 'Use cases', id: 'use-cases' },
              { label: 'Get a quote', id: 'quote' },
              { label: 'Contact', id: 'contact' },
              { label: 'FAQ', id: 'faq' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="py-2 text-[0.96rem] font-semibold text-[var(--ink)] no-underline"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 text-[0.96rem] font-semibold text-[var(--teal-dark)] no-underline"
            >
              Log in
            </Link>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="landing-hero">
          <div className="landing-wrap">
            <span className="landing-badge">AI-powered business workspace</span>
            <h1 className="font-head font-extrabold text-[clamp(2.1rem,4.8vw,3.4rem)] text-[var(--ink)] max-w-[24ch] mx-auto">
              CRM, Project Management &amp; Invoicing in One AI-Powered Workspace
            </h1>
            <p className="text-[1.2rem] text-[var(--ink-soft)] max-w-[64ch] mx-auto mt-4.5 mb-6.5">
              StackPilot AI brings your clients, projects, tasks, documents and billing together,
              with AI that writes requirements, test cases and client emails. Stop switching between
              tools and see your whole business in one place.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                className="landing-btn landing-btn-primary"
                onClick={() => goToContactForm('Live Demo Request')}
              >
                Try the live demo
              </button>
              <button
                type="button"
                className="landing-btn landing-btn-ghost"
                onClick={() => setIsPptModalOpen(true)}
              >
                Request product deck (PPT)
              </button>
            </div>

            <figure className="landing-shot">
              <img
                src="/images/stackpilot-workspace.webp"
                alt="StackPilot AI workspace dashboard with CRM pipeline, projects and task overview"
                width={960}
                height={720}
              />
              <figcaption>
                The StackPilot AI workspace: dashboard, CRM, projects and tasks in one view.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Key Facts */}
        <div className="landing-facts">
          <div className="landing-wrap grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
            <div>
              <b>1</b>
              <span>unified business workspace</span>
            </div>
            <div>
              <b>7</b>
              <span>stages on the task board</span>
            </div>
            <div>
              <b>7</b>
              <span>role-based user workspaces</span>
            </div>
            <div>
              <b>15+</b>
              <span>connected business modules</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <section id="features" aria-labelledby="f-h" className="py-19">
          <div className="landing-wrap">
            <h2
              id="f-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)] mb-3"
            >
              Everything your business needs in one place
            </h2>
            <p className="text-[1.1rem] text-[var(--ink-soft)] max-w-[64ch] mb-8.5">
              Forget paying for separate CRM, task tracking, invoicing and documentation apps.
              StackPilot AI connects your core operations in one easy-to-understand workspace.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
              {features.map((feature) => (
                <article key={feature.title} className="landing-card">
                  <span className="landing-tag">{feature.tag}</span>
                  <h3 className="font-head font-bold text-[1.15rem] text-[var(--ink)] mb-1.5">
                    {feature.title}
                  </h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why StackPilot */}
        <section className="landing-alt py-19" id="why" aria-labelledby="w-h">
          <div className="landing-wrap">
            <h2
              id="w-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)] mb-3"
            >
              Built for growing teams and secure by design
            </h2>
            <p className="text-[1.1rem] text-[var(--ink-soft)] max-w-[64ch] mb-8.5">
              One platform that developers, managers, finance teams and clients can all understand.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5">
              {whyItems.map((item) => (
                <article key={item.title} className="landing-card">
                  <h3 className="font-head font-bold text-[1.15rem] text-[var(--ink)] mb-1.5">
                    {item.title}
                  </h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section id="use-cases" aria-labelledby="u-h" className="py-19">
          <div className="landing-wrap">
            <h2
              id="u-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)] mb-3"
            >
              Business software for the way you work
            </h2>
            <p className="text-[1.1rem] text-[var(--ink-soft)] max-w-[64ch] mb-8.5">
              StackPilot AI suits any team that manages clients, delivery and billing together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4.5">
              {useCases.map((useCase) => (
                <article key={useCase.title} className="landing-use-item">
                  <h3 className="font-head font-bold text-[1.15rem] text-[var(--ink)] mb-1.5">
                    {useCase.title}
                  </h3>
                  <p>{useCase.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Get a Quote */}
        <section className="landing-alt py-19" id="quote" aria-labelledby="q-h">
          <div className="landing-wrap">
            <h2
              id="q-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)] mb-3"
            >
              Get a quote based on your requirements
            </h2>
            <p className="text-[1.1rem] text-[var(--ink-soft)] max-w-[64ch] mb-8.5">
              Every business is different, so we price StackPilot AI around your needs. Tell us what
              you want and we will send a clear estimate.
            </p>
            <ol className="landing-steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
              {quoteSteps.map((step) => (
                <li key={step.title}>
                  <h3 className="font-head font-bold text-[1.15rem] text-[var(--ink)] mb-1.5">
                    {step.title}
                  </h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <ul className="landing-shape" aria-label="What shapes your quote">
              {quoteFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3.5 justify-start">
              <a
                className="landing-btn landing-btn-primary"
                href="https://wa.me/918075995734?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20StackPilot%20AI.%20My%20requirements%3A%20"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request a quote on WhatsApp
              </a>
              <button
                type="button"
                className="landing-btn landing-btn-ghost"
                onClick={openRequirementsModal}
              >
                Email your requirements
              </button>
            </div>
          </div>
        </section>

        {/* Contact & Live Demo Request Form */}
        <section id="contact" aria-labelledby="c-h" className="py-19 bg-[var(--white)] border-t border-[var(--line)]">
          <div className="landing-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="landing-tag">Contact Creovix Stack</span>
              <h2
                id="c-h"
                className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)]"
              >
                Book a live demo or share your requirements
              </h2>
              <p className="text-[1.02rem] text-[var(--ink-soft)]">
                Fill in your details and requirements below. Your submission is sent directly to{' '}
                <strong className="text-[var(--ink)]">creovixstack@gmail.com</strong> so our team
                can schedule your walkthrough or prepare a fixed quote.
              </p>
              <div className="p-4 rounded-xl bg-[var(--mist)] border border-[var(--line)] space-y-2 text-sm text-[var(--ink-soft)]">
                <p>
                  <strong className="text-[var(--ink)]">Direct email:</strong>{' '}
                  <a
                    href="mailto:creovixstack@gmail.com"
                    className="text-[var(--teal-dark)] font-semibold no-underline hover:underline"
                  >
                    creovixstack@gmail.com
                  </a>
                </p>
                <p>
                  <strong className="text-[var(--ink)]">WhatsApp:</strong>{' '}
                  <a
                    href="https://wa.me/918075995734"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--teal-dark)] font-semibold no-underline hover:underline"
                  >
                    +91 8075995734
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[var(--paper)] border border-[var(--line)] rounded-xl p-6 sm:p-8">
              {contactSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[var(--lilac)] text-[var(--teal-dark)] flex items-center justify-center">
                    <IoCheckmarkCircle size={36} />
                  </div>
                  <h3 className="font-head text-2xl font-bold text-[var(--ink)]">
                    Request Sent to Creovix Stack!
                  </h3>
                  <p className="text-sm text-[var(--ink-soft)] max-w-md mx-auto">
                    Thank you! Your requirements have been shared with{' '}
                    <strong className="text-[var(--ink)]">creovixstack@gmail.com</strong>. We will
                    reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSuccess(false)}
                    className="landing-btn landing-btn-ghost landing-btn-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactError && (
                    <div className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                      {contactError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[var(--ink)] mb-1">
                        Name <span className="text-[var(--teal-dark)]">*</span>
                      </label>
                      <input
                        ref={contactNameInputRef}
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={contactForm.name}
                        onChange={(e) => {
                          setContactForm({ ...contactForm, name: e.target.value });
                          setContactError('');
                        }}
                        className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[var(--ink)] mb-1">
                        Email ID <span className="text-[var(--teal-dark)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={contactForm.email}
                        onChange={(e) => {
                          setContactForm({ ...contactForm, email: e.target.value });
                          setContactError('');
                        }}
                        className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-[var(--ink)] mb-1">
                        Phone / WhatsApp <span className="font-normal text-[var(--ink-soft)]">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-bold text-[var(--ink)] mb-1">
                        Company Name <span className="font-normal text-[var(--ink-soft)]">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Your company"
                        value={contactForm.companyName}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, companyName: e.target.value })
                        }
                        className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-xs font-bold text-[var(--ink)] mb-1">
                      Enquiry Type
                    </label>
                    <select
                      id="contact-type"
                      value={contactForm.requestType}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, requestType: e.target.value })
                      }
                      className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                    >
                      <option value="Live Demo Request">Live Demo Request</option>
                      <option value="Project Requirements & Quote">
                        Project Requirements &amp; Quote
                      </option>
                      <option value="Customisation & Branding Enquiry">
                        Customisation &amp; Branding Enquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[var(--ink)] mb-1">
                      Requirements / Message <span className="text-[var(--teal-dark)]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us your team size, modules you need (CRM, Projects, Tasks, Billing, AI), or preferred demo time..."
                      value={contactForm.message}
                      onChange={(e) => {
                        setContactForm({ ...contactForm, message: e.target.value });
                        setContactError('');
                      }}
                      className="w-full border border-[var(--line)] rounded-lg px-3.5 py-2.5 text-sm outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactLoading}
                    className="landing-btn landing-btn-primary w-full"
                  >
                    <IoSendOutline size={16} />
                    {contactLoading ? 'Sending to Creovix Stack...' : 'Submit Requirements'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-h" className="landing-faq py-19 border-t border-[var(--line)]">
          <div className="landing-wrap">
            <h2
              id="faq-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-[var(--ink)] mb-3"
            >
              Frequently asked questions
            </h2>
            {faqs.map((faq) => (
              <details key={faq.q} open={faq.defaultOpen}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="landing-cta py-19" aria-labelledby="cta-h">
          <div className="landing-wrap">
            <h2
              id="cta-h"
              className="font-head font-bold text-[clamp(1.7rem,3.3vw,2.4rem)] text-white mb-3"
            >
              Ready to see StackPilot AI for your business?
            </h2>
            <p>
              Request a guided demo, then tell us your requirements for a quote tailored to your
              team.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                className="landing-btn landing-btn-primary"
                onClick={() => goToContactForm('Live Demo Request')}
              >
                Try the live demo
              </button>
              <a
                className="landing-btn landing-btn-ghost"
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('quote');
                }}
              >
                Request a quote
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="pt-11 pb-7 border-t border-[var(--line)] text-[0.95rem] text-[var(--ink-soft)]">
        <div className="landing-wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-8">
            <div>
              <a
                className="inline-flex items-center gap-2.5 font-head font-extrabold text-[1.2rem] text-[var(--ink)] no-underline"
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <StackPilotLogoMark />
                <span>
                  StackPilot<span className="text-[var(--teal-dark)]"> AI</span>
                </span>
              </a>
              <p className="mt-3 text-[0.93rem] max-w-[44ch]">
                The unified business operations platform for CRM, projects, automated billing and
                team collaboration.
              </p>
            </div>

            <div>
              <h3 className="font-head font-bold text-[0.95rem] text-[var(--ink)] mb-2.5">
                Product
              </h3>
              <ul className="grid gap-1.5 list-none p-0 m-0">
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('features');
                    }}
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#use-cases"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('use-cases');
                    }}
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    Use cases
                  </a>
                </li>
                <li>
                  <a
                    href="#quote"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('quote');
                    }}
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    Get a quote
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('faq');
                    }}
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-head font-bold text-[0.95rem] text-[var(--ink)] mb-2.5">
                Contact
              </h3>
              <ul className="grid gap-1.5 list-none p-0 m-0">
                <li>
                  <a
                    href="https://wa.me/918075995734"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    WhatsApp: +91 8075995734
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:creovixstack@gmail.com"
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    creovixstack@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/creovixstack"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline"
                  >
                    linkedin.com/in/creovixstack
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap mt-7.5 pt-4.5 border-t border-[var(--line)]">
            <div className="flex items-center gap-4 flex-wrap">
              <span>© 2026 StackPilot AI. All rights reserved.</span>
              <Link
                to="/privacy-policy"
                className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline text-xs"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline text-xs"
              >
                Terms of Service
              </Link>
              <Link
                to="/security"
                className="text-[var(--ink-soft)] hover:text-[var(--teal-dark)] no-underline text-xs"
              >
                Security Center
              </Link>
            </div>
            <a
              href="https://creovix-website.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[var(--ink)] hover:text-[var(--teal-dark)] no-underline"
            >
              Powered by
              <img
                src="/images/creovix-logo-mark.png"
                alt=""
                width={16}
                height={20}
                className="h-5 w-auto"
              />
              Creovix Stack
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        className="landing-wa"
        href="https://wa.me/918075995734"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" />
        </svg>
      </a>

      {/* PPT Request Popup Modal (Shares PPT via Email — No Direct Download) */}
      <PresentationDownloadModal
        isOpen={isPptModalOpen}
        onClose={() => setIsPptModalOpen(false)}
      />

      {/* Requirements Email Popup Modal */}
      {isRequirementModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12301f]/70 backdrop-blur-sm">
          <div className="bg-[#fbfefc] rounded-2xl border border-[#d8ede0] p-7 sm:p-8 max-w-lg w-full shadow-2xl relative text-left overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#166534] via-[#15803d] to-[#7bdca3]" />

            <button
              type="button"
              onClick={() => setIsRequirementModalOpen(false)}
              className="absolute top-5 right-5 text-[#4a6556] hover:text-[#12301f] cursor-pointer p-1 rounded-lg hover:bg-[#eefaf3] transition-colors bg-transparent border-0"
              aria-label="Close requirements modal"
            >
              <IoCloseOutline size={22} />
            </button>

            {reqSuccess ? (
              <div className="text-center py-5 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e0f4e8] text-[#15803d] flex items-center justify-center">
                  <IoCheckmarkCircle size={36} />
                </div>
                <h3 className="font-head text-2xl font-bold text-[#12301f]">
                  Requirements Shared!
                </h3>
                <p className="text-sm text-[#4a6556] leading-relaxed">
                  Thank you, <strong className="text-[#12301f]">{reqForm.name}</strong>! Your
                  requirements have been sent to{' '}
                  <strong className="text-[#15803d]">creovixstack@gmail.com</strong>. Our team
                  will reply with a tailored quote shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsRequirementModalOpen(false);
                    setReqForm({
                      ...initialContactState,
                      requestType: 'Project Requirements & Quote'
                    });
                  }}
                  className="landing-btn landing-btn-primary w-full"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#e0f4e8] text-[#15803d] text-xs font-semibold inline-flex items-center gap-1.5">
                    <IoMailOutline size={14} /> Send to Creovix Stack
                  </span>
                  <h3 className="font-head text-2xl font-bold text-[#12301f] mt-2.5">
                    Share Your Requirements
                  </h3>
                  <p className="text-sm text-[#4a6556] mt-1 leading-relaxed">
                    Tell us what your team needs and we will forward your requirements directly to{' '}
                    <strong className="text-[#12301f]">creovixstack@gmail.com</strong>.
                  </p>
                </div>

                {reqError && (
                  <div className="mb-4 px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                    {reqError}
                  </div>
                )}

                <form onSubmit={handleRequirementModalSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#12301f] mb-1">
                        Name <span className="text-[#15803d]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={reqForm.name}
                        onChange={(e) => {
                          setReqForm({ ...reqForm, name: e.target.value });
                          setReqError('');
                        }}
                        className="w-full border border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#12301f] mb-1">
                        Email ID <span className="text-[#15803d]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={reqForm.email}
                        onChange={(e) => {
                          setReqForm({ ...reqForm, email: e.target.value });
                          setReqError('');
                        }}
                        className="w-full border border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#12301f] mb-1">
                        Company <span className="font-normal text-[#4a6556]">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        value={reqForm.companyName}
                        onChange={(e) => setReqForm({ ...reqForm, companyName: e.target.value })}
                        className="w-full border border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#12301f] mb-1">
                        Phone <span className="font-normal text-[#4a6556]">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={reqForm.phone}
                        onChange={(e) => setReqForm({ ...reqForm, phone: e.target.value })}
                        className="w-full border border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#12301f] mb-1">
                      Requirements <span className="text-[#15803d]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your team size, modules needed (CRM, Projects, Tasks, Billing, AI), custom workflows or branding..."
                      value={reqForm.message}
                      onChange={(e) => {
                        setReqForm({ ...reqForm, message: e.target.value });
                        setReqError('');
                      }}
                      className="w-full border border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={reqLoading}
                    className="landing-btn landing-btn-primary w-full"
                  >
                    <IoSendOutline size={16} />
                    {reqLoading ? 'Sharing Requirements...' : 'Send Requirements to Creovix'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
