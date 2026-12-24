import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Send, Loader2, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { personalInfo } from '../data/portfolio';
import { useState, useRef, useCallback, useEffect } from 'react';

const contactSchema = z.object({
  name: z
    .string().trim()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name must be less than 60 characters'),
  email: z.string().trim().max(254).email('Please enter a valid email address'),
  phone: z.string().trim().max(30).refine(value =>
    !value || (/^\+?[0-9 ()-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ''))),
    'Enter a phone number with 7 to 15 digits'),
  message: z
    .string().trim()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
  botcheck: z.string().optional(),
});

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

type ContactFormData = z.infer<typeof contactSchema>;

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit',
});

function AhmedabadTime() {
  const [time, setTime] = useState('UTC+5:30');

  useEffect(() => {
    function update() {
      setTime(localTime.format());
      timer = window.setTimeout(update, 60000 - Date.now() % 60000);
    }
    let timer = window.setTimeout(update, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return <span className="tabular-nums">{time} IST</span>;
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const lastSubmitTime = useRef<number>(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  const onSubmit = useCallback(async (data: ContactFormData) => {
    // Honeypot check
    if (data.botcheck) {
      return;
    }

    // Rate limiting (30 seconds)
    const now = Date.now();
    const timeSinceLastSubmit = now - lastSubmitTime.current;
    if (timeSinceLastSubmit < 30000) {
      setSubmitStatus('error');
      setErrorMessage('Please wait 30 seconds before submitting again.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      if (!accessKey) {
        const subject = encodeURIComponent('Portfolio enquiry from ' + data.name);
        const body = encodeURIComponent([data.message, '', data.name, data.email, data.phone].join('\n'));
        window.location.href = 'mailto:' + personalInfo.email + '?subject=' + subject + '&body=' + body;
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          subject: `New portfolio message from ${data.name}`,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (response.ok && result.success === true) {
        setSubmitStatus('success');
        reset();
        lastSubmitTime.current = now;
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 5000);
      } else {
        throw new Error('Message delivery failed');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Unable to send. Please try again or email me at');
    } finally {
      setIsSubmitting(false);
    }
  }, [reset]);

  return (
    <section id="contact" className="editorial-panel min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="page-width grid lg:grid-cols-[.95fr_1.05fr] gap-5">
        <div className="blue-panel text-white relative rounded-xl overflow-hidden p-4 min-[360px]:p-6 sm:p-10 flex flex-col justify-center">
          <h1 className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.15]">Get in touch</h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-sm">
            Have a project in mind or a role to discuss? Send me a message or email me directly.
          </p>
          <div className="mt-6 sm:mt-8 border-t border-dashed border-white/40 pt-6 sm:pt-8 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-1 sm:gap-4">
              <Mail aria-hidden className="contact-icon" />
              <div className="min-w-0">
                <p className="text-sm text-blue-100">Email</p>
                <a className="hover:underline break-all text-[13px] min-[360px]:text-sm sm:text-base" href={'mailto:' + personalInfo.email}>{personalInfo.email}</a>
              </div>
              <button type="button" onClick={copyEmail} aria-label={emailCopied ? 'Email copied' : 'Copy email'} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/10">
                {emailCopied ? <Check size={17}/> : <Copy size={17}/>}
              </button>
            </div>
            <div className="flex items-center gap-4">
              <MapPin aria-hidden className="contact-icon" />
              <div>
                <p className="text-sm text-blue-100">Location</p>
                <p>{personalInfo.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock aria-hidden className="contact-icon" />
              <div>
                <p className="text-sm text-blue-100">Local time</p>
                <AhmedabadTime />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-6 sm:mt-8">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-social"><FaGithub/> GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social"><FaLinkedin/> LinkedIn</a>
          </div>
        </div>
        <form method="post" onSubmit={(event) => void handleSubmit(onSubmit)(event)} className="contact-form p-5 sm:p-10">
          <h2 className="text-2xl sm:text-3xl mb-6">Your message</h2>
          <div className="space-y-5">

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="contact-input"
                  placeholder="Your name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email *
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="contact-input"
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium mb-2"
                >
                  Phone (optional)
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  id="phone"
                  className="contact-input"
                  placeholder="Your phone number"
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-sm text-red-500" role="alert">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message *
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={3}
                  className="contact-input"
                  placeholder="Tell me about your project..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-500" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Honeypot */}
              <input
                {...register('botcheck')}
                type="text"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {!accessKey && <p className="text-sm text-slate-600 dark:text-zinc-300">Your email app will open a draft for you to review and send.</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-blue-700 text-white hover:bg-blue-800 px-6 py-3 text-sm hover:-translate-y-0.5 transition-transform flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {accessKey ? 'Send message' : 'Open email app'}
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400"
                  role="alert"
                >
                  ✓ Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errorMessage || 'Something went wrong. Please try again or email me directly at'}{' '}
                  {!errorMessage.includes('30 seconds') && (
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="underline font-medium"
                    >
                      {personalInfo.email}
                    </a>
                  )}
                </motion.div>
              )}
            </div>
        </form>
      </div>
    </section>
  );
}
