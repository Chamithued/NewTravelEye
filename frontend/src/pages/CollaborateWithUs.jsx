import { ArrowRight, BriefcaseBusiness, Building2, Globe2, GraduationCap, Handshake, HeartHandshake, Leaf, Lightbulb, MapPinned, MonitorSmartphone, Network, Sprout, Store, Users } from 'lucide-react'
import heroImg from '../assets/subhero/Colleborate with Us.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'

const partnershipOpportunities = [
  { title: 'Micro & Small Tourism Enterprise Development', description: 'Supporting individuals and existing micro and small tourism enterprises to establish, strengthen and grow tourism businesses through entrepreneurship development, business capability building, market connectivity and access to opportunities.', icon: Store },
  { title: 'Women & Youth Entrepreneurship', description: 'Creating pathways for women and young people to enter tourism entrepreneurship, develop business ideas, establish enterprises and participate more actively in the tourism economy.', icon: Users },
  { title: 'Community-Based Enterprise & Livelihood Development', description: 'Supporting local communities, community organisations and cooperative movements to develop tourism-related enterprises, strengthen livelihoods and create income-generating opportunities.', icon: HeartHandshake },
  { title: 'Local Destination Development', description: 'Supporting collaborative destination development initiatives that identify local resources, strengthen tourism networks, develop local enterprises and improve destination readiness.', icon: MapPinned },
  { title: 'Skills, Knowledge & Capacity Development', description: 'Developing programmes that strengthen entrepreneurial capabilities, tourism knowledge, professional skills, hospitality standards, business management and digital competencies.', icon: GraduationCap },
  { title: 'Responsible & Sustainable Tourism Development', description: 'Encouraging responsible tourism practices, environmental stewardship, cultural preservation, community participation and the sustainable use of local resources.', icon: Leaf },
  { title: 'Digital Inclusion & Technology Adoption', description: 'Supporting tourism entrepreneurs and local enterprises to access digital tools, improve business operations, strengthen online visibility and connect with wider tourism markets.', icon: MonitorSmartphone },
  { title: 'Research, Innovation & Knowledge Partnerships', description: 'Collaborating with educational institutions, research organisations and development partners to generate knowledge, identify opportunities, develop innovative approaches and strengthen evidence-informed tourism development.', icon: Lightbulb },
  { title: 'Cooperative & Institutional Development', description: 'Strengthening partnerships with cooperative movements, community institutions, professional organisations and other local structures to encourage collective participation and enterprise development.', icon: Building2 },
  { title: 'Tourism Market Access & Business Connectivity', description: 'Creating opportunities for local tourism enterprises to connect with domestic and international travellers, tour operators, travel agents, tourism businesses and wider market networks.', icon: Network },
]

const partnershipApproaches = [
  { title: 'Development Funding & Grant Support', description: 'Funding for programmes and projects that strengthen micro and small tourism enterprises, local entrepreneurship, community participation and destination development.', icon: BriefcaseBusiness },
  { title: 'Joint Programme Development & Implementation', description: 'Collaboratively designing and implementing development programmes that address identified tourism enterprise, livelihood and destination development needs.', icon: Network },
  { title: 'Technical Assistance & Institutional Support', description: 'Accessing professional expertise, technical knowledge, institutional capabilities and specialist support to strengthen tourism enterprises and local destinations.', icon: Handshake },
  { title: 'Capacity Building & Entrepreneurship Development', description: 'Developing training, mentoring, knowledge-sharing and enterprise development initiatives for aspiring and existing tourism entrepreneurs.', icon: GraduationCap },
  { title: 'Community & Livelihood Development', description: 'Supporting initiatives that create opportunities for local communities, women, young people and vulnerable groups to participate in tourism-related enterprise development.', icon: HeartHandshake },
  { title: 'Research & Innovation Partnerships', description: 'Collaborating on research, feasibility studies, market assessments, innovation initiatives and knowledge development to inform tourism enterprise and destination development.', icon: Lightbulb },
  { title: 'Destination Development Partnerships', description: 'Supporting the establishment and strengthening of Destination Facilitation Centres and collaborative initiatives that improve local destination readiness and tourism opportunities.', icon: MapPinned },
  { title: 'Digital & Technology Development', description: 'Supporting technology adoption, digital inclusion and innovative solutions that strengthen the competitiveness and connectivity of local tourism enterprises.', icon: MonitorSmartphone },
]

function SectionHeading({ icon: Icon, title }) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <h2 className="mt-0 flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" /></span>
        <span>{title}</span>
      </h2>
      <div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" />
    </div>
  )
}

