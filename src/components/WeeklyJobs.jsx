import { WEEKLY_JOBS } from "../config/shop";

export default function WeeklyJobs() {
  return (
    <section className="sec weekly" id="weekly">
      <div className="wrap">
        <div className="reveal">
          <p className="sec-tag">At the Counter</p>
          <h2>Jobs that walk in every week</h2>
          <p className="sec-lead" style={{ marginTop: "16px" }}>
            Most work here is not a big campaign. It is a wedding, a shop
            opening, a new business — done neatly, priced fairly, ready when
            promised.
          </p>
        </div>

        {WEEKLY_JOBS.map((job) => (
          <div
            key={job.jobno}
            className={`week-row${job.flip ? " flip" : ""} reveal`}
          >
            <figure>
              <img src={job.img} alt={job.alt} loading="lazy" />
            </figure>
            <div>
              <p className="jobno">{job.jobno}</p>
              <h3>{job.title}</h3>
              <p>{job.desc}</p>
              <ul className="checks">
                {job.checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
