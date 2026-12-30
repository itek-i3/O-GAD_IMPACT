'use client';

import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

const EMAIL = 'ogadimpactgroup@gmail.com';

interface AgencyOption {
  slug: string;
  name: string;
  director: string;
  calendlyUrl: string;
}

// `agency` is whose director takes the call; the pitch deck route has no call.
// Values are saved to service_requested; the admin portal shows them as "Funding Infrastructure" etc.
const interests = [
  { value: 'funding-infrastructure', label: 'Funding infrastructure', agency: 'impact360' },
  { value: 'getting-my-project-funded', label: 'Getting my project funded by TOIG', agency: null },
  { value: 'bringing-TOIG-to-my-town', label: 'Bringing TOIG to my town', agency: 'i3x-events' },
  { value: 'supplying-equipment', label: 'Supplying equipment', agency: 'i3-launchpad' },
  { value: 'using-agency-services', label: 'Using an agency’s services', agency: 'chosen' },
  { value: 'something-else', label: 'Something else', agency: 'impact360' },
];

interface NextStep {
  name: string;
  email: string;
  org: string;
  /** The director to meet, or null when a pitch deck comes first */
  host: AgencyOption | null;
}

export default function ContactForm({ agencies, initialInterest }: { agencies: AgencyOption[]; initialInterest?: string }) {
  const [interest, setInterest] = useState((interests.find((o) => o.value === initialInterest) ?? interests[0]).value);
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'next' | 'booked'>('idle');
  const [next, setNext] = useState<NextStep | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Take the visitor, and screen readers, to the new step
  useEffect(() => {
    if (status !== 'next' && status !== 'booked') return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'center' });
  }, [status]);

  useEffect(() => {
    if (status !== 'next') return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') setStatus('booked');
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const [firstName, ...rest] = text('name').split(/\s+/);
    const route = interests.find((o) => o.value === text('interest'))?.agency;
    const slug = route === 'chosen' ? text('agency') : route;
    const host = agencies.find((a) => a.slug === slug) ?? null;

    setNext({ name: text('name'), email: text('email'), org: text('org'), host });
    setStatus('sending');
    try {
      const { error } = await supabase.from('booking_requests').insert([{
        user_id: null,
        first_name: firstName,
        last_name: rest.join(' '),
        email: text('email'),
        phone: '',
        company_name: text('org'),
        service_requested: route === 'chosen' ? text('agency') : text('interest'),
        project_description: [text('project'), host ? `Sent to ${host.director}’s calendar.` : 'Asked to email a pitch deck.'].filter(Boolean).join('\n\n'),
        budget_range: '',
        preferred_contact_method: 'email',
        scheduled_date: null,
        status: 'pending',
      }]).abortSignal(AbortSignal.timeout(15000));
      if (error) throw error;
      setStatus('next');
    } catch (err) {
      console.error('Contact request was not saved:', err);
      setStatus('error');
    }
  };

  if (next && (status === 'next' || status === 'booked')) {
    const stepHeading = (words: string) => (
      <h4 ref={heading} tabIndex={-1} className={`h3 outline-none`}>{words}</h4>
    );

    if (!next.host) {
      const subject = encodeURIComponent(`Pitch deck: ${next.org || next.name}`);
      return (
        <div className='mt-6 border-t border-line pt-6'>
          {stepHeading('Now send us your pitch deck')}
          <p className={`text-[16px] mt-2 text-body`}>
            We have your details. Attach your pitch deck to an email and send it to <strong className='break-words font-semibold text-ink'>{EMAIL}</strong>. We review it before we arrange a call.
          </p>
          <a href={`mailto:${EMAIL}?subject=${subject}`} className={`btn btn-brand mt-5`}>Email your pitch deck</a>
        </div>
      );
    }

    if (status === 'booked') {
      return (
        <div className='mt-6 border-t border-line pt-6'>
          {stepHeading(`You’re booked with ${next.host.director}`)}
          <p className={`text-[16px] mt-2 text-body`}>Check your email for the details of your call.</p>
        </div>
      );
    }

    const params = new URLSearchParams({
      embed_domain: window.location.hostname, embed_type: 'Inline', hide_gdpr_banner: '1', primary_color: '306cec',
      name: next.name, email: next.email,
    });
    return (
      <div className='mt-6 border-t border-line pt-6'>
        {stepHeading(`Pick a time with ${next.host.director}`)}
        <p className={`text-[16px] mt-2 text-body`}>
          We have your details. Choose a time below, or <a href={next.host.calendlyUrl} target='_blank' rel='noopener noreferrer' className='font-medium text-accent underline underline-offset-4'>open the calendar in a new tab</a>.
        </p>
        <iframe title={`${next.host.director}’s calendar`} src={`${next.host.calendlyUrl}?${params}`} className='mt-5 h-[700px] w-full rounded-xl border border-line' />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='mt-6'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <label className='field'>Full name<input type='text' name='name' autoComplete='name' required pattern='.*\S.*' /></label>
        <label className='field'>Email<input type='email' name='email' autoComplete='email' required /></label>
        <label className={`field sm:col-span-2`}>Organisation<input type='text' name='org' autoComplete='organization' /></label>
        <label className={`field sm:col-span-2`}>
          I’m interested in
          <select name='interest' value={interest} onChange={(e) => setInterest(e.target.value)}>
            {interests.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
        {interest === 'using-agency-services' && (
          <label className={`field sm:col-span-2`}>
            Which agency?
            <select name='agency' required defaultValue=''>
              <option value='' disabled>Choose an agency</option>
              {agencies.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
            </select>
          </label>
        )}
        {interest === 'getting-my-project-funded' && (
          <>
            <label className='field sm:col-span-2'>
              About your project
              <textarea name='project' rows={4} required maxLength={2000} placeholder='What do you need, where is it, and who will use it?' />
            </label>
            <p className='text-[15px] text-body sm:col-span-2'>You’ll need a pitch deck. We’ll show you where to email it next.</p>
          </>
        )}
      </div>
      <button type='submit' disabled={status === 'sending'} className={`btn btn-brand mt-6 w-full`}>
        {status === 'sending' ? 'Sending…' : interest === 'getting-my-project-funded' ? 'Continue' : 'Continue to pick a time'}
      </button>
      <div role='status'>
        {status === 'error' && next && (
          <p className='mt-4 font-medium text-red-700'>
            Your details didn’t go through. Please try again, or{' '}
            {next.host
              ? <a href={next.host.calendlyUrl} target='_blank' rel='noopener noreferrer' className='underline underline-offset-4'>book directly with {next.host.director}</a>
              : <>email your pitch deck to <a href={`mailto:${EMAIL}`} className='underline underline-offset-4'>{EMAIL}</a></>}.
          </p>
        )}
      </div>
    </form>
  );
}
