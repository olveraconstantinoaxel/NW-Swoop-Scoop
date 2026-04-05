export default function EcoSection() {
  return (
    <section className="section" id="eco" data-reveal="true">
      <div className="wrap">
        <h2>Planet-friendly habits</h2>
        <p className="section-intro">
          Pet waste isn’t just a nuisance—it can affect soil and water when it’s
          left to wash away. We help keep that load out of storm drains and green
          spaces.
        </p>
        <div className="eco-grid">
          <div className="eco-item">
            <h3>Responsible disposal</h3>
            <p>
              Waste goes where it belongs per local guidelines—not tossed in your
              recycling.
            </p>
          </div>
          <div className="eco-item">
            <h3>Greener supplies</h3>
            <p>
              We prioritize compostable or recycled-content bags when options work
              for the job.
            </p>
          </div>
          <div className="eco-item">
            <h3>Less runoff risk</h3>
            <p>
              Regular removal reduces the chance waste breaks down into the
              watershed after rain.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
