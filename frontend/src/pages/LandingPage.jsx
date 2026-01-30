import React, { useEffect, useState } from 'react';
import Container from '../components/Container.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Toast from '../components/Toast.jsx';
import { createContact, createSubscriber, fetchClients, fetchProjects } from '../api.js';

const LandingPage = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectData, clientData] = await Promise.all([
          fetchProjects(),
          fetchClients()
        ]);
        setProjects(projectData);
        setClients(clientData);
      } catch (error) {
        setToast({ message: 'Unable to load data. Please refresh.', type: 'error' });
      }
    };

    loadData();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3000);
  };

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const { fullName, email, mobile, city } = contactForm;
    if (!fullName || !email || !mobile || !city) {
      showToast('Please complete all contact fields.', 'error');
      return;
    }

    try {
      await createContact(contactForm);
      showToast('Thanks! We will reach out shortly.');
      setContactForm({ fullName: '', email: '', mobile: '', city: '' });
    } catch (error) {
      showToast('Unable to submit contact. Try again.', 'error');
    }
  };

  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    try {
      await createSubscriber({ email: newsletterEmail });
      showToast('Subscribed! You will hear from us soon.');
      setNewsletterEmail('');
    } catch (error) {
      showToast('Unable to subscribe. Try again.', 'error');
    }
  };

  return (
    <div>
      <section className="gradient-hero py-16 text-white md:py-24">
        <Container className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
              Growth-focused teams
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
              Build high-converting campaigns with a single, unified partner.
            </h1>
            <p className="mt-5 text-base text-white/80 md:text-lg">
              We craft digital experiences, manage client pipelines, and transform every lead into
              lifelong customers. Explore how our delivery team makes growth predictable.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary">
                Explore Services
              </button>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white">
                Schedule a Call
              </button>
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
            <div className="space-y-4">
              {[
                { label: 'Campaigns Delivered', value: '120+' },
                { label: 'Average ROI', value: '4.8x' },
                { label: 'Customer Satisfaction', value: '98%' }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-white/10 px-6 py-4">
                  <p className="text-sm text-white/70">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading title="Our Projects" subtitle="Case studies" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project._id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src={project.imageUrl}
                  alt={project.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                  <p className="mt-3 text-sm text-slate-600">{project.description}</p>
                  <button className="mt-4 text-sm font-semibold text-accent">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-900 py-16 text-white">
        <Container>
          <SectionHeading title="Happy Clients" subtitle="Testimonials" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clients.map((client) => (
              <div
                key={client._id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={client.imageUrl}
                    alt={client.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-base font-semibold">{client.name}</p>
                    <p className="text-xs text-white/70">{client.designation}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-white/80">{client.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading title="Let’s talk growth" subtitle="Contact" />
            <p className="text-sm text-slate-600">
              Share your goals and we’ll respond with a custom strategy within 24 hours.
            </p>
            <form className="mt-6 space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  placeholder="Full name"
                  name="fullName"
                  value={contactForm.fullName}
                  onChange={handleContactChange}
                />
                <input
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  placeholder="Email"
                  name="email"
                  type="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  placeholder="Mobile"
                  name="mobile"
                  value={contactForm.mobile}
                  onChange={handleContactChange}
                />
                <input
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  placeholder="City"
                  name="city"
                  value={contactForm.city}
                  onChange={handleContactChange}
                />
              </div>
              <button className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white">
                Submit
              </button>
            </form>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <SectionHeading title="Newsletter" subtitle="Stay in touch" />
            <p className="text-sm text-slate-600">
              Weekly insights on campaign performance, lead scoring, and market trends.
            </p>
            <form className="mt-6 flex flex-col gap-4" onSubmit={handleNewsletterSubmit}>
              <input
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                placeholder="Email address"
                type="email"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
              />
              <button className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white">
                Subscribe
              </button>
            </form>
            <div className="mt-6">
              <Toast message={toast.message} type={toast.type} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-950 py-10 text-white">
        <Container className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-sm text-white/70">© 2024 LeadFlow Studio. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-white/70">
            <span>hello@leadflow.studio</span>
            <span>+91 98989 98989</span>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default LandingPage;
