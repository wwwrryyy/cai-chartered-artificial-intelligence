import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import ASCIIText from './components/ASCIIText';
import OptionWheel from './components/OptionWheel';

const ROUTES = [
  { name: 'Dashboard', path: '/' },
  { name: 'Upload', path: '/upload' },
  { name: 'Review', path: '/review' },
  { name: 'Deductions', path: '/deductions' }
];

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeIndex = Math.max(ROUTES.findIndex(r => r.path === location.pathname), 0);

  const handleNavigate = (index: number) => {
    navigate(ROUTES[index].path);
  };

  const handleReset = async () => {
    try {
      await fetch('http://localhost:8001/api/reset', { method: 'POST' });
      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="relative min-h-[100dvh] bg-black text-white font-serif selection:bg-white selection:text-black">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] bg-white text-black font-mono text-xs tracking-[2px] px-4 py-2 uppercase"
      >
        Skip to content
      </a>

      {/* Background 3D ASCII Streamline Grid */}
      <ASCIIText />

      {/* Bugatti Signature Top Navigation */}
      <OptionWheel
        items={ROUTES.map(r => r.name)}
        activeIndex={activeIndex}
        onSelect={handleNavigate}
        onReset={handleReset}
      />

      {/* Main Architectural Viewport */}
      <main id="main-content" className="relative z-20 pt-28 pb-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/upload" element={<UploadView />} />
          <Route path="/review" element={<ReviewView />} />
          <Route path="/deductions" element={<DeductionsView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>

      {/* Bugatti Minimalist Engineered Static Bottom Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#262626] bg-black/90 backdrop-blur-md py-4 px-6 md:px-12 text-center select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-6">
          <div className="font-display text-xs md:text-sm tracking-[4px] text-white uppercase">
            C A I &nbsp; · &nbsp; CHARTERED ARTIFICIAL INTELLIGENCE
          </div>
          <div className="font-mono text-[10px] md:text-[11px] tracking-[2px] text-[#666666] uppercase hidden sm:block">
            ENGINEERED FOR BUDGET 2026-27 &nbsp;|&nbsp; LOCAL-FIRST VISION
          </div>
          <div className="font-mono text-[10px] md:text-[11px] tracking-[2px] text-[#999999] uppercase">
            © {new Date().getFullYear()} ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>
    </div>
  );
}

function DashboardView() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-16">
      {/* Editorial Hero Header */}
      <section className="stagger-1 space-y-4 border-b border-[#262626] pb-12 text-center flex flex-col items-center">
        <div className="font-mono text-[11px] tracking-[3px] text-[#999999] uppercase flex items-center justify-center space-x-3">
          <span className="w-1.5 h-1.5 bg-white inline-block" aria-hidden="true"></span>
          <span>TELEMETRY OVERVIEW // FISCAL SPECIFICATION</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[6px] text-white uppercase font-normal leading-none">
          WELCOME
        </h1>
        <p className="font-serif text-[#cccccc] text-lg md:text-xl max-w-[60ch] leading-relaxed text-center">
          Autonomous multimodal financial parsing and deterministic Indian tax calculation calibrated to Budget 2026-27 parameters.
        </p>
      </section>

      {/* Asymmetric Automotive Spec Cells Grid (12-column architectural split) */}
      <section className="stagger-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#262626] bg-[#0d0d0d] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <div className="lg:col-span-5 pt-8 pb-10 px-8 md:px-10 border-b lg:border-b-0 lg:border-r border-[#262626] flex flex-col justify-between min-h-[190px] hover:bg-[#141414]/60 transition-colors">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase">
                TOTAL RECORDED INCOME
              </span>
              <span className="font-mono text-[10px] tracking-[2px] text-[#666666]">01</span>
            </div>
            {loading ? (
              <div className="h-12 w-48 bg-[#1f1f1f] animate-pulse mt-6" aria-label="Loading income" />
            ) : (
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-[2px] mt-6">
                {data?.total_income ? `₹${data.total_income.toLocaleString('en-IN')}` : '₹0'}
              </div>
            )}
            <span className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase mt-3">
              AGGREGATE VERIFIED COMPENSATION
            </span>
          </div>

          <div className="lg:col-span-4 pt-8 pb-10 px-8 md:px-10 border-b lg:border-b-0 lg:border-r border-[#262626] flex flex-col justify-between min-h-[190px] hover:bg-[#141414]/60 transition-colors">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase">
                PROJECTED TAX LIABILITY
              </span>
              <span className="font-mono text-[10px] tracking-[2px] text-[#666666]">02</span>
            </div>
            {loading ? (
              <div className="h-12 w-40 bg-[#1f1f1f] animate-pulse mt-6" aria-label="Loading tax liability" />
            ) : (
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-[2px] mt-6">
                {data?.tax_liability ? `₹${data.tax_liability.toLocaleString('en-IN')}` : '₹0'}
              </div>
            )}
            <span className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase mt-3">
              NET CALCULATED OBLIGATION
            </span>
          </div>

          <div className="lg:col-span-3 pt-8 pb-10 px-8 md:px-10 flex flex-col justify-between min-h-[190px] hover:bg-[#141414]/60 transition-colors">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase">
                DEDUCTIONS FOUND
              </span>
              <span className="font-mono text-[10px] tracking-[2px] text-[#c3d9f3]">03</span>
            </div>
            {loading ? (
              <div className="h-12 w-36 bg-[#1f1f1f] animate-pulse mt-6" aria-label="Loading deductions" />
            ) : (
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-[#c3d9f3] tracking-[2px] mt-6">
                {data?.deductions_found ? `₹${data.deductions_found.toLocaleString('en-IN')}` : '₹0'}
              </div>
            )}
            <span className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase mt-3">
              CHAPTER VI-A EXEMPTIONS
            </span>
          </div>
        </div>
      </section>

      {/* Regime Recommendation Specification */}
      <section className="stagger-3">
        {loading ? (
          <div className="bugatti-surface p-8 md:p-12 space-y-6">
            <div className="h-4 w-48 bg-[#1f1f1f] animate-pulse" />
            <div className="h-10 w-80 bg-[#1f1f1f] animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="h-36 bg-[#141414] border border-[#262626] animate-pulse" />
              <div className="h-36 bg-[#141414] border border-[#262626] animate-pulse" />
            </div>
          </div>
        ) : data?.tax_result?.recommended_regime ? (
          <div className="bugatti-card p-8 md:p-12 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#262626] pb-6 gap-4">
              <div>
                <div className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase mb-1">
                  OPTIMAL DIRECTIVE
                </div>
                <h2 className="font-display text-3xl md:text-4xl tracking-[3px] text-white uppercase font-normal">
                  RECOMMENDED REGIME: <span className="text-[#c3d9f3]">{data.tax_result.recommended_regime}</span>
                </h2>
              </div>
              <div className="text-left md:text-right">
                <span className="font-mono text-[11px] tracking-[2px] text-[#999999] uppercase block mb-1">
                  PROJECTED TAX ADVANTAGE
                </span>
                <span className="font-display text-3xl md:text-4xl text-[#c3d9f3] tracking-[2px]">
                  ₹{data.tax_result.savings?.toLocaleString('en-IN') || 0}
                </span>
              </div>
            </div>

            {/* Dual Regime Spec Sheet */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div
                className={`space-y-4 p-6 md:p-8 bg-[#0d0d0d] border transition-colors ${
                  data.tax_result.recommended_regime?.toLowerCase().includes('old')
                    ? 'border-[#c3d9f3]/50'
                    : 'border-[#262626]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[2px] text-[#999999] uppercase">
                    SPECIFICATION A // OLD REGIME
                  </span>
                  {data.tax_result.recommended_regime?.toLowerCase().includes('old') && (
                    <span className="font-mono text-[10px] tracking-[2px] text-[#c3d9f3] uppercase">
                      OPTIMAL
                    </span>
                  )}
                </div>
                <div className="font-display text-3xl md:text-4xl text-white tracking-[2px]">
                  ₹{data.tax_result.old_regime?.final_tax?.toLocaleString('en-IN') || 0}
                </div>
                <p className="font-serif text-[#999999] text-base max-w-[55ch]">
                  Leverages all eligible Chapter VI-A deductions and HRA exemptions against legacy slab rates.
                </p>
              </div>

              <div
                className={`space-y-4 p-6 md:p-8 bg-[#0d0d0d] border transition-colors ${
                  data.tax_result.recommended_regime?.toLowerCase().includes('new')
                    ? 'border-[#c3d9f3]/50'
                    : 'border-[#262626]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[2px] text-[#999999] uppercase">
                    SPECIFICATION B // NEW REGIME (DEFAULT)
                  </span>
                  {data.tax_result.recommended_regime?.toLowerCase().includes('new') && (
                    <span className="font-mono text-[10px] tracking-[2px] text-[#c3d9f3] uppercase">
                      OPTIMAL
                    </span>
                  )}
                </div>
                <div className="font-display text-3xl md:text-4xl text-white tracking-[2px]">
                  ₹{data.tax_result.new_regime?.final_tax?.toLocaleString('en-IN') || 0}
                </div>
                <p className="font-serif text-[#999999] text-base max-w-[55ch]">
                  Calculated under revised Finance Act 2026 slabs with standard ₹75,000 deduction and Section 87A rebate.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link to="/deductions" className="bugatti-btn">
                INSPECT DEDUCTIONS ↗
              </Link>
              <Link to="/review" className="bugatti-btn-ghost">
                VIEW EXTRACTED LEDGER
              </Link>
            </div>
          </div>
        ) : (
          <div className="bugatti-surface p-12 md:p-20 text-center space-y-6">
            <div className="font-mono text-[11px] tracking-[3px] text-[#666666] uppercase">
              STANDBY STATUS // NO FINANCIAL TELEMETRY INGESTED
            </div>
            <h2 className="font-display text-3xl md:text-4xl tracking-[3px] text-white uppercase font-normal">
              AWAITING DOCUMENT PROFILE
            </h2>
            <p className="font-serif text-[#cccccc] text-lg max-w-[52ch] mx-auto leading-relaxed">
              Provide your Form 16, payslips, or describe your annual compensation structure to generate full tax comparisons.
            </p>
            <div className="pt-4">
              <Link to="/upload" className="bugatti-btn">
                INGEST DOCUMENTS ↗
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

const SAMPLE_STATEMENT =
  'Annual gross salary ₹18,50,000 with basic salary ₹9,25,000 and HRA received ₹3,70,000. Paying monthly rent of ₹32,000 in Bengaluru. Invested ₹1,50,000 in PPF under 80C, ₹50,000 in NPS under 80CCD(1B), and ₹25,000 for medical insurance under 80D.';

function UploadView() {
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [message, setMessage] = useState('');
  const [statusType, setStatusType] = useState<'info' | 'success' | 'error'>('info');
  const [textInput, setTextInput] = useState('');
  const [files, setFiles] = useState<string[]>([]);

  const fetchFiles = () => {
    fetch('http://localhost:8001/api/dashboard')
      .then(res => res.json())
      .then(d => {
        if (d?.files) setFiles(d.files);
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsDragging(false);
    if (!e.target.files || e.target.files.length === 0) return;

    const selectedFiles = Array.from(e.target.files);
    const oversized = selectedFiles.find(f => f.size > 50 * 1024 * 1024);
    if (oversized) {
      setStatusType('error');
      setMessage(`FILE EXCEEDS 50MB LIMIT // ${oversized.name}`);
      return;
    }

    setUploading(true);
    setStatusType('info');
    setMessage('PARSING VISUAL MATRICES VIA GEMMA 3 MULTIMODAL...');
    const formData = new FormData();
    selectedFiles.forEach(f => formData.append('files', f));

    try {
      const res = await fetch('http://localhost:8001/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || `HTTP ${res.status}`);
      setStatusType('success');
      setMessage(`EXTRACTION COMPLETE // ${data.deductions_count || 0} DEDUCTION ENTITIES IDENTIFIED`);
      fetchFiles();
    } catch (err) {
      console.error(err);
      setStatusType('error');
      setMessage('INGESTION ERROR // VERIFY BACKEND CONNECTIVITY ON PORT 8001');
    } finally {
      setUploading(false);
    }
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim()) return;
    setUploading(true);
    setStatusType('info');
    setMessage('INTERPRETING FISCAL STATEMENT...');

    const file = new File([textInput], 'statement.txt', { type: 'text/plain' });
    const formData = new FormData();
    formData.append('files', file);

    try {
      const res = await fetch('http://localhost:8001/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || `HTTP ${res.status}`);
      setStatusType('success');
      setMessage(`PARSING COMPLETE // ${data.deductions_count || 0} DEDUCTION ENTITIES IDENTIFIED`);
      setTextInput('');
      fetchFiles();
    } catch (err) {
      console.error(err);
      setStatusType('error');
      setMessage('ANALYSIS ERROR // VERIFY BACKEND CONNECTIVITY ON PORT 8001');
    } finally {
      setUploading(false);
    }
  };

  const statusColor =
    statusType === 'error'
      ? 'text-[#d4a017]'
      : statusType === 'success'
      ? 'text-[#5fa657]'
      : 'text-[#c3d9f3]';

  return (
    <div className="space-y-16">
      {/* Editorial Header */}
      <section className="stagger-1 space-y-4 border-b border-[#262626] pb-12 text-center flex flex-col items-center">
        <div className="font-mono text-[11px] tracking-[3px] text-[#999999] uppercase flex items-center justify-center space-x-3">
          <span className="w-1.5 h-1.5 bg-white inline-block" aria-hidden="true"></span>
          <span>INGESTION PROTOCOL // MULTIMODAL EXTRACTION</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[6px] text-white uppercase font-normal leading-none">
          UPLOAD
        </h1>
        <p className="font-serif text-[#cccccc] text-lg md:text-xl max-w-[60ch] leading-relaxed text-center">
          Provide primary financial instruments. Multimodal vision models decompose unstructured tabular PDFs and images into structured fiscal schemas.
        </p>
      </section>

      {/* Ingestion Matrix (Dual Column with Aligned Baselines) */}
      <section className="stagger-2 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* Dropzone Card */}
        <div className="bugatti-surface pt-8 pb-10 px-8 md:px-12 relative flex flex-col justify-between min-h-[460px]">
          <div>
            <div className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase mb-4">
              01 // MULTIMODAL DOCUMENT DROPZONE
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-white tracking-[2px] uppercase font-normal mb-2">
              FORM 16 & PROOFS
            </h2>
            <p className="font-serif text-[#999999] text-base max-w-[48ch]">
              Supported formats: PDF, JPG, PNG up to 50MB. Local privacy preserved.
            </p>
          </div>

          <div
            onDragOver={e => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={() => setIsDragging(false)}
            className={`relative border border-dashed transition-all duration-200 p-8 text-center flex flex-col items-center justify-center my-6 min-h-[180px] group cursor-pointer ${
              isDragging
                ? 'border-white bg-white/[0.04]'
                : 'border-[#3a3a3a] hover:border-white bg-black/40'
            }`}
          >
            <input
              type="file"
              aria-label="Upload Form 16 or investment proof documents"
              accept=".pdf,.jpg,.jpeg,.png,.txt"
              multiple
              onChange={handleFileChange}
              disabled={uploading}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="font-mono text-xs tracking-[2px] text-white uppercase mb-2">
              {uploading
                ? 'PROCESSING MATRICES...'
                : isDragging
                ? 'RELEASE TO INGEST FILES'
                : 'SELECT OR DROP FILES'}
            </div>
            <div className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase">
              PDF · PNG · JPG (MAX 50MB)
            </div>
          </div>

          <div className="min-h-[44px] flex flex-col justify-end">
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`font-mono text-xs tracking-[1.5px] uppercase py-2 border-t border-[#262626] ${statusColor}`}
              >
                {message}
              </div>
            )}

            {files.length > 0 && (
              <div className="pt-4 border-t border-[#262626] space-y-2">
                <div className="font-mono text-[10px] tracking-[2px] text-[#666666] uppercase">
                  RECORDED INSTRUMENTS ({files.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {files.map((f, i) => (
                    <span key={i} className="font-mono text-xs text-white border border-[#262626] px-3 py-1 bg-black">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Plain Text Statement Card */}
        <div className="bugatti-surface pt-8 pb-10 px-8 md:px-12 flex flex-col justify-between min-h-[460px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[11px] tracking-[2.5px] text-[#999999] uppercase">
                02 // UNSTRUCTURED NARRATIVE INGEST
              </span>
              <button
                type="button"
                onClick={() => setTextInput(SAMPLE_STATEMENT)}
                className="font-mono text-[10px] tracking-[2px] text-[#c3d9f3] hover:text-white uppercase cursor-pointer transition-colors"
              >
                LOAD SAMPLE PROFILE
              </button>
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-white tracking-[2px] uppercase font-normal mb-2">
              PLAIN TEXT STATEMENT
            </h2>
            <p className="font-serif text-[#999999] text-base max-w-[48ch]">
              Alternatively, state your annual compensation, monthly rent, and investment allocations in natural language.
            </p>
          </div>

          <div className="my-6 flex-1 flex flex-col">
            <label htmlFor="fiscal-statement" className="sr-only">
              Plain language financial statement
            </label>
            <textarea
              id="fiscal-statement"
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              disabled={uploading}
              placeholder="e.g. Annual CTC ₹18 Lakhs. Basic salary ₹9 Lakhs. Monthly rent paid in Bangalore ₹28,000. Invested ₹1.5L in PPF and ₹50k in NPS under 80CCD(1B)..."
              rows={5}
              className="w-full flex-1 bg-black border border-[#262626] focus:border-white outline-none p-4 text-white font-serif text-base placeholder-[#666666] resize-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-between gap-4 min-h-[44px]">
            <Link
              to="/"
              className="font-mono text-[11px] tracking-[2px] text-[#999999] hover:text-white uppercase transition-colors"
            >
              ← DASHBOARD
            </Link>
            <button
              type="button"
              onClick={handleTextSubmit}
              disabled={uploading || !textInput.trim()}
              className="bugatti-btn"
            >
              {uploading ? 'ANALYZING...' : 'EXECUTE REASONING ↗'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ReviewView() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const profile = data?.profile;

  return (
    <div className="space-y-16">
      {/* Editorial Header */}
      <section className="stagger-1 space-y-4 border-b border-[#262626] pb-12 text-center flex flex-col items-center">
        <div className="font-mono text-[11px] tracking-[3px] text-[#999999] uppercase flex items-center justify-center space-x-3">
          <span className="w-1.5 h-1.5 bg-white inline-block" aria-hidden="true"></span>
          <span>RECONCILIATION // VERIFIED PROFILE</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[6px] text-white uppercase font-normal leading-none">
          REVIEW
        </h1>
        <p className="font-serif text-[#cccccc] text-lg md:text-xl max-w-[60ch] leading-relaxed text-center">
          Itemized ledger extracted by vision models from source documents. Review base figures before deduction computation.
        </p>
      </section>

      {/* Technical Spec Sheet Table */}
      <section className="stagger-2 bugatti-surface">
        <div className="border-b border-[#262626] p-6 flex justify-between items-center">
          <span className="font-mono text-xs tracking-[2px] text-white uppercase">
            PRIMARY COMPENSATION METRICS
          </span>
          <span className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase">
            INR SPECIFICATION
          </span>
        </div>

        {loading ? (
          <div className="divide-y divide-[#262626]">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="p-6 md:p-8 flex items-center justify-between">
                <div className="h-4 w-56 bg-[#1f1f1f] animate-pulse" />
                <div className="h-8 w-32 bg-[#1f1f1f] animate-pulse" />
              </div>
            ))}
          </div>
        ) : profile ? (
          <div className="divide-y divide-[#262626]">
            {[
              { label: 'ANNUAL GROSS COMPENSATION', value: profile.annual_income },
              { label: 'BASIC SALARY COMPONENT', value: profile.basic_salary },
              { label: 'HOUSE RENT ALLOWANCE (HRA) CREDITED', value: profile.hra_received },
              { label: 'ANNUAL RENT EXPENDITURE INCURRED', value: profile.rent_paid }
            ].map(row => (
              <div key={row.label} className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-[#141414] transition-colors">
                <span className="font-mono text-xs tracking-[2px] text-[#999999] uppercase">
                  {row.label}
                </span>
                <span className="font-display text-2xl md:text-3xl text-white tracking-[2px]">
                  {row.value ? `₹${row.value.toLocaleString('en-IN')}` : '₹0'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-16 text-center space-y-6">
            <div className="font-mono text-xs tracking-[2px] text-[#666666] uppercase">
              NO EXTRACTED PROFILE RECORDED IN CURRENT SESSION
            </div>
            <p className="font-serif text-[#cccccc] text-base max-w-[46ch] mx-auto">
              Upload your Form 16 or enter a compensation statement to populate your verified financial ledger.
            </p>
            <div className="pt-2">
              <Link to="/upload" className="bugatti-btn">
                INGEST DOCUMENTS ↗
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Investments Spec Grid */}
      {profile?.investments && Object.keys(profile.investments).length > 0 && (
        <section className="stagger-3 bugatti-surface">
          <div className="border-b border-[#262626] p-6 flex justify-between items-center">
            <span className="font-mono text-xs tracking-[2px] text-white uppercase">
              REGISTERED ASSET & INVESTMENT ALLOCATIONS
            </span>
            <span className="font-mono text-[10px] tracking-[1.5px] text-[#666666] uppercase">
              DECLARED PROOFS
            </span>
          </div>

          <div className="divide-y divide-[#262626]">
            {Object.entries(profile.investments).map(([instrument, amount]: any) => (
              <div key={instrument} className="p-6 md:p-8 flex justify-between items-center hover:bg-[#141414] transition-colors">
                <span className="font-mono text-xs tracking-[2px] text-white uppercase">
                  {instrument}
                </span>
                <span className="font-display text-2xl text-white tracking-[2px]">
                  ₹{Number(amount).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function DeductionsView() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const deductions = data?.deductions || [];

  return (
    <div className="space-y-16">
      {/* Editorial Header */}
      <section className="stagger-1 space-y-4 border-b border-[#262626] pb-12 text-center flex flex-col items-center">
        <div className="font-mono text-[11px] tracking-[3px] text-[#999999] uppercase flex items-center justify-center space-x-3">
          <span className="w-1.5 h-1.5 bg-white inline-block" aria-hidden="true"></span>
          <span>DEDUCTION MATRIX // TAX SAVINGS INVENTORY</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[6px] text-white uppercase font-normal leading-none">
          DEDUCTIONS
        </h1>
        <p className="font-serif text-[#cccccc] text-lg md:text-xl max-w-[60ch] leading-relaxed text-center">
          Autonomous discovery of eligible allowances and Chapter VI-A exemptions identified across your financial disclosures.
        </p>
      </section>

      {/* Deduction Cards List */}
      <section className="stagger-2 space-y-6">
        {loading ? (
          <div className="space-y-6">
            {[1, 2].map(n => (
              <div key={n} className="bugatti-card p-8 md:p-10 space-y-6">
                <div className="h-8 w-48 bg-[#1f1f1f] animate-pulse" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="h-12 bg-[#1f1f1f] animate-pulse" />
                  <div className="h-12 bg-[#1f1f1f] animate-pulse" />
                  <div className="h-12 bg-[#1f1f1f] animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : deductions.length > 0 ? (
          deductions.map((d: any, index: number) => (
            <article key={index} className="bugatti-card pt-8 pb-10 px-8 md:px-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#262626] pb-4 gap-2">
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-xs text-[#666666]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-3xl text-white tracking-[2px] uppercase font-normal">
                    SECTION {d.section}
                  </h2>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="font-mono text-[10px] tracking-[2px] text-[#999999] uppercase">
                    CONFIDENCE:
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-[2px] uppercase ${
                      d.confidence === 'high' ? 'text-[#5fa657]' : 'text-[#d4a017]'
                    }`}
                  >
                    {d.confidence || 'VERIFIED'}
                  </span>
                </div>
              </div>

              {/* 3-Column Spec Data */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                <div>
                  <span className="font-mono text-[10px] tracking-[2px] text-[#999999] uppercase block mb-1">
                    ELIGIBLE CEILING
                  </span>
                  <span className="font-display text-2xl md:text-3xl text-white tracking-[1.5px]">
                    ₹{d.eligible_amount?.toLocaleString('en-IN') || 0}
                  </span>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-[2px] text-[#999999] uppercase block mb-1">
                    CLAIMED AMOUNT
                  </span>
                  <span className="font-display text-2xl md:text-3xl text-white tracking-[1.5px]">
                    ₹{d.claimed_amount?.toLocaleString('en-IN') || 0}
                  </span>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-[2px] text-[#999999] uppercase block mb-1">
                    STATUS DISPOSITION
                  </span>
                  <span className="font-mono text-sm tracking-[1.5px] text-[#c3d9f3] uppercase block mt-1">
                    {d.status || 'ELIGIBLE'}
                  </span>
                </div>
              </div>

              {d.reasoning && (
                <div className="border-t border-[#262626] pt-4">
                  <p className="font-serif text-[#cccccc] text-base leading-relaxed italic max-w-[65ch]">
                    "{d.reasoning}"
                  </p>
                </div>
              )}
            </article>
          ))
        ) : (
          <div className="bugatti-surface p-16 text-center space-y-6">
            <div className="font-mono text-[11px] tracking-[3px] text-[#666666] uppercase">
              STANDBY // NO DEDUCTIONS DISCOVERED
            </div>
            <p className="font-serif text-[#cccccc] text-lg max-w-[48ch] mx-auto">
              Upload your Form 16 or investment declarations in the Upload module to run the deduction discovery engine.
            </p>
            <div className="pt-2">
              <Link to="/upload" className="bugatti-btn">
                GO TO UPLOAD ↗
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function NotFoundView() {
  return (
    <div className="animate-fade-in py-20 text-center space-y-8 border border-[#262626] bg-[#0d0d0d] p-12 md:p-20">
      <div className="font-mono text-[11px] tracking-[3px] text-[#d4a017] uppercase">
        TELEMETRY FAULT // ROUTE 404
      </div>
      <h1 className="font-display text-5xl md:text-7xl tracking-[6px] text-white uppercase font-normal">
        COORDINATE NOT FOUND
      </h1>
      <p className="font-serif text-[#cccccc] text-lg max-w-[46ch] mx-auto">
        The requested specification path does not exist within the Chartered AI navigation matrix.
      </p>
      <div className="pt-4">
        <Link to="/" className="bugatti-btn">
          RETURN TO DASHBOARD ↗
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const [isResetting, setIsResetting] = useState(true);

  useEffect(() => {
    // Initial handshake
    fetch('http://localhost:8001/api/reset', { method: 'POST' })
      .catch(console.error)
      .finally(() => setIsResetting(false));
  }, []);

  if (isResetting) {
    return (
      <div className="bg-black min-h-[100dvh] text-white font-mono flex flex-col items-center justify-center space-y-4 select-none">
        <span className="w-2 h-2 bg-white animate-ping mb-2"></span>
        <div className="font-display text-xl tracking-[6px] text-white uppercase">
          C H A R T E R E D &nbsp; A I
        </div>
        <div className="text-[11px] tracking-[3px] text-[#666666] uppercase">
          INITIALIZING TELEMETRY SYSTEM · BUDGET 2026-27 SPEC
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Layout />
    </Router>
  );
}
