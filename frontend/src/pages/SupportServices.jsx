import { BarChart3, BriefcaseBusiness, Check, Compass, GraduationCap, Handshake, Hotel, House, Lightbulb, MapPinned, Megaphone, Network, PackageCheck, Route, Sprout, Target, Users } from 'lucide-react'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import heroImg from '../assets/client/SupportServices.jpg'

const operationIcons = [GraduationCap, Network, Hotel, BriefcaseBusiness, Megaphone, PackageCheck, Sprout, BarChart3]
const platformIcons = [Compass, House, Route, MapPinned]
const sectionIcons = [Lightbulb, Target, Handshake, BriefcaseBusiness, Users, Network, Users, Network, Sprout, BriefcaseBusiness, Lightbulb, BriefcaseBusiness, Handshake]

function SectionHeading({ icon: Icon, title }) {
  return <div className="mx-auto max-w-4xl text-center"><h2 className="flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl"><span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" /></span><span>{title}</span></h2><div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" /></div>
}
function Copy({ children }) {
  return <div className="mx-auto mt-6 max-w-5xl space-y-4 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{children}</div>
}
function CheckList({ items }) {
  return <ul className="mt-6 grid gap-3 sm:grid-cols-2">{items.map((item) => {
    const separator = item.indexOf(' – ')
    return <li key={item} className="flex items-start gap-3 rounded-xl border border-[#e5eee8] bg-white px-4 py-3 text-sm leading-6 text-[#475569] shadow-sm sm:text-base"><Check className="mt-0.5 h-5 w-5 shrink-0 text-green-700" /><span>{separator === -1 ? item : <><strong className="font-bold text-[#1f4f93]">{item.slice(0, separator)}</strong>{item.slice(separator)}</>}</span></li>
  })}</ul>
}

