'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { CALENDLY_URL } from '@/lib/bookingUtils';

const EMAIL = 'ogadimpactgroup@gmail.com';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultService?: string;
    calendlyUrl?: string;
}

const emptyForm = (service: string) => ({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceRequested: service,
    projectDescription: '',
    budgetRange: '',
    preferredContactMethod: 'email',
});

export default function BookingModal({ isOpen, onClose, defaultService = '', calendlyUrl = CALENDLY_URL }: BookingModalProps) {
    const [step, setStep] = useState<'form' | 'calendly' | 'success'>('form');
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState(() => emptyForm(defaultService));

    useEffect(() => {
        if (!isOpen) return;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    useEffect(() => {
        if (step !== 'calendly') return;

        async function handleCalendlyEvent(e: MessageEvent) {
            if (e.origin !== 'https://calendly.com' || e.data?.event !== 'calendly.event_scheduled') return;

            const scheduledStartTime: string | null =
                e.data?.payload?.event?.start_time ?? null;

            setError(null);
            try {
                const { error: supabaseError } = await supabase
                    .from('booking_requests')
                    .insert([{
                        user_id: null,
                        first_name: formData.firstName,
                        last_name: formData.lastName,
                        email: formData.email,
                        phone: formData.phone,
                        company_name: formData.companyName,
                        service_requested: formData.serviceRequested,
                        project_description: formData.projectDescription,
                        budget_range: formData.budgetRange,
                        preferred_contact_method: formData.preferredContactMethod,
                        scheduled_date: scheduledStartTime,
                        status: 'scheduled',
                    }]);

                if (supabaseError) throw supabaseError;
                setFormData(emptyForm(defaultService));
            } catch (err) {
                // The call itself is booked, so never send them back to book it again
                console.error('Booking was not saved:', err);
                setError(`Your call is booked, but your details didn’t reach us. Please email them to ${EMAIL}.`);
            }
            setStep('success');
        }

        window.addEventListener('message', handleCalendlyEvent);
        return () => window.removeEventListener('message', handleCalendlyEvent);
    }, [step, defaultService, formData]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFormNext = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setStep('calendly');
    };

    // Closing after a booking starts afresh next time; before that, what was typed is kept
    const close = () => {
        onClose();
        if (step === 'success') { setStep('form'); setError(null); }
    };

    return (
        <div role="dialog" aria-modal="true" aria-label="Book a session" className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 overflow-y-auto">
            <div className={`bg-white rounded-2xl w-full shadow-2xl overflow-hidden my-auto ${step === 'calendly' ? 'max-w-3xl' : 'max-w-xl'}`}>
                <div className="p-5 md:p-6 relative">
                    <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {(step === 'form' || step === 'calendly') && (
                        <div className="flex items-center gap-2 mb-6 pr-10">
                            <div className={`flex items-center gap-1.5 text-sm font-medium ${step === 'form' ? 'text-accent' : 'text-gray-600'}`}>
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'form' ? 'bg-[#306CEC] text-white' : 'bg-gray-200 text-gray-700'}`}>1</span>
                                Your Details
                            </div>
                            <div className="flex-1 h-px bg-gray-200 mx-1" />
                            <div className={`flex items-center gap-1.5 text-sm font-medium ${step === 'calendly' ? 'text-accent' : 'text-gray-600'}`}>
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'calendly' ? 'bg-[#306CEC] text-white' : 'bg-gray-200 text-gray-700'}`}>2</span>
                                Pick a Time
                            </div>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Session Booked!</h3>
                            <p className="text-gray-600">Your session has been scheduled. You will receive a confirmation email shortly.</p>
                            {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}
                        </div>
                    )}

                    {step === 'form' && (
                        <>
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Book a Session</h2>
                                <p className="text-gray-600 text-sm">Tell us about your needs, then pick a time that works for you.</p>
                            </div>

                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
                            )}

                            <form onSubmit={handleFormNext} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="booking-firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                                        <input required id="booking-firstName" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900" placeholder="Jane" />
                                    </div>
                                    <div>
                                        <label htmlFor="booking-lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                                        <input required id="booking-lastName" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="booking-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                        <input required type="email" id="booking-email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900" placeholder="jane@company.com" />
                                    </div>
                                    <div>
                                        <label htmlFor="booking-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                        <input required type="tel" id="booking-phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900" placeholder="+254 700 000 000" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="booking-companyName" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                                    <input id="booking-companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900" placeholder="Acme Corp" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="booking-serviceRequested" className="block text-sm font-medium text-gray-700 mb-1">Agency Needed</label>
                                        <select id="booking-serviceRequested" name="serviceRequested" value={formData.serviceRequested} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900">
                                            <option value="">Select an agency...</option>
                                            <option value="i3x-events">i3X Africa</option>
                                            <option value="i3-launchpad">i3 Launchpad</option>
                                            <option value="itek">iTek</option>
                                            <option value="i3-studios">i3 Studios</option>
                                            <option value="impact360">Impact360</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="booking-budgetRange" className="block text-sm font-medium text-gray-700 mb-1">Estimated Budget</label>
                                        <select id="booking-budgetRange" name="budgetRange" value={formData.budgetRange} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900">
                                            <option value="">Select a range...</option>
                                            <option value="Under 500k KES">Under 500,000 KES</option>
                                            <option value="500k - 1M KES">500,000 - 1,000,000 KES</option>
                                            <option value="1M - 5M KES">1,000,000 - 5,000,000 KES</option>
                                            <option value="5M+ KES">5,000,000+ KES</option>
                                            <option value="Not Sure">Not Sure</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="booking-projectDescription" className="block text-sm font-medium text-gray-700 mb-1">Project Details *</label>
                                    <textarea required id="booking-projectDescription" name="projectDescription" value={formData.projectDescription} onChange={handleChange} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#306CEC] focus:border-[#306CEC] outline-none text-gray-900 resize-none" placeholder="Tell us about your goals, challenges, and what you hope to achieve..." />
                                </div>
                                <button type="submit" className="w-full py-3 px-4 bg-[#306CEC] hover:bg-black text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
                                    Next: Pick a Time
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </form>
                        </>
                    )}

                    {step === 'calendly' && (
                        <>
                            <div className="mb-4 flex items-center gap-3">
                                <button type="button" onClick={() => setStep('form')} aria-label="Back to your details" className="text-gray-400 hover:text-gray-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 leading-tight">Pick a Time</h2>
                                    <p className="text-gray-500 text-sm">Select an available slot from our calendar below.</p>
                                </div>
                            </div>
                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
                            )}
                            <iframe
                                title="Calendar"
                                src={`${calendlyUrl}?${new URLSearchParams({
                                    embed_domain: window.location.hostname, embed_type: 'Inline', hide_gdpr_banner: '1', primary_color: '306cec',
                                    name: `${formData.firstName} ${formData.lastName}`, email: formData.email,
                                })}`}
                                className="h-[630px] w-full rounded-xl border border-gray-100"
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}