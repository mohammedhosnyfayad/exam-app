import React from 'react'

export default function LeftContent() {
  return (
          <div
        className="relative hidden w-1/2 flex-col justify-center overflow-hidden px-14 md:flex"
        style={{
          background:
            "radial-gradient(circle at 85% 40%, #bfdbfe 0%, rgba(191,219,254,0) 45%), radial-gradient(circle at 20% 95%, #bfdbfe 0%, rgba(191,219,254,0) 40%), linear-gradient(180deg, #f8fbff 0%, #eef5ff 100%)",
        }}
      >
        <div className="absolute left-14 top-16 flex items-center gap-2 text-blue-600">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" />
          </svg>
          <span className="text-xs font-medium">Exam App</span>
        </div>

        <h1 className="mb-8 max-w-xs text-base font-inter font-bold leading-snug text-slate-900">
          Empower your learning journey with our smart exam platform.
        </h1>

        <ul className="space-y-6">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-blue-400 bg-white text-blue-600">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <div>
              <h3 className="text-xs font-semibold text-blue-600">Tailored Diplomas</h3>
              <p className="mt-1 max-w-[210px] text-[10px] leading-relaxed text-slate-600">
                Choose from specialized tracks like Frontend, Backend, and Mobile Development.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-blue-400 bg-white text-blue-600">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="5" width="16" height="14" rx="2" />
                <path d="M9 10h6M9 14h4" />
              </svg>
            </span>
            <div>
              <h3 className="text-xs font-semibold text-blue-600">Focused Exams</h3>
              <p className="mt-1 max-w-[210px] text-[10px] leading-relaxed text-slate-600">
                Access topic-specific tests including HTML, CSS, JavaScript, and more.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-blue-400 bg-white text-blue-600">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="8" width="18" height="8" rx="2" />
                <path d="M7 12h.01M11 12h.01M15 12h.01" />
              </svg>
            </span>
            <div>
              <h3 className="text-xs font-semibold text-blue-600">Smart Multi-Step Forms</h3>
              <p className="mt-1 max-w-[210px] text-[10px] leading-relaxed text-slate-600">
                Choose from specialized tracks like Frontend, Backend, and Mobile Development.
              </p>
            </div>
          </li>
        </ul>
      </div>

  )
}
