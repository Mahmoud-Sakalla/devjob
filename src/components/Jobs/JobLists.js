import { Link } from "react-router-dom";
import jobs from "../../data/data";
import { useState } from "react";



function JobLists() {

    const [jobsData , setJobs ] = useState(jobs);
    const [locationState , setLocation ] = useState("");
    const [compnies , setCompnies ] = useState("");


    const filterJobData = (e) => {

        const filterValue = e.target.value;
        
        let data ;
        switch(filterValue){
            case "Full Time":
                    data = jobs.filter((j) =>
                    j.contract === filterValue
                    );
                break;
            case "Part Time" :
                    data = jobs.filter((j) =>
                    j.contract === filterValue
                    )
                break;
            case "Freelance" :
                data = jobs.filter((j) =>
                j.contract === filterValue
                )
            break;
            case "Contract" :
                data = jobs.filter((j) =>
                j.contract === filterValue
                )
            break;
            default:
                    data = jobs;
        }
        setJobs(data);
    }

    const filterLocation = () => {
        const afterFilter = jobs.filter((c) => ( c.location.toLowerCase().includes(locationState.toLowerCase() ) ) );
        setJobs(afterFilter);
    }

    const filterCompnies = () => {
        const afterFilter = jobs.filter((c) => ( c.position.toLowerCase().includes(compnies.toLowerCase() ) ) );
        setJobs(afterFilter);
    }

    return(
        <div className="joblists">
            <div className="container">

                <div className="filter">
                    <div className="child-one">
                        <input type="text" placeholder="Search by title , companies" onChange={(e) => { setCompnies(e.target.value);  filterCompnies(); if(e.target.value === "") setJobs(jobs)     } } />
                    </div>  
                    <div className="child-two">
                        <input type="text" className="comp" placeholder="Search by location" onChange={(e) => setLocation(e.target.value) } />
                        <button className="btn" onClick={filterLocation}>Search</button>
                    </div> 
                    <div className="child-three">
                        <select onChange={filterJobData}>
                            <option value="Filter Job By">Filter Job By</option>
                            <option value="Full Time">Full Time</option>
                            <option value="Part Time">Part Time</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Contract">Contract</option>
                        </select>
                    </div>
                </div>

                <div className="jobs">
                    {jobsData.map((job) => (
                        <div className="job">
                            <img src={job.logo} alt="..." />
                            <div className="job-text">
                                <p>{job.postedAt} - {job.contract}</p>
                                <Link className="position" to={`/jobs/${job.position}`}>{job.position}</Link>  {/*    ليش ما رضي ب job.id  job.position مراجعة   */}
                                <p>{job.company}</p>
                            </div>
                            <p>Location: <span>{job.location}</span> </p>
                        </div>
                    ))}
                </div>  
            </div>
        </div>
    );
}

export default JobLists ;