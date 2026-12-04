// About: what the simulator is for and how it works, as plain text under the parts list (no card).
// The steps follow the method in CLAUDE.md / ROADMAP (E1-E4 AF, rate and chi-square interval; E39 hours powered;
// target check at the 95% lower bound; A23 better-or-tied; A28 / E30-E31 cost). No supplier or author names.
// The team, in the order given; photos are in public/team (cropped to 240 px squares, no metadata).
const TEAM = [
  { name: 'Janset Erdenbil', field: 'Chemical Engineering', program: 'M.Eng.', photo: 'janset-erdenbil.jpg' },
  { name: 'Alpomer Tolga Aksit', field: 'Chemical Engineering', program: 'M.S.', photo: 'alpomer-tolga-aksit.jpg' },
  { name: 'Luis Luna', field: 'Mechanical Engineering', program: 'M.Eng.', photo: 'luis-luna.jpg' },
]

export default function About() {
  return (
    <section className="about" aria-labelledby="about-problem">
      <h3 id="about-problem">What is the problem?</h3>
      <p>
        Each supplier reports reliability in its own way. They test at different temperatures, use different confidence
        levels, and sometimes the published failure rate doesn't match their own test data. Datasheets can't be compared
        directly, and choosing on price alone can mean paying much more later in warranty repairs or a recall.
      </p>
      <h3>How do we solve it?</h3>
      <ol>
        <li><strong>Start from the raw test data.</strong> Published failure rates are not used. Each part is recalculated
          from its high-temperature life test: devices tested (n), test hours (t) and failures (r).</li>
        <li><strong>Bring the test to real conditions.</strong> The test runs hot to speed up failures. An acceleration
          factor (AF, Ea = 0.7 eV) converts the test hours into equivalent hours at the part's operating temperature.</li>
        <li><strong>Calculate the failure rate.</strong> λ = r / (n · t · AF), with a 95% confidence interval from the
          chi-square distribution. This is reported as FIT (failures per 10⁹ hours).</li>
        <li><strong>Build the system.</strong> The parts are combined in series or parallel. Each part counts for the hours
          it is powered. This gives the chance the system survives the mission: R = e<sup>−λ·T</sup>.</li>
        <li><strong>Check the target.</strong> A scenario passes if its 95% lower bound on R is at least 0.999.</li>
        <li><strong>Compare suppliers fairly.</strong> One supplier is called better only if a two-rate test shows the
          difference is significant (p &lt; 0.05). Otherwise they are tied.</li>
        <li><strong>Pick the cheapest that passes.</strong> Cost per 1,000 vehicles = part prices + expected repairs +
          recall risk.</li>
      </ol>
      <h3>Who we are</h3>
      <ul className="team">
        {TEAM.map((m) => (
          <li key={m.name}>
            <img src={`${import.meta.env.BASE_URL}team/${m.photo}`} alt={m.name} width="56" height="56" loading="lazy" />
            <span><strong>{m.name}</strong><br />{m.field}, {m.program}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
