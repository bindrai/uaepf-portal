// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy + gold
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FormRenderer from '@/components/FormRenderer';
import { useParams } from 'wouter';
import { getFormById, FORM_CATEGORIES } from '@/lib/formsData';
import { Link } from 'wouter';
import { ArrowLeft, CreditCard, Bell, FileText } from 'lucide-react';

export default function FormDetail() {
  const params = useParams<{ id: string }>();
  const form = getFormById(params.id || '');

  if (!form) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>Form Not Found</h2>
            <Link href="/forms" className="text-sm" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif' }}>
              Back to Forms
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const cat = FORM_CATEGORIES[form.category as keyof typeof FORM_CATEGORIES];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      <div className="container py-8">
        {/* Breadcrumb */}
        <Link href="/forms" className="flex items-center gap-2 text-sm mb-6 no-underline" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>
          <ArrowLeft size={14} />
          Back to All Forms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border p-6 sm:p-8" style={{ borderColor: '#E8E4D8' }}>
              {/* Form Header */}
              <div className="mb-6 pb-6 border-b" style={{ borderColor: '#E8E4D8' }}>
                <div className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: cat.color, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
                  {cat.label}
                </div>
                <h1 className="text-2xl sm:text-3xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                  {form.title}
                </h1>
                <div className="gold-rule mb-4" style={{ maxWidth: 60 }} />
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666' }}>
                  {form.purpose}
                </p>
              </div>

              {/* Form Body */}
              <FormRenderer form={form} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Fee Info */}
            {form.fee && (
              <div className="p-5 border" style={{ backgroundColor: '#FFF8E7', borderColor: '#C5A55A44' }}>
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard size={16} style={{ color: '#C5A55A' }} />
                  <h3 className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                    {form.fee.label}
                  </h3>
                </div>
                <div className="text-2xl font-bold mb-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                  AED {form.fee.amount.toLocaleString()}
                </div>
                {form.fee.conditional && (
                  <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    * Conditional — only required if bias allegation is selected
                  </p>
                )}
                <p className="text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                  Processed via Stripe &middot; 3.5% fee
                </p>
              </div>
            )}

            {/* Notifications */}
            <div className="p-5 border bg-white" style={{ borderColor: '#E8E4D8' }}>
              <div className="flex items-center gap-2 mb-3">
                <Bell size={16} style={{ color: '#1A2B6D' }} />
                <h3 className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                  Email Notifications
                </h3>
              </div>
              {form.notifications.map((n, i) => (
                <div key={i} className="mb-2 pb-2 border-b last:border-0 last:mb-0 last:pb-0" style={{ borderColor: '#F0EDE4' }}>
                  <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    <strong style={{ color: '#555' }}>To:</strong> {n.to}
                  </div>
                  <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    <strong style={{ color: '#555' }}>Subject:</strong> {n.subject}
                  </div>
                </div>
              ))}
            </div>

            {/* HPA Reference */}
            <div className="p-5 border bg-white" style={{ borderColor: '#E8E4D8' }}>
              <div className="flex items-center gap-2 mb-3">
                <FileText size={16} style={{ color: '#1A2B6D' }} />
                <h3 className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                  HPA Reference
                </h3>
              </div>
              <p className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C5A55A' }}>
                {form.hpaReference}
              </p>
              <p className="text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                This form is compliant with the Hurlingham Polo Association rules and regulations.
              </p>
            </div>

            {/* Field Count */}
            <div className="p-5 border bg-white" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Form Details
              </h3>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <span style={{ color: '#888' }}>Total Fields</span>
                  <span style={{ color: '#333' }}>{form.fields.length}</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <span style={{ color: '#888' }}>Required Fields</span>
                  <span style={{ color: '#333' }}>{form.fields.filter(f => f.required).length}</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <span style={{ color: '#888' }}>File Uploads</span>
                  <span style={{ color: '#333' }}>{form.fields.filter(f => f.type === 'file').length}</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <span style={{ color: '#888' }}>Conditional Fields</span>
                  <span style={{ color: '#333' }}>{form.fields.filter(f => f.conditionalOn).length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
