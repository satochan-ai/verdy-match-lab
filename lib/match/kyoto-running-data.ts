/** Football LABの試合終了時チーム値。距離は精度を保つためメートルで保存。 */
export type RunningMatch = { date: string; opponent: string; home: boolean; score: string; distanceM: number | null; sprints: number | null; opponentDistanceM: number | null; opponentSprints: number | null; url: string };
const report = (team: string, date: string) => `https://www.football-lab.jp/${team}/report?year=2026&month=${date.slice(5,7)}&date=${date.slice(8,10)}`;
export const verdyRunning: RunningMatch[] = [
 {date:"2026-11-01",opponent:"長崎",home:false,score:"2–1",distanceM:118800,sprints:111,opponentDistanceM:113051,opponentSprints:108,url:report("tk-v","2026-11-01")},
 {date:"2026-11-07",opponent:"清水",home:false,score:"1–0",distanceM:112805,sprints:99,opponentDistanceM:110411,opponentSprints:106,url:report("tk-v","2026-11-07")},
 {date:"2026-11-21",opponent:"名古屋",home:true,score:"0–0",distanceM:117245,sprints:134,opponentDistanceM:112058,opponentSprints:127,url:report("tk-v","2026-11-21")},
 {date:"2026-11-25",opponent:"水戸",home:false,score:"0–1",distanceM:113166,sprints:106,opponentDistanceM:119225,opponentSprints:122,url:report("tk-v","2026-11-25")},
 {date:"2026-11-29",opponent:"町田",home:false,score:"1–4",distanceM:122388,sprints:111,opponentDistanceM:120773,opponentSprints:115,url:report("tk-v","2026-11-29")},
];
export const kyotoRunning: RunningMatch[] = [
 {date:"2026-10-24",opponent:"G大阪",home:false,score:"2–2",distanceM:112156,sprints:116,opponentDistanceM:104839,opponentSprints:93,url:report("kyot","2026-10-24")},
 {date:"2026-10-31",opponent:"清水",home:true,score:"2–0",distanceM:117293,sprints:144,opponentDistanceM:114245,opponentSprints:129,url:report("kyot","2026-10-31")},
 {date:"2026-11-07",opponent:"名古屋",home:false,score:"2–0",distanceM:113283,sprints:114,opponentDistanceM:108576,opponentSprints:101,url:report("kyot","2026-11-07")},
 {date:"2026-11-21",opponent:"浦和",home:true,score:"2–1",distanceM:117423,sprints:125,opponentDistanceM:119594,opponentSprints:163,url:report("kyot","2026-11-21")},
 {date:"2026-11-28",opponent:"C大阪",home:true,score:"4–1",distanceM:119552,sprints:130,opponentDistanceM:116598,opponentSprints:119,url:report("kyot","2026-11-28")},
];
/** 欠損はゼロにせず、項目ごとに実測値のみを集計する。 */
export function mean(values: (number | null)[]): number | null {
 const available = values.filter((value): value is number => value !== null && Number.isFinite(value));
 return available.length ? available.reduce((sum, value) => sum + value, 0) / available.length : null;
}
export function runningAverage(matches: RunningMatch[]) {
 return { distanceM: mean(matches.map(match => match.distanceM)), sprints: mean(matches.map(match => match.sprints)) };
}
