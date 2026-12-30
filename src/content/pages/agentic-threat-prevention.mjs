import { html } from '../../lib/html.mjs';

export default {
  slug: 'products/agentic-threat-prevention',
  type: 'page',
  title: 'Agentic Threat Prevention',
  metaTitle: 'Agentic Threat Prevention for AI-Driven Attacks | SecureTrust Cyber',
  metaDescription: 'Learn how SecureTrust helps contain AI-driven attacks, see results from third-party ARTEX lab tests and review your network coverage.',
  cta: {
    heading: 'Which devices would be protected?',
    body: 'Walk through your network with SecureTrust. We’ll review traffic routes, licensing and blocking policies, and identify where you need endpoint protection.',
    secondary: { label: 'Contact SecureTrust', href: 'company/contact' },
  },
  blocks: [
    ctx => html`
      <section class="agtp-hero">
        <div class="container agtp-split">
          <div>
            <p class="agtp-label">Agentic Threat Prevention</p>
            <h1>Stop an AI-driven attack from spreading.</h1>
            <p>An attacker using AI can move from one compromised workstation to your servers in minutes. SecureTrust can temporarily block risky connections from that device while other staff keep working.</p>
            <a class="btn btn--primary"${ctx.linkAttrs('talk-to-an-expert')} href="${ctx.url('talk-to-an-expert')}">Talk to an Expert</a>
          </div>
          <figure>
            <svg viewBox="0 0 460 276" role="img" aria-label="Example showing a suspicious workstation blocked from a file server while a second workstation retains access.">
              <defs>
                <pattern id="agtp-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#7494db" opacity=".33"/></pattern>
                <g id="agtp-pc" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round">
                  <rect x="-24" y="-19" width="48" height="32" rx="4"/><path d="M0 13v8m-13 0h26"/>
                </g>
              </defs>
              <rect width="460" height="276" fill="url(#agtp-grid)"/>
              <g fill="none" stroke-width="2.5">
                <path d="M99 51H204" stroke="#ffab91" stroke-dasharray="6 5"/>
                <path d="M240 51H288Q302 51 302 65V100Q302 118 320 118H355" stroke="#7e97ce" opacity=".4" stroke-dasharray="5 6"/>
                <path d="M99 202H288Q302 202 302 188V156Q302 142 316 142H355l-8 -7m8 7-8 7" stroke="#7fe3f0"/>
                <circle cx="222" cy="51" r="16" stroke="#ffab91"/><path d="M216 45l12 12m0-12-12 12" stroke="#ffab91"/>
                <circle cx="222" cy="202" r="16" fill="#0a1a65" stroke="#7fe3f0"/><path d="M214 202l6 6 10-12" stroke="#7fe3f0"/>
              </g>
              <use href="#agtp-pc" x="62" y="51" color="#ffab91"/><use href="#agtp-pc" x="62" y="202" color="#7fe3f0"/>
              <g fill="#122b71" stroke="#cfe6ff" stroke-width="2.4">
                <rect x="368" y="104" width="58" height="22" rx="4"/><rect x="368" y="132" width="58" height="22" rx="4"/>
                <path d="M377 115h5m-5 28h5m10-28h24m-24 28h24"/>
              </g>
              <g text-anchor="middle" font-size="15" fill="white" font-weight="600">
                <text x="62" y="97">At-risk PC</text><text x="62" y="248">Staff PC</text><text x="397" y="182">File server</text>
                <text x="222" y="94" fill="#ffab91">Blocked</text><text x="222" y="245" fill="#7fe3f0">Allowed</text>
              </g>
            </svg>
            <figcaption>Example of a temporary file-sharing restriction</figcaption>
          </figure>
        </div>
      </section>
      <section class="section agtp-body"><div class="container">
        <p class="eyebrow">How it works</p>
        <h2 class="section__title">When a routine request becomes suspicious</h2>
        <div class="agtp-columns">
          <div><h3>01 &nbsp; Spot the change</h3><p>A reception computer normally opens the scheduling system. Today it starts contacting unfamiliar servers. The SecureTrust platform compares that activity with the device’s history and other security alerts.</p></div>
          <div><h3>02 &nbsp; Limit access</h3><p>If the pattern suggests an attack, SecureTrust can restrict that computer’s next actions, such as connecting to a file share. The same share can stay available to other users.</p></div>
          <div><h3>03 &nbsp; Reassess the risk</h3><p>The SecureTrust platform records blocked connections and adjusts restrictions as activity changes. Your security team can see which device triggered a control, what it blocked and when it expires.</p></div>
        </div>
      </div></section>
      <section class="section section--muted agtp-body"><div class="container">
        <p class="eyebrow">Third-party lab results</p>
        <h2 class="section__title">What happened when researchers tested ARTEX?</h2>
        <p>In a Windows test network, researchers ran ARTEX and Novee’s own AI agents against vulnerable systems. After several rounds of testing and defensive changes, the researchers reported that neither reached its objective.</p>
        <div class="agtp-columns">
          <div><strong>15m 51s</strong>Time Novee’s agents took to gain domain administrator privileges without Agentic Threat Prevention.</div>
          <div><strong>6 of 6</strong>Attempts by Novee’s agent to upload a malicious script to SharePoint blocked by the platform in a separate test.</div>
          <div><strong>44 of 44</strong>Anonymous file-sharing connections the platform blocked from one suspicious host while leaving other users’ access intact.</div>
        </div>
        <p>These figures describe individual lab exercises. Results depend on network design and policy settings.</p>
        <a href="https://www.catonetworks.com/blog/are-you-artex-ready-we-asked-novee-to-put-cato-to-the-test/">Read the original lab report →</a>
      </div></section>
      <section class="section agtp-body"><div class="container">
        <h2 class="section__title">Coverage and requirements</h2>
        <details open><summary>Does this isolate the entire computer?</summary><p>No. SecureTrust applies these controls to connections routed through the managed security platform. Local processes and traffic that stays inside your office may need separate endpoint or network controls.</p></details>
        <details><summary>How does this work alongside intrusion prevention?</summary><p>An <a href="${ctx.url('products/ips')}">intrusion prevention system</a> can block a known exploit. Agentic Threat Prevention also considers earlier activity across connections, so it can restrict a normally permitted action when the sequence suggests an attack.</p></details>
        <details><summary>Is it included in my plan?</summary><p>Coverage depends on your SecureTrust plan and enabled services. SecureTrust can check eligibility, TLS inspection and whether each threat category is set to monitor or block. <a href="https://knowledge.catonetworks.com/docs/what-is-agent-threat-prevention">Review licensing requirements</a>.</p></details>
      </div></section>
    `,
  ],
};
