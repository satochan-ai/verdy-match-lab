import type { Competition, ScheduleMatch, UpcomingFixture } from "@/types/domain";

/**
 * MATCH SCHEDULE用の軽量fixtureデータ。東京ヴェルディトップチームの公式戦のみを対象とする
 * （lib/mock/matches.tsのisDemoな検証用試合はここに一切含めない＝設計上のdemo隔離）。
 * 情報は東京ヴェルディ公式サイト（https://www.verdy.co.jp/match/）で確認できた範囲のみを登録し、
 * 節数・ラウンドが未確認の試合はroundを設定しない。
 */
export const scheduleMatches: ScheduleMatch[] = [
  {
    id: "sched-match-1",
    competition: "j1",
    round: "第2節",
    kickoffAt: "2026-08-14T19:00:00+09:00",
    venue: "ＭＵＦＧスタジアム（国立競技場）",
    isVerdyHome: true,
    opponentName: "柏レイソル",
    status: "finished",
    homeScore: 1,
    awayScore: 3,
    detailMatchId: "match-1",
  },
  {
    id: "sched-match-0",
    competition: "j1",
    round: "第1節",
    kickoffAt: "2026-08-09T18:00:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "川崎フロンターレ",
    status: "finished",
    homeScore: 1,
    awayScore: 1,
    detailMatchId: "match-0",
  },
  {
    id: "sched-match-7",
    competition: "j1",
    round: "第3節",
    kickoffAt: "2026-08-22T18:30:00+09:00",
    venue: "ＪＦＥ晴れの国スタジアム",
    isVerdyHome: false,
    opponentName: "ファジアーノ岡山",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    detailMatchId: "match-7",
  },
  {
    id: "sched-emperor-cup-2",
    competition: "emperor_cup",
    round: "2回戦",
    kickoffAt: "2026-08-26T18:30:00+09:00",
    venue: "味の素フィールド西が丘",
    isVerdyHome: true,
    opponentName: "ザスパ群馬",
    status: "finished",
    homeScore: 4,
    awayScore: 1,
    detailMatchId: "match-8",
  },
  {
    id: "sched-kashima",
    competition: "j1",
    // 公式クラブスケジュール（https://www.jleague.jp/club/tokyov/、Phase 6-I.5確認）で
    // "seasonText":"第4節" を確認。
    round: "第4節",
    kickoffAt: "2026-08-29T19:00:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "鹿島アントラーズ",
    status: "finished",
    homeScore: 0,
    awayScore: 2,
    detailMatchId: "match-9",
  },
  {
    id: "sched-kobe",
    competition: "j1",
    // 節数は公式日程（Phase 6-C.6反映）で "第5節" を確認。
    round: "第5節",
    kickoffAt: "2026-09-02T19:00:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "ヴィッセル神戸",
    status: "finished",
    homeScore: 0,
    awayScore: 2,
    detailMatchId: "match-10",
  },
  {
    id: "sched-cerezo",
    competition: "j1",
    round: "第6節",
    kickoffAt: "2026-09-06T19:00:00+09:00",
    venue: "YANMAR HANASAKA STADIUM",
    isVerdyHome: false,
    opponentName: "セレッソ大阪",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    detailMatchId: "match-11",
  },
  {
    id: "sched-levain-1st",
    competition: "levain_cup",
    round: "1回戦",
    kickoffAt: "2026-09-09T18:30:00+09:00",
    venue: "平和堂ＨＡＴＯスタジアム",
    isVerdyHome: false,
    opponentName: "レイラック滋賀FC",
    status: "finished",
    homeScore: 0,
    awayScore: 1,
    detailMatchId: "match-12",
  },
  {
    id: "sched-chiba",
    competition: "j1",
    round: "第7節",
    kickoffAt: "2026-09-13T18:00:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "ジェフユナイテッド千葉",
    status: "finished",
    homeScore: 1,
    awayScore: 1,
    detailMatchId: "match-13",
  },
  {
    id: "sched-urawa",
    competition: "j1",
    round: "第8節",
    kickoffAt: "2026-09-19T18:30:00+09:00",
    venue: "埼玉スタジアム2002",
    isVerdyHome: false,
    opponentName: "浦和レッズ",
    status: "finished",
    homeScore: 3,
    awayScore: 1,
    detailMatchId: "match-14",
  },
  {
    id: "sched-levain-tosu",
    competition: "levain_cup",
    // 東京ヴェルディ公式（https://www.verdy.co.jp/match/schedule/）で確認できた
    // 「2026/27 Jリーグ ヤマザキビスケット ルヴァンカップ 1stラウンド」の「2回戦」。
    round: "1stラウンド 2回戦",
    kickoffAt: "2026-09-29T19:00:00+09:00",
    venue: "駅前不動産スタジアム",
    isVerdyHome: false,
    opponentName: "サガン鳥栖",
    // 延長戦の末 サガン鳥栖 2-1 東京V（スコアは延長を含む最終スコア）。
    status: "finished",
    homeScore: 2,
    awayScore: 1,
    // 予想スタメン2案と公式結果を持つ詳細ページ（match-15）へ紐付ける。
    detailMatchId: "match-15",
    opponentRecentMatches: [
      { date: "2026-08-29", competition: "J2", homeAway: "A", opponent: "横浜FC", scoreFor: 2, scoreAgainst: 2, result: "D" },
      { date: "2026-09-02", competition: "ルヴァン杯", homeAway: "A", opponent: "奈良クラブ", scoreFor: 2, scoreAgainst: 1, result: "W" },
      { date: "2026-09-05", competition: "J2", homeAway: "H", opponent: "宮崎", scoreFor: 2, scoreAgainst: 0, result: "W" },
      { date: "2026-09-12", competition: "J2", homeAway: "A", opponent: "今治", scoreFor: 0, scoreAgainst: 1, result: "L" },
      { date: "2026-09-19", competition: "J2", homeAway: "H", opponent: "いわき", scoreFor: 1, scoreAgainst: 3, result: "L" },
    ],
  },
  {
    id: "sched-emperor-tottori",
    detailMatchId: "sched-emperor-tottori",
    competition: "emperor_cup",
    round: "3回戦",
    kickoffAt: "2026-10-07T19:00:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: false,
    opponentName: "ガイナーレ鳥取",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
  },
  {
    id: "sched-hiroshima",
    competition: "j1",
    round: "第9節",
    kickoffAt: "2026-10-11T15:03:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "サンフレッチェ広島",
    status: "finished",
    homeScore: 0, awayScore: 2, detailMatchId: "sched-hiroshima",
  },
  {
    id: "sched-fc-tokyo",
    competition: "j1",
    round: "第10節",
    kickoffAt: "2026-10-17T14:03:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "FC東京",
    status: "finished",
    homeScore: 0, awayScore: 4, detailMatchId: "sched-fc-tokyo",
  },
  // 第11節以降は東京ヴェルディ公式「2026/27シーズン試合一覧」
  // （https://www.verdy.co.jp/match/schedule/）で2026-10-10に確認した確定日程。
  {
    id: "sched-yokohama-fm",
    competition: "j1",
    round: "第11節",
    kickoffAt: "2026-10-21T19:03:00+09:00",
    venue: "ＭＵＦＧスタジアム",
    isVerdyHome: false,
    opponentName: "横浜F・マリノス",
    status: "finished",
    // アウェイ戦のためhome＝横浜F・マリノス側のスコア（公式 2-2）。
    homeScore: 2, awayScore: 2, detailMatchId: "sched-yokohama-fm",
  },
  {
    id: "sched-fukuoka",
    competition: "j1",
    round: "第12節",
    kickoffAt: "2026-10-24T15:03:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "アビスパ福岡",
    status: "finished",
    // ホーム戦のためhome＝東京ヴェルディ側のスコア（公式 3-1）。
    homeScore: 3, awayScore: 1, detailMatchId: "sched-fukuoka",
  },
  {
    id: "sched-nagasaki",
    competition: "j1",
    round: "第13節",
    kickoffAt: "2026-11-01T14:03:00+09:00",
    venue: "PEACE STADIUM Connected by SoftBank",
    isVerdyHome: false,
    opponentName: "V・ファーレン長崎",
    status: "finished",
    homeScore: 1, awayScore: 2, detailMatchId: "sched-nagasaki",
  },
  {
    id: "sched-shimizu",
    competition: "j1",
    round: "第14節",
    kickoffAt: "2026-11-07T13:03:00+09:00",
    venue: "ＩＡＩスタジアム日本平",
    isVerdyHome: false,
    opponentName: "清水エスパルス",
    status: "finished",
    homeScore: 0, awayScore: 1, detailMatchId: "sched-shimizu",
  },
  {
    // Jリーグ公式試合記録 https://data.j-league.or.jp/SFMS02/?match_card_id=34657
    id: "sched-nagoya",
    competition: "j1",
    round: "第15節",
    kickoffAt: "2026-11-21T14:03:00+09:00",
    venue: "味の素スタジアム",
    isVerdyHome: true,
    opponentName: "名古屋グランパス",
    status: "finished",
    homeScore: 0, awayScore: 0, detailMatchId: "sched-nagoya",
  },
  // Jリーグ公式データ（2026-11-11確認）: https://data.j-league.or.jp/SFMS01/search?competition_years=2026&home_away_select=0&team_ids=4
  { id: "sched-mito", competition: "j1", round: "第16節", kickoffAt: "2026-11-25T19:03:00+09:00", venue: "水戸信用金庫スタジアム", isVerdyHome: false, opponentName: "水戸ホーリーホック", status: "finished", homeScore: 1, awayScore: 0, detailMatchId: "sched-mito" },
  // Jリーグ公式 https://www.jleague.jp/match/j1/2026/112927/
  { id: "sched-machida-j1", competition: "j1", round: "第17節", kickoffAt: "2026-11-29T16:03:00+09:00", venue: "町田GIONスタジアム", isVerdyHome: false, opponentName: "FC町田ゼルビア", status: "finished", homeScore: 4, awayScore: 1, detailMatchId: "sched-machida-j1" },
  { id: "sched-kyoto", competition: "j1", round: "第18節", kickoffAt: "2026-12-05T14:03:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "京都サンガF.C.", status: "finished", homeScore: 1, awayScore: 0, detailMatchId: "sched-kyoto" },
  // JFA公式（2026-11-11確認）: https://www.jfa.jp/match/emperorscup_2026/match_page/m77.html
  { id: "sched-machida-emperor", competition: "emperor_cup", round: "ラウンド16", kickoffAt: "2026-12-09T18:30:00+09:00", venue: "町田GIONスタジアム", isVerdyHome: false, opponentName: "FC町田ゼルビア", status: "finished", homeScore: 3, awayScore: 2, detailMatchId: "sched-machida-emperor" },
  // 東京V公式の2026/27シーズン日程 https://www.verdy.co.jp/match/schedule/2026
  { id: "sched-gamba-j1", competition: "j1", round: "第19節", kickoffAt: "2026-12-12T16:03:00+09:00", venue: "パナソニック スタジアム 吹田", isVerdyHome: false, opponentName: "ガンバ大阪", status: "finished", homeScore: 1, awayScore: 0, detailMatchId: "sched-gamba-j1" },
  // Jリーグ公式 https://www.jleague.jp/match/j1/2026/121901/
  { id: "sched-kashima-away", competition: "j1", round: "第20節", kickoffAt: "2026-12-19T15:03:00+09:00", venue: "ＭＵＦＧスタジアム", isVerdyHome: false, opponentName: "鹿島アントラーズ", status: "finished", homeScore: 2, awayScore: 1, detailMatchId: "sched-kashima-away" },
  // https://www.verdy.co.jp/news/15372
  { id: "sched-urawa-2027", competition: "j1", round: "第21節", kickoffAt: "2027-02-14T14:00:00+09:00", venue: "ＭＵＦＧスタジアム", isVerdyHome: true, opponentName: "浦和レッズ", status: "scheduled" },
  // 東京ヴェルディ公式 https://www.verdy.co.jp/match/schedule/
  { id: "sched-hiroshima-2027", competition: "j1", round: "第22節", kickoffAt: "2027-02-20T15:00:00+09:00", venue: "エディオンピースウイング広島", isVerdyHome: false, opponentName: "サンフレッチェ広島", status: "scheduled" },
  { id: "sched-kyoto-2027", competition: "j1", round: "第23節", kickoffAt: "2027-02-28T15:00:00+09:00", venue: "サンガスタジアム by ＫＹＯＣＥＲＡ", isVerdyHome: false, opponentName: "京都サンガF.C.", status: "scheduled" },
  { id: "sched-yokohama-fm-2027", competition: "j1", round: "第24節", kickoffAt: "2027-03-06T15:00:00+09:00", venue: "ＭＵＦＧスタジアム", isVerdyHome: true, opponentName: "横浜F・マリノス", status: "scheduled" },
  { id: "sched-chiba-2027", competition: "j1", round: "第25節", kickoffAt: "2027-03-10T19:00:00+09:00", venue: "フクダ電子アリーナ", isVerdyHome: false, opponentName: "ジェフユナイテッド千葉", status: "scheduled" },
  { id: "sched-mito-2027", competition: "j1", round: "第26節", kickoffAt: "2027-03-13T15:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "水戸ホーリーホック", status: "scheduled" },
  { id: "sched-kashiwa-2027", competition: "j1", round: "第27節", kickoffAt: "2027-03-20T16:00:00+09:00", venue: "三協フロンテア柏スタジアム", isVerdyHome: false, opponentName: "柏レイソル", status: "scheduled" },
  { id: "sched-machida-2027", competition: "j1", round: "第28節", kickoffAt: "2027-04-03T15:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "FC町田ゼルビア", status: "scheduled" },
  { id: "sched-gamba-2027", competition: "j1", round: "第29節", kickoffAt: "2027-04-10T15:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "ガンバ大阪", status: "scheduled" },
  { id: "sched-kawasaki-2027", competition: "j1", round: "第30節", kickoffAt: "2027-04-17T17:00:00+09:00", venue: "Ｕｖａｎｃｅとどろきスタジアム　ｂｙ　Ｆｕｊｉｔｓｕ", isVerdyHome: false, opponentName: "川崎フロンターレ", status: "scheduled" },
  { id: "sched-shimizu-2027", competition: "j1", round: "第31節", kickoffAt: "2027-04-24T14:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "清水エスパルス", status: "scheduled" },
  { id: "sched-fukuoka-2027", competition: "j1", round: "第32節", kickoffAt: "2027-04-29T14:00:00+09:00", venue: "ベスト電器スタジアム", isVerdyHome: false, opponentName: "アビスパ福岡", status: "scheduled" },
  { id: "sched-cerezo-2027", competition: "j1", round: "第33節", kickoffAt: "2027-05-04T15:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "セレッソ大阪", status: "scheduled" },
  { id: "sched-fc-tokyo-2027", competition: "j1", round: "第34節", kickoffAt: "2027-05-09T14:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: false, opponentName: "FC東京", status: "scheduled" },
  { id: "sched-kobe-2027", competition: "j1", round: "第35節", kickoffAt: "2027-05-15T15:00:00+09:00", venue: "ノエビアスタジアム神戸", isVerdyHome: false, opponentName: "ヴィッセル神戸", status: "scheduled" },
  { id: "sched-nagasaki-2027", competition: "j1", round: "第36節", kickoffAt: "2027-05-22T14:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "V・ファーレン長崎", status: "scheduled" },
  { id: "sched-okayama-2027", competition: "j1", round: "第37節", kickoffAt: "2027-05-29T14:00:00+09:00", venue: "味の素スタジアム", isVerdyHome: true, opponentName: "ファジアーノ岡山", status: "scheduled" },
  { id: "sched-nagoya-2027", competition: "j1", round: "第38節", kickoffAt: "2027-06-06T14:00:00+09:00", venue: "パロマ瑞穂スタジアム", isVerdyHome: false, opponentName: "名古屋グランパス", status: "scheduled" },
];

export function getPreviousMatches(limit = 5): ScheduleMatch[] {
  return scheduleMatches
    .filter((m) => m.status === "finished")
    .sort((a, b) => new Date(b.kickoffAt).getTime() - new Date(a.kickoffAt).getTime())
    .slice(0, limit);
}

export function getUpcomingMatches(limit = 5): ScheduleMatch[] {
  return scheduleMatches
    .filter((m) => m.status !== "finished")
    .sort((a, b) => new Date(a.kickoffAt).getTime() - new Date(b.kickoffAt).getTime())
    .slice(0, limit);
}

/**
 * ScheduleMatch["competition"]（内部enum）→ fixtureMeta.competition（表示用正式名称）変換。
 * TOPのMatch.fixtureMeta（lib/mock/matches.ts）で既に使っている表記と揃える
 * （j1/emperor_cupは既存match-7・match-8のfixtureMetaと同一文言）。
 */
const competitionFullName: Record<Competition, string> = {
  j1: "2026 J1リーグ",
  emperor_cup: "天皇杯 JFA 第106回全日本サッカー選手権大会",
  levain_cup: "ルヴァン",
};

function formatFixtureDateLabel(iso: string) {
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(d);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("month")}.${part("day")} ${part("weekday").toUpperCase()}`;
}

function formatFixtureKickoffLabel(iso: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

/**
 * TOP TEAMのNEXT 5表示用アダプター。scheduleMatches（source of truth）を
 * BELEZA/U-21と共通のUpcomingFixture形状へ変換するだけで、新しい試合データは作らない。
 */
function toUpcomingFixture(item: ScheduleMatch): UpcomingFixture {
  return {
    id: item.id,
    dateLabel: formatFixtureDateLabel(item.kickoffAt),
    kickoffLabel: formatFixtureKickoffLabel(item.kickoffAt),
    fixtureMeta: {
      competition: competitionFullName[item.competition],
      roundLabel: item.round,
    },
    isHome: item.isVerdyHome,
    opponentName: item.opponentTbd ? "対戦相手未定" : item.opponentName,
    venue: item.venue,
  };
}

export function getUpcomingFixtures(limit = 5): UpcomingFixture[] {
  return getUpcomingMatches(limit).map(toUpcomingFixture);
}
