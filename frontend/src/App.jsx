import { useState } from 'react'
import './App.css'

const roles = [
  {
    id: 'doctor',
    title: 'Doctor',
    description: 'Manage appointments, patient records and prescriptions.',
    icon: '✚',
    color: 'blue',
  },
  {
    id: 'receptionist',
    title: 'Receptionist',
    description: 'Manage bookings, patient registration and clinic operations.',
    icon: '▦',
    color: 'teal',
  },
  {
    id: 'patient',
    title: 'Patient',
    description: 'Book appointments and access your medical records.',
    icon: '♡',
    color: 'purple',
  },
]

function App() {
  const [selectedRole, setSelectedRole] = useState(null)

  return (
    <div className="min-h-screen bg-[#f6f9fc] text-slate-800">

      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
              M
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                MediDesk
              </h1>
              <p className="text-xs tracking-wide text-slate-500">
                HEALTHCARE MANAGEMENT
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-blue-600">
              Home
            </a>
            <a href="#services" className="transition hover:text-blue-600">
              Services
            </a>
            <a href="#portals" className="transition hover:text-blue-600">
              Login Portals
            </a>
          </div>

          <a
            href="#portals"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started
          </a>

        </div>
      </nav>

      {/* Hero Section */}
      <main id="home">

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600"></span>
              Smarter Healthcare Management
            </div>

            <h2 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Healthcare
              <span className="block text-blue-600">
                Management,
              </span>
              Simplified.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-500">
              One centralized platform connecting doctors, receptionists
              and patients. Manage appointments, medical records and
              clinic operations with ease.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#portals"
                className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Access Your Portal →
              </a>

              <a
                href="#services"
                className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-200 pt-8">
              <div>
                <p className="text-2xl font-bold text-slate-900">3</p>
                <p className="mt-1 text-sm text-slate-500">User Portals</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-slate-900">24/7</p>
                <p className="mt-1 text-sm text-slate-500">Platform Access</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-slate-900">1</p>
                <p className="mt-1 text-sm text-slate-500">Unified Platform</p>
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-200 opacity-40 blur-3xl"></div>
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-teal-200 opacity-50 blur-3xl"></div>

            <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/70">

              <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                <div>
                  <p className="text-sm text-slate-500">Welcome to</p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    MediDesk
                  </h3>
                </div>

                <div className="rounded-xl bg-blue-50 px-4 py-3 text-2xl text-blue-600">
                  ✚
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">

                <div className="rounded-2xl bg-blue-50 p-5">
                  <div className="text-2xl text-blue-600">▦</div>
                  <p className="mt-4 text-2xl font-bold text-slate-900">Appointments</p>
                  <p className="mt-1 text-sm text-slate-500">Smart scheduling</p>
                </div>

                <div className="rounded-2xl bg-teal-50 p-5">
                  <div className="text-2xl text-teal-600">♡</div>
                  <p className="mt-4 text-2xl font-bold text-slate-900">Patients</p>
                  <p className="mt-1 text-sm text-slate-500">Patient management</p>
                </div>

                <div className="rounded-2xl bg-purple-50 p-5">
                  <div className="text-2xl text-purple-600">✎</div>
                  <p className="mt-4 text-2xl font-bold text-slate-900">Prescriptions</p>
                  <p className="mt-1 text-sm text-slate-500">Digital records</p>
                </div>

                <div className="rounded-2xl bg-orange-50 p-5">
                  <div className="text-2xl text-orange-600">⌁</div>
                  <p className="mt-4 text-2xl font-bold text-slate-900">Management</p>
                  <p className="mt-1 text-sm text-slate-500">Clinic operations</p>
                </div>

              </div>

              <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
                <p className="text-sm text-slate-300">
                  One Platform. Complete Healthcare Management.
                </p>
                <p className="mt-2 text-xl font-semibold">
                  Everything connected.
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Login Portals */}
        <section id="portals" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">

            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-semibold uppercase tracking-widest text-blue-600">
                Login Portals
              </p>

              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                Choose Your Portal
              </h2>

              <p className="mt-5 leading-7 text-slate-500">
                Access your dedicated workspace through one unified
                healthcare management platform.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">

              {roles.map((role) => (
                <div
                  key={role.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-600">
                    {role.icon}
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-900">
                    {role.title}
                  </h3>

                  <p className="mt-3 min-h-16 leading-7 text-slate-500">
                    {role.description}
                  </p>

                  <button
                    onClick={() => setSelectedRole(role)}
                    className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
                  >
                    Login as {role.title} →
                  </button>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* Features */}
        <section id="services" className="bg-[#f6f9fc] py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">

            <p className="font-semibold uppercase tracking-widest text-blue-600">
              Our Platform
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Everything in One Place
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-500">
              A connected system designed to simplify everyday healthcare
              administration and improve the clinic experience.
            </p>

          </div>
        </section>

      </main>

      {/* Login Prototype Message */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">

            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                {selectedRole.title} Portal
              </h3>

              <button
                onClick={() => setSelectedRole(null)}
                className="text-2xl text-slate-400 hover:text-slate-900"
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <p className="mt-4 leading-7 text-slate-500">
              The {selectedRole.title.toLowerCase()} login portal will be
              connected to our secure authentication system in a later
              development stage.
            </p>

            <button
              onClick={() => setSelectedRole(null)}
              className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white hover:bg-blue-700"
            >
              Got it
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">

          <div className="text-lg font-bold text-slate-900">
            MediDesk<span className="text-blue-600">.</span>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 MediDesk. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            One Platform. Complete Healthcare Management.
          </p>

        </div>
      </footer>

    </div>
  )
}

export default App