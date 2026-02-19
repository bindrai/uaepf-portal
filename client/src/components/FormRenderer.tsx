// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy + gold
// This component renders any of the 22 forms dynamically from the FormConfig data
import { useState, useCallback, useMemo } from 'react';
import { FormConfig, FormField } from '@/lib/formsData';
import { generateFormPdf } from '@/lib/generatePdf';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { CreditCard, CheckCircle2, Upload, Info, Download } from 'lucide-react';

interface FormRendererProps {
  form: FormConfig;
}

export default function FormRenderer({ form }: FormRendererProps) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [refNumber, setRefNumber] = useState('');

  const setValue = useCallback((name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);

  const isFieldVisible = useCallback((field: FormField): boolean => {
    if (!field.conditionalOn) return true;
    const { field: depField, value: depValue } = field.conditionalOn;
    if (typeof depValue === 'boolean') {
      return depValue ? !values[depField] : !!values[depField] || values[depField] === undefined;
    }
    return values[depField] === depValue;
  }, [values]);

  const visibleFields = useMemo(() => form.fields.filter(isFieldVisible), [form.fields, isFieldVisible]);

  const needsPayment = form.fee && (!form.fee.conditional || values[form.fee.conditionField || '']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (needsPayment && !showPayment) {
      setShowPayment(true);
      return;
    }
    const ref = `UAEPF-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;
    setRefNumber(ref);
    setSubmitted(true);
    toast.success('Form submitted successfully!', {
      description: `Reference: ${ref}`,
    });
  };

  const handleDownloadPdf = () => {
    generateFormPdf(form, values, refNumber, visibleFields);
    toast.success('PDF downloaded!');
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <CheckCircle2 size={64} className="mx-auto mb-6" style={{ color: '#2D7A3A' }} />
        <h2 className="text-2xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
          Submission Received
        </h2>
        <p className="text-sm mb-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
          Your {form.title} has been submitted successfully.
        </p>
        <div className="inline-block px-4 py-2 mt-4" style={{ backgroundColor: '#F0EDE4', fontFamily: 'DM Sans, sans-serif' }}>
          <span className="text-xs" style={{ color: '#888' }}>Reference Number</span>
          <div className="text-lg font-semibold" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
            {refNumber}
          </div>
        </div>

        {/* Download PDF Button */}
        <div className="mt-6">
          <Button
            onClick={handleDownloadPdf}
            className="px-6 py-3 flex items-center gap-2 mx-auto"
            style={{ backgroundColor: '#C5A55A', color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}
          >
            <Download size={16} />
            Download PDF Receipt
          </Button>
          <p className="text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
            Save a copy of your submission for your records
          </p>
        </div>

        <div className="mt-6 p-4 mx-auto" style={{ maxWidth: 480, backgroundColor: '#F8F7F2', border: '1px solid #E8E4D8' }}>
          <div className="text-xs font-semibold mb-2" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>
            Notification Preview
          </div>
          {form.notifications.map((n, i) => (
            <div key={i} className="text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666' }}>
              <strong>To:</strong> {n.to} &mdash; <strong>Subject:</strong> {n.subject}
            </div>
          ))}
        </div>
        <Button
          className="mt-8"
          style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}
          onClick={() => { setSubmitted(false); setValues({}); setShowPayment(false); setRefNumber(''); }}
        >
          Submit Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* HPA Reference Badge */}
      <div className="flex items-center gap-2 mb-6 px-3 py-2" style={{ backgroundColor: '#F0EDE4', border: '1px solid #E8E4D8' }}>
        <Info size={14} style={{ color: '#C5A55A' }} />
        <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666' }}>
          HPA Reference: <strong style={{ color: '#1A2B6D' }}>{form.hpaReference}</strong>
        </span>
      </div>

      <div className="space-y-5">
        {form.fields.map(field => {
          if (!isFieldVisible(field)) return null;
          return <FieldRenderer key={field.name} field={field} value={values[field.name]} onChange={(v) => setValue(field.name, v)} />;
        })}
      </div>

      {/* Conditional Payment Section */}
      {needsPayment && showPayment && (
        <div className="mt-8 p-6 border" style={{ backgroundColor: '#F8F7F2', borderColor: '#C5A55A66' }}>
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={20} style={{ color: '#C5A55A' }} />
            <h3 className="text-lg" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Payment — {form.fee!.label}
            </h3>
          </div>
          <div className="text-2xl font-bold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
            AED {form.fee!.amount.toLocaleString()}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>Card Number</label>
              <input type="text" placeholder="4242 4242 4242 4242" className="w-full px-3 py-2 border text-sm" style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>Expiry</label>
                <input type="text" placeholder="MM/YY" className="w-full px-3 py-2 border text-sm" style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }} />
              </div>
              <div>
                <label className="block text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>CVC</label>
                <input type="text" placeholder="123" className="w-full px-3 py-2 border text-sm" style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>
            <span>Powered by Stripe &middot; 3.5% processing fee applies &middot; Simulated payment</span>
          </div>
        </div>
      )}

      {/* Fee indicator */}
      {needsPayment && !showPayment && (
        <div className="mt-6 p-4 flex items-center justify-between" style={{ backgroundColor: '#FFF8E7', border: '1px solid #C5A55A66' }}>
          <div>
            <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
              {form.fee!.label}
            </div>
            <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              Payment via Stripe will be collected upon submission
            </div>
          </div>
          <div className="text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
            AED {form.fee!.amount.toLocaleString()}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center gap-4">
        <Button
          type="submit"
          className="px-8 py-3"
          style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}
        >
          {needsPayment ? (showPayment ? `Pay AED ${form.fee!.amount.toLocaleString()} & Submit` : 'Proceed to Payment') : 'Submit Form'}
        </Button>
        {!form.fee && (
          <span className="text-xs" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>No fee required</span>
        )}
      </div>
    </form>
  );
}

// ─── Individual Field Renderer ───
function FieldRenderer({ field, value, onChange }: { field: FormField; value: any; onChange: (v: any) => void }) {
  const labelStyle = { fontFamily: 'DM Sans, sans-serif', color: '#333', fontSize: 13, fontWeight: 500 as const };
  const inputStyle = { borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif', fontSize: 14 };
  const helpStyle = { fontFamily: 'DM Sans, sans-serif', color: '#999', fontSize: 11 };

  if (field.type === 'checkbox') {
    return (
      <label className="flex items-start gap-3 cursor-pointer py-1">
        <input
          type="checkbox"
          checked={!!value}
          onChange={e => onChange(e.target.checked)}
          className="mt-0.5"
          style={{ accentColor: '#1A2B6D' }}
        />
        <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#444' }}>
          {field.label}
          {field.required && <span style={{ color: '#C5A55A' }}> *</span>}
        </span>
      </label>
    );
  }

  if (field.type === 'section') {
    return (
      <div className="pt-4 pb-2 border-b" style={{ borderColor: '#E8E4D8' }}>
        <h4 className="text-base" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>{field.label}</h4>
      </div>
    );
  }

  if (field.type === 'html') {
    return (
      <div className="p-3" style={{ backgroundColor: '#FFF8E7', border: '1px solid #C5A55A44' }}>
        <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666' }}>{field.label}</p>
      </div>
    );
  }

  return (
    <div>
      <label className="block mb-1.5" style={labelStyle}>
        {field.label}
        {field.required && <span style={{ color: '#C5A55A' }}> *</span>}
      </label>

      {field.type === 'textarea' ? (
        <textarea
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={4}
          className="w-full px-3 py-2 border text-sm"
          style={inputStyle}
          required={field.required}
        />
      ) : field.type === 'select' ? (
        <select
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-2 border text-sm"
          style={inputStyle}
          required={field.required}
        >
          <option value="">Select...</option>
          {field.options?.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : field.type === 'radio' ? (
        <div className="flex flex-wrap gap-4 mt-1">
          {field.options?.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={field.name}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(opt)}
                style={{ accentColor: '#1A2B6D' }}
              />
              <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#444' }}>{opt}</span>
            </label>
          ))}
        </div>
      ) : field.type === 'file' ? (
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 px-4 py-2 border cursor-pointer text-sm" style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif', color: '#666' }}>
            <Upload size={14} />
            Choose File{field.multiple ? '(s)' : ''}
            <input type="file" className="hidden" multiple={field.multiple} accept={field.accept} onChange={() => onChange('file-selected')} />
          </label>
          {value && <span className="text-xs" style={{ color: '#2D7A3A', fontFamily: 'DM Sans, sans-serif' }}>File selected</span>}
        </div>
      ) : field.type === 'address' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input type="text" placeholder="Street Address" className="w-full px-3 py-2 border text-sm col-span-full" style={inputStyle} onChange={e => onChange(e.target.value)} />
          <input type="text" placeholder="City" className="w-full px-3 py-2 border text-sm" style={inputStyle} />
          <input type="text" placeholder="Emirate / State" className="w-full px-3 py-2 border text-sm" style={inputStyle} />
        </div>
      ) : (
        <input
          type={field.type === 'phone' ? 'tel' : field.type === 'datetime' ? 'datetime-local' : field.type}
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full px-3 py-2 border text-sm"
          style={inputStyle}
          required={field.required}
        />
      )}

      {field.helpText && (
        <p className="mt-1" style={helpStyle}>{field.helpText}</p>
      )}
    </div>
  );
}
