import {Clock3} from "lucide-react";
import type {SiteCopy} from "../types";
import schedule from "@/config/afterschool-schedule.json";

export function AfterschoolSchedule({copy}:{copy:SiteCopy}){
 const labels=[copy.afterschoolPeriod1,copy.afterschoolPeriod2];
 return <section className="afterschool-schedule" aria-labelledby="afterschool-schedule-heading">
  <div className="afterschool-heading"><Clock3 size={21} aria-hidden="true"/><h2 id="afterschool-schedule-heading">{copy.afterschoolSchedule}</h2></div>
  <div className="afterschool-periods">{schedule.periods.map(({start,end},i)=><div className="afterschool-period" key={start}><span>{labels[i]}</span><strong><time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time></strong></div>)}</div>
  <p className="afterschool-note">{copy.afterschoolScheduleNote}</p>
 </section>;
}
