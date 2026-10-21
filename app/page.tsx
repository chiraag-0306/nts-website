"use client";

import { useState, type FormEvent } from "react";



type ProductIconName = "drives" | "automation" | "switchgear" | "motors" | "sensors" | "spares";

function ProductIcon({ name }: { name: ProductIconName }) {
  const paths = {
    drives: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
    automation: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8M8 12h8M8 16h4M12 2v2M12 20v2M2 12h2M20 12h2" /></>,
    switchgear: <><path d="M12 2v6M12 16v6M4.9 4.9l4.2 4.2M14.9 14.9l4.2 4.2M2 12h6M16 12h6" /><circle cx="12" cy="12" r="4" /></>,
    motors: <><path d="M5 7h10a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H5zM5 7v10M2 10v4M19 9v6M22 9v6" /><path d="M9 10v4M12 10v4" /></>,
    sensors: <><path d="M12 3a9 9 0 1 0 9 9" /><path d="M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1" /><path d="M21 3v6h-6" /></>,
    spares: <><path d="m14.7 6.3 3-3a4 4 0 0 0 5 5l-3 3-8.5 8.5a2.1 2.1 0 0 1-3-3z" /><path d="m5 5 4 4M3 3l4 4" /></>,
  };

  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
}

export default function Home() {
    const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formMessageType, setFormMessageType] =
    useState<"success" | "error" | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    setIsSubmitting(true);
    setFormMessage("");
    setFormMessageType(null);

    const formData = new FormData(form);

    const inquiry = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      requirement: String(formData.get("requirement") ?? "").trim(),
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/inquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(inquiry),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setFormMessage(
        "Thank you! Your enquiry has been submitted successfully."
      );
      setFormMessageType("success");
      form.reset();
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setFormMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };
  const products = [
    {
      icon: "drives" as const,
      title: "Drives & Motion Control",
      items: [
        "AC Drives (VFD) – Complete Range",
        "DC Drives",
      ],
    },
    {
      icon: "automation" as const,
      title: "Automation Systems",
      items: [
        "Distributed Control Systems (DCS)",
        "Programmable Logic Controllers (PLC)",
        "SCADA and HMI (Human Machine Interface)",
      ],
    },
    {
      icon: "switchgear" as const,
      title: "Switchgear & Electrical Components",
      items: [
        "ACB, MCCB, MCB, SFU",
        "MPCB",
        "Contactors & Overload Relays (Electronic / Thermal)",
        "Soft Starters",
        "Manual / Motorized Changeover Switches / ATS",
        "Pilot Devices: Push Buttons, LEDs, Timers",
        "Safety Product Range",
        "Arc Fault Detection Devices",
        "Surge Protection Devices (SPD) - OVR QuickSafe",
        "Single Function and Multi-function Meters",
        "SMPS / Power Supplies – DIN & Panel Mount",
        "LV products for Renewable & BESS applications",
      ],
    },
    {
      icon: "motors" as const,
      title: "Motors & Panels",
      items: [
        "LT Induction Motors (IE-2, IE-3, IE-4, IE-5)",
        "PCC Panels",
        "MCC Panels",
        "Drive Panels",
        "PLC Panels",
      ],
    },
    {
      icon: "sensors" as const,
      title: "Field Instruments & Sensors",
      items: [
        "Flow Meters (Magnetic & Mass)",
        "I/P Converters",
        "Level Transmitters & Indicators",
        "Pressure Transmitters & Indicators",
        "Temperature Transmitters & Indicators",
      ],
    },
    {
      icon: "spares" as const,
      title: "Spare Parts & Miscellaneous",
      items: [
        "Electrical spare items",
        "Instrumentation spare items",
      ],
    },
  ];

  const industries = [
    "Manufacturing & Machine OEMs",
    "Power & Energy",
    "Distilleries & Ethanol Plants",
    "Water & Wastewater",
    "Pharmaceutical Industries",
    "FMCG & Process Industries",
    "Textile",
    "Sugar",
    "HVAC",
  ];

  const services = [
    "Design & Engineering",
    "Procurement",
    "Manufacturing",
    "Supply",
    "Erection",
    "Testing",
    "Commissioning",
    "Annual Maintenance",
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-white/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" className="flex items-center gap-3">
            <img
  src="/thumbnailbgless.png"
  alt="Naini Tech Solutions"
  className="h-12 w-auto object-contain"
/>

            <div>
              <div className="text-lg font-bold tracking-tight">
                Naini Tech Solutions
              </div>
              <div className="text-xs font-medium text-nts-green">
                Automation • Drives • Electrical
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="transition hover:text-nts-green">
              Home
            </a>
            <a href="#products" className="transition hover:text-nts-green">
              Products
            </a>
            <a href="#industries" className="transition hover:text-nts-green">
              Industries
            </a>
            <a href="#services" className="transition hover:text-nts-green">
              Services
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-nts-green px-5 py-2.5 text-white transition hover:bg-nts-dark-green"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </header>


{/* ================= HERO ================= */}
<section
  id="home"
  className="relative overflow-hidden bg-nts-deep text-white"
>
  {/* Subtle technical background */}
  <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
  </div>

  <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">

    {/* ================= LEFT CONTENT ================= */}
    <div>
      <div className="mb-7 inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-gray-300">
        <span className="mr-2 h-2 w-2 rounded-full bg-nts-green" />
        Authorised Channel Partner of ABB
      </div>

      <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
        Industrial Automation.
        <br />
        <span className="text-[#8FB9AA]">
          Engineered for Performance.
        </span>
      </h1>

      <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
        Naini Tech Solutions delivers industrial automation,
        drives, electrical systems, instrumentation and engineering
        solutions for modern process industries.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#products"
          className="rounded-lg bg-white px-6 py-3.5 font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-gray-200"
        >
          Explore Products
        </a>

        <a
          href="#contact"
          className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
        >
          Talk to Our Team
        </a>
      </div>

      {/* Small credibility line */}
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-gray-500">
        <span>Automation</span>
        <span>Drives & Motion</span>
        <span>Electrical</span>
        <span>Instrumentation</span>
      </div>
    </div>

    {/* ================= HERO VISUAL ================= */}
    <div className="hidden lg:block">
      <div className="relative mx-auto aspect-square max-w-xl">

        {/* Outer technical frame */}
        <div className="absolute inset-8 rounded-[2rem] border border-white/10" />

        {/* Inner frame */}
        <div className="absolute inset-20 rounded-[1.5rem] border border-white/10 bg-white/[0.025]" />

        {/* Top right information card */}
        <div className="absolute right-0 top-10 w-52 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md">
          <div className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Capability
          </div>

          <div className="mt-3 text-xl font-bold">
            Automation
          </div>

          <div className="mt-1 text-sm text-gray-400">
            Systems & Solutions
          </div>
        </div>

        {/* Bottom left information card */}
        <div className="absolute bottom-10 left-0 w-52 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md">
          <div className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Partnership
          </div>

          <div className="mt-3 text-xl font-bold">
            ABB
          </div>

          <div className="mt-1 text-sm text-gray-400">
            Channel Partner
          </div>
        </div>

        {/* Center NTS mark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] shadow-2xl">

            {/* Ring */}
            <div className="absolute inset-5 rounded-full border border-white/10" />

            <div className="relative text-center">
              <div className="text-6xl font-bold tracking-tight">
                NTS
              </div>

              <div className="mt-2 text-[10px] font-semibold tracking-[0.4em] text-gray-500">
                INDUSTRIAL
              </div>
            </div>
          </div>
        </div>

        {/* Technical corner markers */}
        <div className="absolute left-14 top-14 h-3 w-3 border-l border-t border-white/30" />
        <div className="absolute right-14 top-14 h-3 w-3 border-r border-t border-white/30" />
        <div className="absolute bottom-14 left-14 h-3 w-3 border-b border-l border-white/30" />
        <div className="absolute bottom-14 right-14 h-3 w-3 border-b border-r border-white/30" />

      </div>
    </div>

  </div>
</section>


      {/* ================= ABB SECTION ================= */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 text-center md:flex-row md:text-left">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Technology Partnership
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Authorised Channel Partner of ABB
            </h2>

            <p className="mt-2 max-w-2xl text-gray-600">
              We supply and support a comprehensive range of ABB products
              for industrial automation and electrical applications.
            </p>
          </div>

          <div className="rounded-xl border border-gray-300 bg-white px-8 py-5 text-3xl font-bold tracking-tight shadow-sm">
            ABB
          </div>

        </div>
      </section>


      {/* ================= PRODUCTS ================= */}
<section id="products" className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6">

    {/* Section Header */}
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
        Our Products
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
        Complete Industrial
        <br />
        <span className="text-gray-400">
          Automation Solutions
        </span>
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
        As an authorised Channel Partner of ABB, Naini Tech Solutions
        supplies and supports a comprehensive range of ABB products
        for industrial automation and electrical applications.
      </p>
    </div>


    {/* Product Cards */}
    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

      {products.map((product, index) => (
        <div
          key={product.title}
          className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-2xl"
        >

          {/* Card Number */}
          <div className="absolute right-6 top-5 text-xs font-semibold tracking-widest text-gray-300">
            {String(index + 1).padStart(2, "0")}
          </div>


          {/* Icon */}
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-900 transition-all duration-300 group-hover:bg-black group-hover:text-white">
            <ProductIcon name={product.icon} />
          </div>


          {/* Title */}
          <h3 className="mt-7 max-w-[85%] text-xl font-bold leading-7 text-gray-950">
            {product.title}
          </h3>


          {/* Divider */}
          <div className="mt-5 h-px w-full bg-gray-100 transition-colors duration-300 group-hover:bg-gray-300" />


          {/* Products */}
          <ul className="mt-5 space-y-3.5">
            {product.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
              >
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900 transition-transform duration-300 group-hover:scale-125" />

                <span>
                  {item}
                </span>
              </li>
            ))}
          </ul>


          {/* Bottom Accent */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-black transition-all duration-300 group-hover:w-full" />

        </div>
      ))}

    </div>

  </div>
</section>


{/* ================= INDUSTRIES ================= */}
<section
  id="industries"
  className="bg-gray-50 py-24"
>
  <div className="mx-auto max-w-7xl px-6">

    <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

      {/* Left Content */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Industries We Serve
        </p>

        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Built for demanding
          <br />
          <span className="text-gray-400">
            industrial environments.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
          Our products and engineering capabilities support
          customers across a wide range of industries and
          process applications.
        </p>

        <div className="mt-8 h-px w-24 bg-black" />

        <p className="mt-6 max-w-xl text-sm leading-6 text-gray-500">
          From manufacturing and energy to water treatment,
          pharmaceuticals and process industries, we provide
          reliable automation, electrical and instrumentation
          solutions for demanding applications.
        </p>
      </div>

      {/* Industry Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {industries.map((industry, index) => (
          <div
            key={industry}
            className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-lg"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-gray-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="font-medium text-gray-800 transition-colors group-hover:text-black">
                {industry}
              </span>
            </div>

            <span className="text-gray-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-black">
              →
            </span>
          </div>
        ))}

      </div>

    </div>

  </div>
</section>


      {/* ================= SERVICES ================= */}
<section
  id="services"
  className="bg-nts-deep py-24 text-white"
>
  <div className="mx-auto max-w-7xl px-6">

    {/* Section Header */}
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
        Our Services
      </p>

      <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Engineering solutions
        <br />
        <span className="text-gray-500">
          from concept to commissioning.
        </span>
      </h2>

      <p className="mt-6 text-lg leading-8 text-gray-400">
        We support industrial projects across the complete lifecycle —
        from design and engineering through procurement, manufacturing,
        installation, commissioning and maintenance.
      </p>
    </div>


    {/* Service Process */}
    <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">

      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          01
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Design & Engineering
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Engineering and design support for automation,
          electrical and instrumentation applications.
        </p>
      </div>


      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          02
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Procurement & Supply
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Procurement and supply of automation, drives,
          electrical and process instrumentation products.
        </p>
      </div>


      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          03
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Manufacturing
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Manufacturing and assembly of industrial panels
          and automation systems for process applications.
        </p>
      </div>


      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          04
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Erection & Installation
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          On-site erection and installation support for
          industrial automation and electrical systems.
        </p>
      </div>


      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          05
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Testing & Commissioning
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Testing, commissioning and start-up support for
          automation and process control systems.
        </p>
      </div>


      <div className="group bg-nts-deep p-8 transition duration-300 hover:bg-white/[0.04]">
        <p className="text-sm font-semibold text-gray-500">
          06
        </p>

        <h3 className="mt-8 text-xl font-bold">
          Repair, Services & AMC
        </h3>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Repair services, technical support and annual
          maintenance contracts for industrial systems.
        </p>
      </div>

    </div>


    {/* Applications */}
    <div className="mt-20 border-t border-white/10 pt-12">

      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
        Key Applications
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-5 transition hover:border-white/30 hover:bg-white/[0.08]">
          <p className="font-medium">
            Energy Management Systems
          </p>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-5 transition hover:border-white/30 hover:bg-white/[0.08]">
          <p className="font-medium">
            Process Line Automation
          </p>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-5 transition hover:border-white/30 hover:bg-white/[0.08]">
          <p className="font-medium">
            Boiler & Crane Automation
          </p>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-5 transition hover:border-white/30 hover:bg-white/[0.08]">
          <p className="font-medium">
            ETP / STP / WTP / DM Water
          </p>
        </div>

      </div>
      <div className="mt-16 h-px w-full bg-white/10" />
      

    </div>

  </div>
</section>


      {/* ================= CONTACT ================= */}
<section
  id="contact"
  className="bg-nts-deep py-24 text-white"
>
  <div className="mx-auto max-w-7xl px-6">

    <div className="grid gap-16 lg:grid-cols-2 lg:items-start">

      {/* Left Content */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Get In Touch
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Let's build something
          <br />
          <span className="text-gray-500">
            better together.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
          Have a requirement for automation, drives, electrical
          systems or process instrumentation? Talk to our team
          about your next industrial project.
        </p>

        <div className="mt-12 space-y-8">

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Company
            </p>

            <p className="mt-2 text-xl font-semibold text-white">
              Naini Tech Solutions
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Expertise
            </p>

            <p className="mt-2 text-gray-300">
              Automation • Drives • Electrical • Instrumentation
            </p>
          </div>

        </div>
    </div>


      {/* Contact Form */}
      <div className="rounded-2xl border border-white/10 bg-white p-8 text-black shadow-2xl sm:p-10">

        <p className="text-xl font-bold">
          Send us an enquiry
        </p>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Tell us a little about your requirement and our team
          can get back to you.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label
              htmlFor="name"
              className="text-sm font-medium text-gray-700"
            >
              Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              required
              className="mt-2 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
            />
          </div>


          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="text-sm font-medium text-gray-700"
              >
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                required
                className="mt-2 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
              />
            </div>

          </div>


          <div>
            <label
              htmlFor="requirement"
              className="text-sm font-medium text-gray-700"
            >
              Requirement
            </label>

            <textarea
              id="requirement"
              name="requirement"
              rows={5}
              placeholder="Tell us about your requirement..."
              required
              className="mt-2 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
            />
          </div>


          <button
  type="submit"
  disabled={isSubmitting}
  className="w-full rounded-lg bg-nts-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-nts-dark-green disabled:cursor-not-allowed disabled:opacity-60"
>
  {isSubmitting ? "Submitting..." : "Send Enquiry"}
</button>

{formMessage && (
  <p
    role="status"
    aria-live="polite"
    className={`text-sm ${
      formMessageType === "success"
        ? "text-green-700"
        : "text-red-600"
    }`}
  >
    {formMessage}
  </p>
)}

        </form>

      </div>

    </div>

  </div>
</section>


      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10 bg-nts-deep text-white">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

          <div>
            <div className="text-xl font-bold">
              Naini Tech Solutions
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              Industrial automation, electrical systems,
              drives, instrumentation and engineering solutions.
            </p>
          </div>


          <div>
            <div className="font-semibold">
              Quick Links
            </div>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <a href="#home" className="block hover:text-white">
                Home
              </a>

              <a href="#products" className="block hover:text-white">
                Products
              </a>

              <a href="#industries" className="block hover:text-white">
                Industries
              </a>

              <a href="#services" className="block hover:text-white">
                Services
              </a>
            </div>
          </div>


          <div>
            <div className="font-semibold">
              Contact
            </div>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <a
                href="mailto:info@nainitechsolutions.com"
                className="block hover:text-white"
              >
                info@nainitechsolutions.com
              </a>

              <a
                href="#contact"
                className="block hover:text-white"
              >
                Contact Naini Tech Solutions
              </a>
            </div>
          </div>

        </div>


        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} Naini Tech Solutions. All rights reserved.
          </div>
        </div>

      </footer>

    </main>
  );
}