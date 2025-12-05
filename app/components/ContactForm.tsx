'use client';

import React, { useState } from 'react';

export default function ContactForm() {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('submitting');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock success
        setFormState('success');
        setFormData({ name: '', email: '', message: '' });

        // Reset success message after a few seconds
        setTimeout(() => setFormState('idle'), 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const InputField = ({
        label, name, type = "text", value, onChange, textarea = false
    }: {
        label: string, name: string, type?: string, value: string,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
        textarea?: boolean
    }) => {
        // Check if active for floating label style
        const isActive = value.length > 0;

        return (
            <div className="relative mb-8 group">
                {textarea ? (
                    <textarea
                        name={name}
                        value={value}
                        onChange={onChange}
                        className="block w-full py-3 px-0 bg-transparent border-b-2 border-[var(--border)] resize-none outline-none focus:border-[var(--accent)] transition-colors duration-300 text-[var(--foreground)] h-32 peer"
                        required
                    />
                ) : (
                    <input
                        type={type}
                        name={name}
                        value={value}
                        onChange={onChange}
                        className="block w-full py-3 px-0 bg-transparent border-b-2 border-[var(--border)] outline-none focus:border-[var(--accent)] transition-colors duration-300 text-[var(--foreground)] peer"
                        required
                    />
                )}

                <label
                    className={`absolute left-0 transition-all duration-300 pointer-events-none text-[var(--muted-foreground)]
                 ${isActive || 'peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[var(--accent)]'}
                 ${isActive ? '-translate-y-6 text-xs text-[var(--accent)]' : 'top-3 text-base'}
              `}
                >
                    {label}
                </label>
            </div>
        );
    };

    return (
        <div className="bg-[var(--card)] p-8 md:p-12 rounded-[32px] shadow-lg max-w-2xl mx-auto border border-[var(--border)] relative overflow-hidden transition-colors duration-300">
            {/* Success Overlay */}
            <div className={`absolute inset-0 bg-[#34A853] flex flex-col items-center justify-center transition-opacity duration-500 z-10 ${formState === 'success' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 text-[#34A853]">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-white/90">We recommend you also message us on Discord for the fastest response.</p>
            </div>

            <h3 className="text-3xl font-bold mb-8 text-[var(--foreground)]">Let's build something.</h3>

            <form onSubmit={handleSubmit}>
                <InputField label="Name" name="name" value={formData.name} onChange={handleChange} />
                <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} />
                <InputField label="Tell me about your project" name="message" value={formData.message} onChange={handleChange} textarea />

                <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="bg-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--accent)] transition-colors duration-300 w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {formState === 'submitting' ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Sending...
                        </>
                    ) : 'Send Message'}
                </button>
            </form>
        </div>
    );
}
