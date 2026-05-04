'use client'

import React, { useState } from 'react'
import { Vehicle, submitLead } from '@/lib/api'

interface EnquiryFormProps {
  vehicle: Vehicle
}

export default function EnquiryForm({ vehicle }: EnquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: `I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (Reg: ${vehicle.registration}). Please contact me to arrange a viewing.`,
    financeInterest: false,
    partExReg: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    
    const result = await submitLead({
      ...formData,
      vehicleId: vehicle.id,
      source: 'vehicle_detail_page'
    })

    if (result.success) {
      setStatus('success')
    } else {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-hw-surface border border-hw-gold p-8 rounded-[2px] text-center">
        <div className="text-hw-gold text-[24px] mb-4 font-cormorant">Thank you, {formData.firstName}.</div>
        <p className="font-syne text-hw-silver text-[14px]">
          We'll be in touch within one business hour to discuss the {vehicle.make} {vehicle.model}.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-hw-surface border border-hw-border p-8 rounded-[2px]">
      <h3 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider mb-8">
        Enquire about this vehicle
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">First Name</label>
            <input
              required
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold"
            />
          </div>
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Last Name</label>
            <input
              required
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Email</label>
            <input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold"
            />
          </div>
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Phone</label>
            <input
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Message</label>
          <textarea
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold resize-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="finance"
            checked={formData.financeInterest}
            onChange={(e) => setFormData({ ...formData, financeInterest: e.target.checked })}
            className="accent-hw-gold w-4 h-4"
          />
          <label htmlFor="finance" className="font-syne text-[12px] text-hw-silver cursor-pointer select-none">
            I'm interested in finance options
          </label>
        </div>

        <div className="space-y-2">
          <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Part-exchange registration (optional)</label>
          <input
            type="text"
            placeholder="E.g. AB12 CDE"
            value={formData.partExReg}
            onChange={(e) => setFormData({ ...formData, partExReg: e.target.value })}
            className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold uppercase"
          />
        </div>

        <button
          disabled={status === 'submitting'}
          type="submit"
          className="w-full bg-transparent border border-hw-gold text-hw-cream py-4 font-syne font-bold text-[12px] tracking-[0.2em] uppercase hover:bg-hw-gold/10 transition-all disabled:opacity-50"
        >
          {status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
        </button>

        {status === 'error' && (
          <p className="text-red-500 font-syne text-[12px] text-center">
            Something went wrong. Please call us directly.
          </p>
        )}

        <p className="font-sans text-[11px] text-hw-pewter text-center">
          Your details are processed in accordance with our Privacy Policy. We will not share your data.
        </p>
      </form>
    </div>
  )
}
