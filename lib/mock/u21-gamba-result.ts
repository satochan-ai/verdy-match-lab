import type { MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "@/types/domain";
import type { U21MatchReport, U21OfficialLineup } from "./u21";

export const u21GambaSources = {
  match: "https://www.jleague.jp/match/u-21/2026/112207/",
  record: "https://data.j-league.or.jp/SFMS02/?match_card_id=35145",
  club: "https://www.gamba-osaka.net/c/game/2627/1077.html",
};

export const u21GambaMatch = {
  id: "u21-next-6",
  status: "finished" as const,
  competition: "2026/27 U-21 Jリーグ 交流戦ラウンド 第2節",
  kickoffAt: "2026-11-22T14:00:00+09:00",
  kickoffLabel: "14:00",
  venue: "パナソニック スタジアム 吹田",
  isVerdyHome: false,
  homeTeamName: "U-21ガンバ大阪",
  awayTeamName: "東京ヴェルディU-21",
  homeScore: 2,
  awayScore: 3,
  scheduleNote: "2026年11月22日（日）／ 前半 1–2 ／ 後半 1–1（G大阪－東京V）",
};

export const u21GambaOfficialRecord: OfficialMatchRecord = {
  kickoff: "14:03",
  attendance: 805,
  weather: "晴",
  temperature: "13.1℃",
  humidity: "39%",
  referee: "原田 雅士",
  assistantReferees: ["古田 鉱", "杉本 隼乙"],
  fourthOfficial: "西尾 憲太",
  sourceUrl: u21GambaSources.record,
};

const home = u21GambaMatch.homeTeamName;
const away = u21GambaMatch.awayTeamName;

export const u21GambaGoals: MatchGoal[] = [
  { minute: "24'", scorer: "加賀野 統", team: home },
  { minute: "33'", scorer: "川村 楽人", team: away },
  { minute: "41'", scorer: "川村 楽人", team: away },
  { minute: "61'", scorer: "中積 爲", team: home },
  { minute: "90+5'", scorer: "仲山 獅恩", team: away },
];

export const u21GambaHomeOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["31 張 奥林"],
    DF: ["46 村田 康輔", "19 池谷 銀姿郎", "45 丸岡 海太", "54 嶋岡 陽大"],
    MF: ["59 坂井 雄真", "58 深江 龍明", "61 城阪 光喜", "32 吉原 優輝", "64 加賀野 統"],
    FW: ["37 中積 爲"],
  },
  bench: {
    GK: ["43 野畑 優真"],
    DF: ["52 竹原 玲音", "53 岡元 侑大"],
    MF: ["56 藤井 英翔", "55 笠井 直樹"],
    FW: ["62 三村 走太", "9 林 大地"],
  },
};

export const u21GambaAwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["41 中村 圭佑"],
    DF: ["85 渡邉 春来", "28 山本 丈偉", "86 カマラ シェック セザール"],
    MF: ["42 今井 健人", "24 仲山 獅恩", "88 木下 晴天", "30 川村 楽人"],
    FW: ["27 白井 亮丞", "51 大藤 颯太", "38 神田 奏真"],
  },
  bench: {
    GK: ["91 高居 丈流"],
    DF: ["99 庄司 瑛人"],
    MF: ["94 植月 瑛大"],
    FW: ["97 七久保 優"],
  },
};

// 村田→竹原はData Site採録。城阪→林はＪリーグ公式速報の後半45分を採録。
export const u21GambaSubstitutions: MatchSubstitution[] = [
  { minute: "62'", team: home, playerOut: "村田 康輔", playerIn: "竹原 玲音" },
  { minute: "62'", team: home, playerOut: "丸岡 海太", playerIn: "岡元 侑大" },
  { minute: "62'", team: home, playerOut: "深江 龍明", playerIn: "藤井 英翔" },
  { minute: "62'", team: home, playerOut: "嶋岡 陽大", playerIn: "笠井 直樹" },
  { minute: "71'", team: home, playerOut: "坂井 雄真", playerIn: "三村 走太" },
  { minute: "90'", team: home, playerOut: "城阪 光喜", playerIn: "林 大地" },
];

export const u21GambaCards: MatchCard[] = [
  { minute: "90'", player: "三村 走太", team: home, type: "yellow" },
  { minute: "90+4'", player: "岡元 侑大", team: home, type: "yellow" },
];

export const u21GambaStats = [
  { label: "シュート", home: 8, away: 19 },
  { label: "オフサイド", home: 4, away: 5 },
  { label: "コーナーキック", home: 2, away: 6 },
  { label: "フリーキック", home: 19, away: 14 },
  { label: "警告", home: u21GambaCards.length, away: 0 },
  { label: "退場", home: 0, away: 0 },
];

/** 試合詳細のレポート。スタッツ・交代時間は公式資料、レビュー・編集部の見方は編集コンテンツ。 */
export const u21GambaReport: U21MatchReport = {
  homeTeamName: home,
  goals: u21GambaGoals,
  stats: {
    title: "公式スタッツ",
    homeLabel: "G大阪",
    awayLabel: "東京V",
    rows: u21GambaStats,
  },
  review: {
    title: "川村楽人が前半2得点。仲山獅恩の90+5分弾でガンバ大阪に競り勝つ",
    paragraphs: [
      "24分に加賀野統に先制を許した東京Vは、33分と41分に川村楽人が決め、前半のうちに逆転した。61分には中積爲に決められ、2–2に追いつかれた。",
      "試合全体で東京Vはシュート19本、CK6本。G大阪はシュート8本、CK2本だった。90+5分に仲山獅恩が決勝点を挙げ、東京Vが3–2で交流戦ラウンド第2節を制した。",
    ],
    editorialView: "シュート数で大きく上回った東京Vは、前半に一度リードを奪い、追いつかれた後も勝ち越し点を求める展開になった。二度目のリードを奪ったのは後半追加時間で、その1点が勝敗を分けた。",
  },
  supplement: {
    paragraphs: [
      "東京Vの交代・警告・退場は各0件。先発と控えは公式記録の登録ポジション順で掲載しています。",
      "城阪光喜から林大地への交代はJリーグ公式速報の90分を採用しました。Data SiteとG大阪公式の交代一覧では71分です。村田康輔から竹原玲音への交代はData SiteとG大阪公式の62分を採用しました。Jリーグ公式速報では71分です。",
    ],
    links: [
      { label: "Jリーグ公式試合ページ", href: u21GambaSources.match },
      { label: "Data Site 公式記録", href: u21GambaSources.record },
      { label: "ガンバ大阪公式速報", href: u21GambaSources.club },
    ],
  },
};
