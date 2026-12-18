// About tab: what the simulator is for, how to use it, how it works, and who we are.
// The method steps follow CLAUDE.md / ROADMAP (E1-E4 AF, rate and chi-square interval; E39 hours powered;
// target check at the 95% lower bound; A23 better-or-tied; A28 / E30-E31 cost). The how-to steps follow
// dashboard/README.md Section 3. The team photos are in public/team (240 px squares, no metadata).
const TEAM = [
  { name: 'Janset Erdenbil', field: 'Chemical Engineering', program: 'M.Eng.', photo: 'janset-erdenbil.jpg' },
  { name: 'Alpomer Tolga Aksit', field: 'Chemical Engineering', program: 'M.S.', photo: 'alpomer-tolga-aksit.jpg' },
  { name: 'Luis Luna', field: 'Mechanical Engineering', program: 'M.Eng.', photo: 'luis-luna.jpg' },
]

export default function About() {
  return (
    <article className="about">
      <header className="about-head">
        <p className="lede">
          Each supplier reports reliability in its own way. They test at different temperatures, use different confidence
          levels, and sometimes the published failure rate doesn't match their own test data. Datasheets can't be compared
          directly, and choosing on price alone can mean paying much more later in warranty repairs or a recall.
          TASER-EV puts every candidate on one basis and recommends the cheapest combination that meets the target.
        </p>
      </header>

      <section aria-labelledby="how-to">
        <h3 id="how-to">How to use it</h3>
        <ol className="steps">
          <li><strong>Set the mission.</strong> Enter the vehicle's mission hours (default 2,920 h, 8 years at 1 h a day).
            Under <em>Fleet and repair cost</em> you can change the number of vehicles and the cost of one repair.</li>
          <li><strong>Add parts.</strong> Choose a component, enter the manufacturer, pick series or parallel, and turn
            the knobs to the numbers in the supplier's report: temperatures, devices tested, failures, test hours,
            price, quantity and hours powered. Click Submit. Or load an example from the menu on the left.</li>
          <li><strong>Add alternatives.</strong> Several manufacturers for one component become alternative scenarios,
            one for every combination.</li>
          <li><strong>Read the recommendation.</strong> The recommended scenario is the cheapest one that meets the
            target with 95% confidence among parts no other part beats. The circuits show the top three; the table lists
            every scenario with its total cost.</li>
        </ol>
      </section>

      <section aria-labelledby="how-it-works">
        <h3 id="how-it-works">How it works</h3>
        <ol className="steps">
          <li><strong>Start from the raw test data.</strong> Published failure rates are not used. Each part is recalculated
            from its high-temperature life test: devices tested (n), test hours (t) and failures (r).</li>
          <li><strong>Bring the test to real conditions.</strong> An acceleration factor (AF, Ea = 0.7 eV) converts the
            test hours into equivalent hours at the part's operating temperature.</li>
          <li><strong>Calculate the failure rate.</strong> λ = r / (n · t · AF), with a 95% confidence interval from the
            chi-square distribution, reported as FIT (failures per 10⁹ hours).</li>
          <li><strong>Build the system.</strong> The parts are combined in series or parallel, each for the hours it is
            powered. The chance the system survives the mission is R = e<sup>−λ·T</sup>.</li>
          <li><strong>Check the target.</strong> A scenario passes if its 95% lower bound on R is at least 0.999.</li>
          <li><strong>Compare suppliers fairly.</strong> One supplier is called better only if a two-rate test shows the
            difference is significant (p &lt; 0.05). Otherwise they are tied.</li>
          <li><strong>Pick the cheapest that passes.</strong> Cost per 1,000 vehicles = part prices + expected repairs +
            recall risk.</li>
        </ol>
      </section>

      <section className="who" aria-labelledby="team">
        <h3 id="team">Who we are</h3>
        <ul className="team">
          {TEAM.map((m) => (
            <li key={m.name}>
              <img src={`${import.meta.env.BASE_URL}team/${m.photo}`} alt={m.name} width="100" height="100" loading="lazy" />
              <span><strong>{m.name}</strong><span className="dim">{m.field}, {m.program}</span></span>
            </li>
          ))}
        </ul>
        <p className="dim small">SYSEN 5300, Cornell University, Fall 2026.</p>
      </section>
    </article>
  )
}
