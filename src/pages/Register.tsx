import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronRight, User, Building2, CreditCard, ShieldCheck } from 'lucide-react';

type Step = 'personal' | 'type' | 'payment' | 'success';

export default function Register() {
  const [step, setStep] = useState<Step>('personal');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    regType: 'professional',
  });

  const nextStep = (e: FormEvent) => {
    e.preventDefault();
    if (step === 'personal') setStep('type');
    else if (step === 'type') setStep('payment');
    else if (step === 'payment') setStep('success');
  };

  const steps = [
    { id: 'personal', label: 'Details', icon: <User className="w-5 h-5" /> },
    { id: 'type', label: 'Category', icon: <Building2 className="w-5 h-5" /> },
    { id: 'payment', label: 'Payment', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'success', label: 'Finish', icon: <ShieldCheck className="w-5 h-5" /> },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === step);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <section className="relative bg-brand-blue text-white py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=2070" 
            alt="Register Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-brand-blue/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Event Registration</h1>
          <p className="text-slate-300">Join the MIHA ICE '26 conference community today.</p>
        </div>
      </section>

      <section className="py-12 md:py-20 flex-grow">
        <div className="max-w-3xl mx-auto px-4">
          {/* Progress Tracker */}
          <div className="flex items-center justify-between mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0">
               <motion.div 
                 className="h-full bg-brand-blue"
                 initial={{ width: '0%' }}
                 animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
               />
            </div>
            {steps.map((s, idx) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  idx <= currentStepIndex ? 'bg-brand-blue text-white' : 'bg-white text-slate-400 border border-slate-200'
                }`}>
                  {idx < currentStepIndex ? <Check className="w-5 h-5" /> : s.icon}
                </div>
                <span className={`text-xs font-bold mt-2 hidden md:block ${idx <= currentStepIndex ? 'text-brand-blue' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 border border-slate-100 overflow-hidden">
            <AnimatePresence mode="wait">
              {step === 'personal' && (
                <motion.div
                  key="personal"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-8">Personal Information</h3>
                  <form onSubmit={nextStep} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 ml-1">First Name</label>
                        <input 
                          required
                          type="text" 
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          placeholder="John"
                          className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 ml-1">Last Name</label>
                        <input 
                          required
                          type="text" 
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          placeholder="Doe"
                          className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-600 ml-1">Work Email</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john.doe@company.com"
                        className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-600 ml-1">Organization / University</label>
                      <input 
                        required
                        type="text" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        placeholder="Organization Name"
                        className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                      />
                    </div>
                    <button type="submit" className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3">
                      Continue to Category <ChevronRight className="w-5 h-5" />
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'type' && (
                <motion.div
                  key="type"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-8">Registration Category</h3>
                  <div className="space-y-4">
                    {[
                      { id: 'professional', label: 'MIHA Member (Professional)', price: 'RM 1,200', desc: 'Active members with valid certification' },
                      { id: 'non-member', label: 'Non-Member', price: 'RM 1,500', desc: 'Open to all international & local practitioners' },
                      { id: 'student', label: 'Student Participant', price: 'RM 450', desc: 'Valid student ID required for verification' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, regType: type.id})}
                        className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex justify-between items-center ${
                          formData.regType === type.id ? 'border-brand-blue bg-blue-50' : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-lg">{type.label}</p>
                          <p className="text-sm text-slate-500">{type.desc}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-display font-bold text-brand-blue">{type.price}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-12">
                    <button onClick={() => setStep('personal')} className="flex-1 py-4 border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50">Back</button>
                    <button onClick={() => setStep('payment')} className="flex-[2] btn-primary py-4">Review & Proceed</button>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-8">Summary & Payment</h3>
                  <div className="bg-slate-50 p-6 rounded-2xl mb-8 space-y-4">
                     <div className="flex justify-between">
                       <span className="text-slate-500">Attendee</span>
                       <span className="font-bold">{formData.firstName} {formData.lastName}</span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-slate-500">Category</span>
                       <span className="font-bold uppercase">{formData.regType}</span>
                     </div>
                     <div className="pt-4 border-t border-slate-200 flex justify-between">
                       <span className="text-lg font-bold">Total Payable</span>
                       <span className="text-2xl font-display font-bold text-brand-blue">
                         {formData.regType === 'student' ? 'RM 450' : formData.regType === 'professional' ? 'RM 1,200' : 'RM 1,500'}
                       </span>
                     </div>
                  </div>
                  
                  <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl mb-8">
                    <p className="text-sm text-amber-800 font-medium leading-relaxed">
                      Payment gateway is currently in demo mode. No real transactions will be processed. 
                      Please proceed to simulate the registration completion.
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => setStep('type')} className="flex-1 py-4 border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50">Back</button>
                    <button onClick={() => setStep('success')} className="flex-[2] btn-primary py-4">Simulate Payment</button>
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">Registration Complete!</h3>
                  <p className="text-slate-600 mb-12 max-w-sm mx-auto">
                    Thank you, {formData.firstName}. Your registration for MIHA ICE '26 has been received. 
                    A confirmation email will be sent to {formData.email}.
                  </p>
                  <button onClick={() => window.location.href = '/'} className="btn-primary px-12">Return to Homepage</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