export default function SupportServices() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[48vh] w-full items-center overflow-hidden bg-slate-100">
        <img src={heroImg} alt="TRAVELEYE ECOSYSTEM SUPPORT SERVICES" className="absolute inset-0 h-full w-full object-cover object-center brightness-95" />
        <div className="absolute inset-0 bg-black/12" />
        <div className="relative z-10 flex w-full justify-center px-4 py-12 text-center sm:px-6 lg:px-8"><div>
          <h1 style={{ fontFamily: '"League Spartan", system-ui, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl"><span className="block">TRAVELEYE</span><span className="block">ECOSYSTEM SUPPORT SERVICES</span></h1>
          <p className="mt-3 text-sm font-bold text-white/95 sm:text-base lg:text-lg">Supporting Tourism Through People and Partnerships</p>
          <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">People &amp; Partnership-Based Tourism Business Support</p>
        </div></div>
      </section>
      <section className="bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[0]} title={"Strengthening Tourism Enterprises Through Knowledge, Innovation and Collaboration"} />
          <Copy>
            <p>Strong tourism ecosystems are built when tourism enterprises have access to the knowledge, skills, technology, systems, professional support and partnerships they need to grow, innovate and remain competitive.</p>
            <p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES is one of the five operational platforms of the TRAVELEYE People-Powered Tourism Ecosystem. It focuses on strengthening the capabilities, operational readiness, innovation and enabling environment of micro and small tourism enterprises across Sri Lanka.</p>
            <p>Through education, professional development, technology, business advisory, operational support, marketing, research and collaboration, the platform helps tourism entrepreneurs and enterprises improve their capabilities, respond to changing market opportunities and build stronger, more resilient businesses.</p>
            <p>Rather than providing isolated support services, Ecosystem Support Services brings together interconnected areas of support that contribute to the development of tourism enterprises, destinations and the wider tourism ecosystem.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[1]} title={"Our Purpose"} />
          <Copy>
            <p>To develop and strengthen micro and small tourism enterprises by building the capability, connectivity, readiness and enabling environment that supports a stronger, more resilient and future-ready tourism ecosystem across Sri Lanka.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[2]} title={"Why Ecosystem Support Services Matters"} />
          <Copy>
            <p>Tourism enterprises require more than market access to succeed.</p>
            <p>They need knowledge, professional skills, operational excellence, technology, business support, innovation, market readiness and continuous improvement.</p>
            <p>As Sri Lanka's tourism industry evolves, entrepreneurs and tourism enterprises must be able to adapt to changing visitor expectations, emerging technologies, new business opportunities and sustainable tourism practices.</p>
            <p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES helps create an enabling environment where tourism enterprises can access the knowledge, capabilities, systems and partnerships necessary to develop and grow.</p>
            <p>By strengthening enterprises and connecting different tourism stakeholders, the platform contributes to stronger businesses, more capable people, resilient destinations and a thriving People-Powered Tourism Ecosystem.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[3]} title={"Our Areas of Operation"} />
          <Copy><p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES operates across eight interconnected functional areas that strengthen tourism enterprises and support the long-term development of Sri Lanka's tourism ecosystem.</p></Copy>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[0]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Education &amp; Skills Development</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Strengthening tourism through education, professional development, entrepreneurship, mentoring, leadership development, workforce readiness and lifelong learning.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[1]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Technology &amp; Digital Solutions</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Supporting tourism enterprises through digital transformation, technology adoption, business systems, artificial intelligence, online connectivity and practical digital enablement.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[2]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Hospitality Operations</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Strengthening operational excellence across tourism enterprises through hospitality standards, housekeeping, guest services, front office operations, food and beverage practices, service quality and operational management.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[3]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Business Advisory &amp; Enterprise Development</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Supporting tourism entrepreneurs and enterprises through business advisory, enterprise development, business planning, market readiness, mentoring, business improvement and sustainable growth.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[4]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Marketing &amp; Market Development</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Helping tourism enterprises strengthen branding, promotion, digital marketing, sales, distribution, customer engagement, market visibility and access to domestic and international tourism markets.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[5]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Tourism Supply Chain Development</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Supporting stronger tourism value chains by connecting tourism enterprises with suppliers, producers, artisans, logistics providers, procurement systems and locally sourced products and services.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[6]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Innovation &amp; Sustainability</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Encouraging innovation, regenerative approaches, sustainable tourism practices, environmental responsibility, resource efficiency and continuous improvement across tourism enterprises.</p></article>
            <article className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm sm:p-8">{(() => { const Icon = operationIcons[7]; return <Icon className="h-9 w-9 text-[#1f4f93]" /> })()}<h3 className="mt-4 text-xl font-bold text-[#1f4f93]">Research, Knowledge &amp; Insights</h3><p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">Supporting evidence-based tourism development through research, market intelligence, data analysis, knowledge management, monitoring, evaluation and industry insights.</p></article>
          </div>
          <Copy><p>Together, these areas provide an integrated support environment that enables tourism enterprises to strengthen their capabilities, improve performance and respond to emerging opportunities.</p></Copy>
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[4]} title={"Who We Support"} />
          <Copy><p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES works with a diverse network of tourism stakeholders, including:</p></Copy>
          <CheckList items={["Tourism entrepreneurs and micro and small tourism enterprises.", "Stay Developers and accommodation providers.", "Travelpreneurs and travel professionals.", "Experience Creators and Experience Hosts.", "Women and youth entrepreneurs.", "Tourism service providers.", "Local communities and community organisations.", "Tourism authorities and government agencies.", "Educational institutions.", "Development organisations.", "Investors.", "Technology and innovation partners.", "Strategic and industry partners."]} />
          <Copy><p>We recognise that different tourism stakeholders have different needs and capabilities. Our approach is to connect them with relevant knowledge, professional support, resources and opportunities that contribute to their development.</p></Copy>
        </div>
      </section>
      <section className="bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[5]} title={"Our Integrated Ecosystem Support Approach"} />
          <Copy>
            <p>Successful tourism enterprises require more than individual interventions. They need access to interconnected capabilities that support different stages of business development and operation.</p>
            <p>Our approach brings together:</p>
          </Copy>
          <CheckList items={["Knowledge & Skills – Developing entrepreneurial, professional and operational capabilities.", "Technology & Systems – Enabling digital adoption, business connectivity and more efficient operations.", "Business Development – Strengthening business models, planning, performance and growth opportunities.", "Operational Excellence – Improving hospitality standards, service delivery and customer satisfaction.", "Marketing & Market Access – Strengthening market positioning, promotion, distribution and commercial opportunities.", "Supply Chain Connectivity – Connecting enterprises with suppliers, producers, service providers and local resources.", "Innovation & Sustainability – Encouraging responsible business practices, new solutions and continuous improvement.", "Research & Insights – Supporting informed decisions through knowledge, data and market intelligence."]} />
          <Copy><p>These interconnected areas create an enabling environment in which tourism enterprises can become more capable, competitive, connected and resilient.</p></Copy>
        </div>
      </section>
      <section className="bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[6]} title={"Supporting People-Powered Tourism"} />
          <Copy>
            <p>People are at the centre of the tourism ecosystem.</p>
            <p>Through the People-Powered Tourism Host Model, TRAVELEYE ECOSYSTEM SUPPORT SERVICES supports the development of capabilities among Hosts and Host Teams, enabling them to participate effectively in tourism and provide meaningful hospitality and visitor services.</p>
            <p>This includes strengthening knowledge, practical skills, service standards, entrepreneurship, operational readiness and access to relevant support.</p>
            <p>The platform also contributes to the People-Powered Tourism Revenue Sharing Model by supporting enterprise readiness, partnership development and the capabilities needed for effective participation in collaborative tourism arrangements.</p>
            <p>Our objective is to ensure that tourism participation is supported by the knowledge, systems and capabilities necessary to create sustainable business opportunities and shared value.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[7]} title={"Connected Through the People-Powered Tourism Ecosystem"} />
          <Copy>
            <p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES is one of the five operational platforms of the TRAVELEYE People-Powered Tourism Ecosystem.</p>
            <p>It works collaboratively with:</p>
          </Copy>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ['TRAVELEYE TRAVEL COLLECTIVE', 'Connecting journeys through people and places.'],
              ['TRAVELEYE HOSTNEST', 'Creating distinctive stays through people and place.'],
              ['TRAVELEYE STORYTRAILS', 'Creating meaningful experiences through people and place.'],
              ['TRAVELEYE DESTINATION FACILITATION CENTRES', 'Strengthening destinations through people and stewardship.'],
            ].map(([title, description], index) => {
              const Icon = platformIcons[index]
              return (
              <div key={title} className="rounded-xl border border-[#e5eee8] bg-white px-4 py-4 text-sm leading-6 text-[#475569] shadow-sm sm:text-base">
                <Icon className="mb-3 h-8 w-8 text-[#1f4f93]" aria-hidden="true" />
                <strong className="block font-bold text-[#1f4f93]">{title}</strong>
                <span className="mt-2 block">{description}</span>
              </div>
              )
            })}
          </div>
          <Copy>
            <p>Ecosystem Support Services strengthens the capabilities and enabling environment required for these platforms and participating tourism enterprises to operate, collaborate and grow.</p>
            <p>It also connects with educational institutions, technology providers, professional service providers, development organisations, government agencies and other strategic partners to strengthen the wider tourism ecosystem.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[8]} title={"Our Role Within the People-Powered Tourism Framework"} />
          <Copy>
            <p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES is one of the five operational platforms through which the People-Powered Tourism Framework is translated into practical action.</p>
            <p>Built upon the Framework's Guiding Principles, its Locally Grounded. Globally Aligned. foundation, Strategic Pillars and Development Models, the platform strengthens the capabilities, systems, partnerships and enabling environment required for tourism enterprise development.</p>
            <p>Through its interconnected areas of operation, Ecosystem Support Services contributes to:</p>
          </Copy>
          <CheckList items={["Stronger and more capable micro and small tourism enterprises.", "Improved professional and operational standards.", "Greater adoption of technology and innovation.", "Increased business readiness and competitiveness.", "Stronger tourism supply chains and partnerships.", "More effective participation of local people in tourism.", "Improved destination and enterprise resilience."]} />
          <Copy><p>Its contribution supports the Framework's Tourism Outcomes and measurable progress through the People-Powered Tourism Ecosystem Indicators.</p></Copy>
        </div>
      </section>
      <section className="bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[9]} title={"Creating Value Through Ecosystem Support"} />
          <Copy>
            <p>We believe that stronger tourism enterprises create stronger destinations and a more resilient tourism industry.</p>
            <p>Through knowledge, professional development, innovation, technology, business support and collaboration, TRAVELEYE ECOSYSTEM SUPPORT SERVICES seeks to create lasting value through:</p>
          </Copy>
          <CheckList items={["Capable People – Strengthening knowledge, skills, entrepreneurship and professional development.", "Stronger Enterprises – Improving business capabilities, operational performance and market readiness.", "Connected Partnerships – Building relationships among tourism enterprises, institutions, suppliers and industry stakeholders.", "Innovation & Competitiveness – Encouraging technology adoption, new business approaches and continuous improvement.", "Resilient Destinations – Supporting local enterprise development, responsible practices and stronger destination networks.", "Shared Prosperity – Creating opportunities for more people and enterprises to participate in and benefit from tourism."]} />
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[10]} title={"Looking Ahead"} />
          <Copy>
            <p>As Sri Lanka's tourism industry continues to evolve, TRAVELEYE ECOSYSTEM SUPPORT SERVICES will continue strengthening the knowledge, capabilities, innovation and systems that enable tourism enterprises to thrive.</p>
            <p>By encouraging continuous learning, digital transformation, operational excellence, business development and sustainable innovation, the platform aims to support a stronger and more capable tourism industry.</p>
            <p>We believe that strong tourism is not built by individual enterprises alone.</p>
            <p>It is built through capable people, innovative enterprises, connected systems, supportive partnerships and an ecosystem that enables everyone to grow together.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[11]} title={"Grow with TRAVELEYE ECOSYSTEM SUPPORT SERVICES"} />
          <Copy>
            <p>Whether you are a tourism entrepreneur, tourism enterprise, educational institution, community organisation, government agency, tourism authority, development organisation, investor, technology partner or strategic collaborator, TRAVELEYE ALLIANCE SRI LANKA welcomes opportunities to work together.</p>
            <p>Together, we can strengthen tourism enterprises through knowledge, innovation, technology, professional development, operational excellence and business support while building a stronger People-Powered Tourism Ecosystem.</p>
          </Copy>
        </div>
      </section>
      <section className="bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={sectionIcons[12]} title={"Strengthen Tourism Together"} />
          <Copy>
            <p>Whether you are seeking tourism advisory, professional development, enterprise support, technology solutions, operational guidance, market development or collaborative opportunities, TRAVELEYE ECOSYSTEM SUPPORT SERVICES is ready to help strengthen tourism enterprises, destinations and partnerships across Sri Lanka.</p>
            <p>People. Places. Partnerships. Prosperity.</p>
            <p>Contact: <a className="font-semibold text-[#1f4f93] hover:text-[#173b70]" href="mailto:ecosystemsupport@traveleye.lk">ecosystemsupport@traveleye.lk</a></p>
            <p>TRAVELEYE ECOSYSTEM SUPPORT SERVICES</p>
            <p>Supporting Tourism Through People and Partnerships</p>
          </Copy>
        </div>
      </section>
      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
