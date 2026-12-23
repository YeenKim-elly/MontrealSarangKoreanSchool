import {Clock3} from "lucide-react";
import type {SiteCopy} from "../types";
import schedule from "@/config/afterschool-schedule.json";

export function AfterschoolSchedule({copy}:{copy:SiteCopy}){
 const labels=[copy.afterschoolPeriod1,copy.afterschoolPeriod2];
 return <div className="afterschool-card" data-info="afterschool">
  <Clock3 aria-hidden="true"/><div>
   <span id="afterschool-schedule-heading">{copy.afterschoolSchedule}</span>
   <div className="afterschool-periods">{schedule.periods.map(({start,end},i)=><strong className="afterschool-period" key={start}><span className="afterschool-period-label">{labels[i]}</span><span className="afterschool-period-time"><time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time></span></strong>)}</div>
   <p className="afterschool-note"><b className="afterschool-closure-note" data-afterschool-closure="true">{copy.afterschoolClosureNote}</b> {copy.afterschoolScheduleNote}</p>
  </div>
 </div>;
}