function ArrowList({ items }) {
  return (
    <ul className="divide-y divide-[#e8eef2]">
      {items.map((item) => (
        <li key={item} className="mx-auto grid max-w-xl grid-cols-[1rem_minmax(0,1fr)] items-center gap-3 py-3 text-left text-sm leading-6 text-[#234c3a] sm:text-base">
          <ArrowRight className="h-4 w-4 text-[#2f6b3f]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CollaborateWithUs() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Development Partnerships & Collaborations" className="absolute inset-0 h-full w-full object-cover object-center brightness-105" />
          <div className="absolute inset-0 bg-black/3" />
        </div>
        <div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="max-w-4xl text-center">
            <h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">Development Partnerships & Collaborations</h1>
            <p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">Strengthening Tourism Through People, Partnerships and Shared Development</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Handshake} title="Advancing Inclusive Tourism Development Through People and Partnerships" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Tourism has the potential to create meaningful opportunities for people, strengthen local economies, support livelihoods and contribute to the sustainable development of destinations.</p>
            <p>However, these opportunities can only be fully realised when local people, particularly women, young people, communities and micro and small entrepreneurs, have the knowledge, capabilities, resources and partnerships needed to participate in tourism development.</p>
            <p>The TRAVELEYE People-Powered Tourism Framework seeks to create these opportunities by bringing together people, enterprises, institutions, development organisations and other stakeholders to strengthen Sri Lanka's tourism ecosystem.</p>
            <p>TRAVELEYE ALLIANCE welcomes partnerships with international development agencies, donor and funding organisations, NGOs, INGOs, foundations, cooperative movements, educational institutions, government institutions and other development partners interested in advancing inclusive, responsible and sustainable tourism development.</p>
            <p>Together, we can translate development priorities into practical opportunities for people, enterprises and destinations across Sri Lanka.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Globe2} title="Development Partnerships Within the TRAVELEYE Ecosystem" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Within the TRAVELEYE ecosystem, development partnerships are viewed as collaborative relationships that bring together development priorities, local opportunities, institutional expertise, resources and shared commitment.</p>
            <p>We recognise the important role of development partners in supporting entrepreneurship, strengthening livelihoods, improving capabilities, encouraging community participation and creating opportunities for inclusive economic development.</p>
            <p>Through the TRAVELEYE People-Powered Tourism Framework and its five operational platforms, we seek to connect development initiatives with practical enterprise and destination development opportunities.</p>
            <p>Our approach places micro and small tourism enterprises at the centre of tourism development, recognising that local people should have meaningful opportunities to establish businesses, strengthen their livelihoods, participate in tourism value chains and benefit from the growth of their destinations.</p>
            <p>Our objective is to connect development resources and institutional partnerships with the people, enterprises and destinations that can benefit from them.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Sprout} title="Development Partnership Opportunities" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>TRAVELEYE welcomes collaboration with development organisations and institutions interested in supporting programmes, projects and initiatives that strengthen the wider People-Powered Tourism Ecosystem.</p>
            <p>Potential areas of collaboration include:</p></div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipOpportunities.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#1f4f93]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{description}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>These areas are interconnected and can be developed through individual projects, integrated programmes or longer-term development partnerships according to the objectives and priorities of participating organisations.</p>
            <p>Our aim is to ensure that development initiatives create practical opportunities for local people and enterprises to participate in and benefit from tourism.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Handshake} title="Working Through Our Five Operational Platforms" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>The five TRAVELEYE operational platforms provide practical pathways through which development partnerships can contribute to tourism enterprise and destination development.</p>
            <div className="grid gap-5 text-left sm:grid-cols-2">
              <article className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1f4f93]">TRAVELEYE TRAVEL COLLECTIVE</h3>
                <p className="mt-2 font-bold">Connecting Journeys Through People and Places</p>
                <p className="mt-4">Supporting aspiring and existing travel entrepreneurs to develop travel businesses across inbound, outbound and domestic tourism, specialised travel products and international market connections.</p>
                <p className="mt-4">Development partnerships can support entrepreneurship pathways, business capability development, travel trade connectivity and market access for local travel enterprises.</p>
              </article>
              <article className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1f4f93]">TRAVELEYE HOSTNEST</h3>
                <p className="mt-2 font-bold">Creating Distinctive Stays Through People and Place</p>
                <p className="mt-4">Supporting individuals, families and local entrepreneurs to develop distinctive accommodation businesses inspired by the character, culture and resources of their destinations.</p>
                <p className="mt-4">Development partnerships can contribute to hospitality skills, accommodation enterprise development, women-led businesses, local entrepreneurship and the strengthening of existing accommodation providers.</p>
              </article>
              <article className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1f4f93]">TRAVELEYE STORYTRAILS</h3>
                <p className="mt-2 font-bold">Creating Meaningful Experiences Through People and Place</p>
                <p className="mt-4">Supporting local people and entrepreneurs to transform their knowledge, skills, traditions, creativity and local resources into meaningful visitor experiences.</p>
                <p className="mt-4">Development partnerships can support experience development, community participation, cultural preservation, local knowledge sharing and new enterprise opportunities.</p>
              </article>
              <article className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1f4f93]">TRAVELEYE ECOSYSTEM SUPPORT SERVICES</h3>
                <p className="mt-2 font-bold">Supporting Tourism Through People and Partnerships</p>
                <p className="mt-4">Strengthening tourism enterprises through professional expertise, business support, training, technology, innovation, knowledge and market connectivity.</p>
                <p className="mt-4">Development partnerships can support capacity-building programmes, business development initiatives, digital inclusion, research and other services that improve the capabilities of micro and small tourism enterprises.</p>
              </article>
              <article className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1f4f93]">TRAVELEYE DESTINATION FACILITATION CENTRES</h3>
                <p className="mt-2 font-bold">Strengthening Destinations Through People and Stewardship</p>
                <p className="mt-4">Facilitating the establishment and development of local centres that bring together destination stakeholders and support practical destination development initiatives.</p>
                <p className="mt-4">Development partnerships can contribute to local coordination, stakeholder engagement, destination readiness, enterprise development, visitor services and collaborative destination stewardship.</p>
              </article>
            </div>
            <p>Through these platforms, development partners can connect their objectives with practical opportunities to strengthen local enterprises, empower people and support destination development.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Leaf} title="Who Can Partner With Us?" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>TRAVELEYE welcomes development partnerships with organisations and institutions that share a vision for inclusive, responsible and sustainable tourism development.</p>
            <p>Potential partners include:</p>
            <h3 className="pt-5 text-xl font-bold text-[#1f4f93]">International & Multilateral Development Partners</h3>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['International development agencies.', 'Bilateral development organisations.', 'Multilateral development institutions.', 'International cooperation agencies.', 'Regional development organisations.']} />
            </div>
            <h3 className="pt-5 text-xl font-bold text-[#1f4f93]">Donor & Funding Organisations</h3>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Donor agencies and funding organisations.', 'Grant-making institutions.', 'Development funds.', 'Philanthropic organisations and foundations.', 'Corporate foundations and social investment initiatives.']} />
            </div>
            <h3 className="pt-5 text-xl font-bold text-[#1f4f93]">Non-Governmental & Civil Society Organisations</h3>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['International non-governmental organisations (INGOs).', 'National and local NGOs.', 'Community-based organisations.', 'Civil society organisations.', 'Organisations supporting livelihoods and entrepreneurship.']} />
            </div>
            <h3 className="pt-5 text-xl font-bold text-[#1f4f93]">Institutional & Cooperative Partners</h3>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Cooperative movements and cooperative societies.', 'Educational and research institutions.', 'Universities and professional bodies.', 'Government institutions and local authorities.', 'Organisations supporting rural and regional development.']} />
            </div>
            <h3 className="pt-5 text-xl font-bold text-[#1f4f93]">Specialist Development Partners</h3>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Entrepreneurship development organisations.', 'Training and capacity-building institutions.', 'Environmental and conservation organisations.', 'Digital development and technology organisations.', 'Organisations supporting women and youth empowerment.', 'Tourism and sustainable development networks.']} />
            </div>
            <p>We welcome organisations with relevant expertise, development resources, institutional capabilities, networks and a genuine interest in working with local people and enterprises.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Globe2} title="Partnership Approaches & Areas of Support" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Development partnerships can take different forms depending on the objectives, priorities and capabilities of participating organisations.</p>
            <p>TRAVELEYE welcomes opportunities to explore:</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipApproaches.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#1f4f93]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{description}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-8 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Specific partnership arrangements, funding mechanisms, implementation responsibilities and expected outcomes will be explored and agreed upon according to the objectives and requirements of each initiative.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Users} title="Building Micro and Small Tourism Enterprises with People" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>At the heart of the TRAVELEYE People-Powered Tourism Ecosystem is the development and strengthening of micro and small tourism enterprises.</p>
            <p>We believe that meaningful tourism development should enable more people to become entrepreneurs, establish their own businesses and participate in the tourism economy.</p>
            <p>Development partnerships can help create the conditions for this participation by supporting people with knowledge, capabilities, resources, business opportunities and connections.</p>
            <p>Our approach seeks to create opportunities for:</p>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Young people to enter tourism entrepreneurship.', 'Women to establish and grow their own tourism businesses.', 'Local families to develop accommodation ventures.', 'Artisans, farmers, guides and creative individuals to become experience entrepreneurs.', 'Existing micro and small tourism enterprises to strengthen their businesses.', 'Community organisations and cooperatives to develop tourism-related enterprises.', 'Local entrepreneurs to connect with domestic and international tourism markets.']} />
            </div>
            <p>We recognise that people begin their entrepreneurial journeys with different levels of experience, resources and capabilities. Development partnerships can help address these differences through appropriate programmes, support mechanisms and collaborative initiatives.</p>
            <p>We believe tourism development becomes more inclusive when local people have the opportunity to establish, own, develop and benefit from their own enterprises.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Leaf} title="Creating Shared Development Value" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Development partnerships within the TRAVELEYE ecosystem seek to create meaningful outcomes for people, enterprises, communities and destinations.</p>
            <p>Through collaborative initiatives, we aim to contribute to:</p>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Stronger micro and small tourism enterprises.', 'Increased participation of women and young people in tourism.', 'New entrepreneurship and livelihood opportunities.', 'Improved business capabilities and professional skills.', 'Greater participation of local communities in tourism value chains.', 'Stronger connections between local enterprises and tourism markets.', 'More organised and connected local destinations.', 'Responsible use of natural and cultural resources.', 'Stronger institutional and community partnerships.', 'Long-term economic, social and environmental value creation.']} />
            </div>
            <p>The measure of meaningful development is not simply the resources invested, but the opportunities created and the lasting improvements achieved for people and destinations.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Handshake} title="Inspired by Shared Purpose. Strengthened Through Collaboration." />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>The TRAVELEYE approach recognises that inclusive tourism development requires the collective contribution of people, institutions, enterprises and development partners.</p>
            <p>Development agencies, donor organisations, NGOs, INGOs, foundations, cooperative movements, educational institutions and local organisations each have valuable capabilities and resources to contribute.</p>
            <p>By bringing these partners together through a common People-Powered Tourism Framework, we seek to connect development priorities with local knowledge, entrepreneurship, enterprise opportunities and destination development.</p>
            <p>Our ambition is to build a collaborative environment where development support translates into practical opportunities for people and stronger tourism enterprises.</p>
            <p>Together, we can strengthen tourism through people, partnerships and shared development objectives.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Globe2} title="Looking Ahead" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>As the TRAVELEYE ecosystem continues to evolve, opportunities for development partnerships will emerge through enterprise development programmes, community initiatives, destination development, capacity building, research, innovation and institutional collaboration.</p>
            <p>TRAVELEYE ALLIANCE seeks to work with development agencies, donor and funding organisations, NGOs, INGOs, foundations, institutions and other partners to support the development of a more inclusive and connected tourism economy across Sri Lanka.</p>
            <p>Our ambition is to strengthen micro and small tourism enterprises, expand opportunities for women and young entrepreneurs, support local communities and facilitate the development of stronger destinations.</p>
            <p>Through these partnerships, we aim to ensure that tourism development creates meaningful opportunities not only for established businesses, but also for people and communities who have the potential to become active participants in the tourism economy.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Handshake} title="Begin the Conversation" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Whether you are an international development agency, donor or funding organisation, NGO, INGO, foundation, cooperative movement, educational institution, government organisation, community development organisation or specialist development partner, we welcome opportunities to explore how we can work together.</p>
            <p>You may wish to:</p>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
              <ArrowList items={['Support a programme for micro and small tourism enterprise development.', 'Partner in women and youth entrepreneurship initiatives.', 'Fund community-based tourism and livelihood development projects.', 'Support the establishment and development of Destination Facilitation Centres.', 'Collaborate on training and capacity-building programmes.', 'Provide technical assistance and institutional support.', 'Support research, innovation and digital development.', 'Partner in responsible tourism and destination stewardship initiatives.', 'Develop long-term programmes that strengthen the People-Powered Tourism Ecosystem.']} />
            </div>
            <p>We welcome conversations with organisations interested in translating development objectives into practical opportunities for people, enterprises and destinations.</p>
            <p>Contact us at <a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a> to begin the conversation.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={BriefcaseBusiness} title="Closing Reflection" />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <p>Meaningful tourism development is not measured only by visitor numbers, infrastructure or investment.</p>
            <p>It is also measured by the opportunities created for local people, the enterprises they establish, the livelihoods they strengthen and the destinations they help develop.</p>
            <p>Development Partnerships create opportunities to bring together resources, knowledge, institutions and shared commitment to make these outcomes possible.</p>
            <p>Because building a People-Powered Tourism Ecosystem is about more than developing tourism.</p>
            <p>It is about developing people, strengthening enterprises and creating lasting opportunities for communities and destinations across Sri Lanka.</p>
          </div>
        </div>
      </section>
      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
