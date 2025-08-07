import { useParams } from "react-router-dom";

import jobs from "../../data/data";


function JobDetails(){

    const param =useParams();

    const job = jobs.find((job) => 
        job.position === param.positionJobs
    );

return(
    <div className="job-details">
        <div className="container">
                <div className="company">
                    <h2>{job.company}</h2>
                    <button>Company Site</button>                
                </div>

                <div className="job">
                    <div className="job-text">
                                <p>{job.postedAt} - {job.contract}</p>
                                <h2 className="position">{job.position}</h2>
                                <span>{job.location}</span>
                    </div>
                    <button>Apply</button>
                </div>

                <div className="disc"><p>{job.desc}</p></div>

                <div className="requirements">
                    <h2>Requirements</h2>
                    <p>{job.requirements.reqTitle}</p>
                    <ul>
                        {job.requirements.reqItem.map((list) =>
                            <li>{list}</li>
                        )}
                    </ul>
                </div>

                <div className="responsibility">
                    <h2>What you will do?</h2>
                    <p>{job.responsibility.resTitle}</p>
                    <ol type="1">
                        {job.responsibility.resItem.map((list) =>
                            <li>{list}</li>
                        )}
                    </ol>
                </div>

        </div>
    </div>
);
}

export default JobDetails;