import type {
  FixtureMeta,
  MatchCard,
  MatchGoal,
  MatchStatus,
  MatchSubstitution,
  OfficialMatchRecord,
  UpcomingFixture,
  PredictedLineup,
} from "@/types/domain";

/**
 * 東京ヴェルディU-21（U-21 Jリーグ）専用の軽量データ。
 * トップチーム用のMatch型・matches.tsとは意図的に分離する
 * （U-21はpredicted XI・戦術分析等を一切持たず、公式記録のみを扱う方針のため）。
 * matchIdはトップチームのmatch-0〜match-7と衝突しない専用の命名を用いる。
 * 出典：https://www.jleague.jp/special/u-21/ 、 https://www.jleague.jp/u-21/ 他（Phase 6-I調査）。
 *
 * 各定数（u21Match・u21Goals等）は「現在表示中の1試合」のスナップショットとして
 * 節ごとに上書きする設計（BELEZAと同じ方針）。古い節のデータはMatch番号サフィックス
 * を付けてこのファイル内に保持する。
 */

/**
 * === 東西リーグラウンド 第2節（U-21浦和レッズ戦）：現在表示中の1試合 ===
 * IDは既存のNEXT5エントリ「u21-next-1」をそのまま再利用する（重複作成しない）。
 * 出典：Jリーグ公式 https://www.jleague.jp/match/u-21/2026/091225/ （ユーザー確認済み、
 * 試合終了）。status: "finished"へ明示的に変更し、最終スコア・得点・交代・警告・
 * 公式試合記録を反映する。シュート数/CK/FK/オフサイド等は公式表示が「-」のため未確認
 * として登録しない（0で埋めない）。formationは前半0分の実配置が公式表示から確定できない
 * ため未設定のまま（推測禁止）。スタメン・ベンチはPR #67で登録済みのため変更しない。
 */
export const u21Match = {
  id: "u21-next-1",
  status: "finished" as MatchStatus,
  competition: "2026／27Ｕ-21Ｊリーグ 東西リーグラウンド 第2節",
  fixtureMeta: {
    competition: "2026/27 U-21 Jリーグ",
    stage: "東西リーグラウンド",
    roundLabel: "第2節",
  } satisfies FixtureMeta,
  kickoffAt: "2026-09-12T18:00:00+09:00",
  kickoffLabel: "18:00",
  scheduleNote: undefined as string | undefined,
  venue: "浦和駒場スタジアム",
  /** ヴェルディ視点の勝敗判定用（今節はAWAY）。 */
  isVerdyHome: false,
  homeTeamName: "U-21浦和レッズ",
  awayTeamName: "東京ヴェルディU-21",
  homeScore: 1 as number | undefined,
  awayScore: 2 as number | undefined,
};

/** 公式試合記録（J.LEAGUE Official Match Record）。出典：https://www.jleague.jp/match/u-21/2026/091225/ */
export const u21OfficialRecord: OfficialMatchRecord | undefined = {
  kickoff: "18:03",
  attendance: 2531,
  weather: "曇",
  temperature: "23.2℃",
  humidity: "84%",
  sourceUrl: "https://www.jleague.jp/match/u-21/2026/091225/",
};

export const u21Goals: MatchGoal[] = [
  { minute: "30'", scorer: "宮﨑 叶", team: "U-21浦和レッズ" },
  { minute: "56'", scorer: "白井 亮丞", team: "東京ヴェルディU-21" },
  { minute: "71'", scorer: "山田 剛綺", team: "東京ヴェルディU-21" },
];

/** 警告は浦和のみ2枚（公式試合経過確認）。退場は両チーム0のため追加のred card eventは作成しない。 */
export const u21Cards: MatchCard[] = [
  { minute: "68'", player: "高橋 温郎", team: "U-21浦和レッズ", type: "yellow" },
  { minute: "69'", player: "川内 太良", team: "U-21浦和レッズ", type: "yellow" },
];

export const u21Substitutions: MatchSubstitution[] = [
  { minute: "64'", team: "U-21浦和レッズ", playerIn: "西川 碧斗", playerOut: "蔦澤 洋紀" },
  { minute: "74'", team: "U-21浦和レッズ", playerIn: "菊池 大河", playerOut: "川内 太良" },
  { minute: "76'", team: "東京ヴェルディU-21", playerIn: "ゼイナー 大耀", playerOut: "山田 剛綺" },
  { minute: "86'", team: "東京ヴェルディU-21", playerIn: "植月 瑛大", playerOut: "キム ヒョンウ" },
  { minute: "88'", team: "東京ヴェルディU-21", playerIn: "七久保 優", playerOut: "川村 楽人" },
];

/**
 * position別の選手グループ。"背番号 選手名" 形式の文字列で保持する
 * （トップチームのOfficialLineups.tsxと同じ記法だが、依存関係は持たない
 * 独立したデータ）。
 */
type U21PositionGroups = {
  GK: string[];
  DF: string[];
  MF: string[];
  FW: string[];
};

export type U21OfficialLineup = {
  /** 開始時フォーメーション。公式に無い場合は観戦メモ等の出典を括弧で付け、無ければ未設定。 */
  formation?: string;
  starters: U21PositionGroups;
  bench: U21PositionGroups;
  /** 交代等による時間別の配置（任意）。出典を確認できた試合だけ設定し、推測では埋めない。 */
  formationPhases?: U21FormationPhases;
};

/**
 * 時間別の配置。rows は背番号で、GKから前線の順、各行は攻撃方向を上にしたときの左から右。
 * 背番号は同じ U21OfficialLineup の starters / bench に登録済みの選手に限る。
 */
export type U21FormationPhases = {
  /** 出典（例：「観戦メモ」）。見出しと注記に表示する。 */
  source: string;
  /** 配置に関する補足（例：登録ポジションと異なる起用）。無ければ未設定。 */
  note?: string;
  phases: { label: string; formation: string; rows: number[][] }[];
};

/**
 * U-21試合詳細のレポート（得点経過・スタッツ・レビュー・補足）。
 * 表示の違いはすべてこのデータで持ち、描画は components/match/U21MatchReport.tsx が担う。
 */
export type U21MatchReport = {
  /** 得点経過のスコア計算に使うホームチーム名（goals[].team と一致させる）。 */
  homeTeamName: string;
  /** assist は公式記録または出典付きの観戦メモにある得点だけ設定する。 */
  goals: MatchGoal[];
  stats: {
    /** 例：「公式スタッツ」「スタッツ（観戦メモ）」。出典に合わせる。 */
    title: string;
    homeLabel: string;
    awayLabel: string;
    rows: { label: string; home: number; away: number }[];
    /** 表の下に出す注記。無い場合は表示しない。 */
    note?: string;
  };
  review: { title: string; paragraphs: string[]; editorialView: string };
  supplement: { paragraphs: string[]; links: { label: string; href: string }[] };
};

/**
 * U-21浦和レッズ 公式スタメン・控え（Jリーグ公式ラインナップ、ユーザー確認済み）。
 * formationは公式開始時配置の根拠が無いため登録しない（推測禁止。ポジション区分内の
 * 選手登録順は公式ラインナップ表示順をそのまま維持し、左右配置として並べ替えない）。
 */
export const u21HomeOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["1 マルコム アレックス恵太"],
    DF: ["2 森泉 迅", "5 ルカ ディドゥリカ", "4 田中 義峯", "6 高橋 温郎"],
    MF: ["8 小川 直澄", "17 和田 武士", "10 蔦澤 洋紀", "7 宮﨑 叶", "14 川内 太良"],
    FW: ["9 中村 虎太郎"],
  },
  bench: {
    GK: ["12 佐藤 大翔"],
    DF: ["16 森井 琉生", "19 清水 遥平"],
    MF: ["11 石田 大翔", "13 西川 碧斗"],
    FW: [],
  },
};

/**
 * 東京ヴェルディU-21 公式スタメン・控え（Jリーグ公式ラインナップ、ユーザー確認済み）。
 * 公式ラインナップ表示はDF2/MF3/FW5だが、これは実際の開始フォーメーション
 * （例：2-3-5等）を意味しないため、formationは登録しない（推測禁止）。
 */
export const u21AwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["41 中村 圭佑"],
    DF: ["83 松田 陸", "99 庄司 瑛人"],
    MF: ["28 山本 丈偉", "42 今井 健人", "24 仲山 獅恩"],
    FW: ["27 白井 亮丞", "80 キム ヒョンウ", "51 大藤 颯太", "84 山田 剛綺", "30 川村 楽人"],
  },
  bench: {
    GK: ["91 高居 丈流"],
    DF: [],
    MF: ["94 植月 瑛大", "95 ゼイナー 大耀"],
    FW: ["97 七久保 優", "15 菊池 大河"],
  },
};

/** 東西リーグラウンド EAST 第3節（U-21清水エスパルス戦）公式ラインアップ。 */
export const u21ShimizuMatch = {
  id: "u21-next-2",
  status: "finished" as MatchStatus,
  competition: "2026／27Ｕ-21Ｊリーグ 東西リーグラウンド EAST 第3節",
  kickoffAt: "2026-09-20T14:03:00+09:00",
  kickoffLabel: "14:03",
  scheduleNote: undefined as string | undefined,
  venue: "AGFフィールド",
  isVerdyHome: true,
  homeTeamName: "東京ヴェルディU-21",
  awayTeamName: "U-21清水エスパルス",
  homeScore: 4,
  awayScore: 2,
};

export const u21ShimizuOfficialRecord: OfficialMatchRecord = {
  kickoff: "14:03",
  attendance: 487,
  weather: "雨",
  temperature: "23.7℃",
  humidity: "80%",
};

export const u21ShimizuGoals: MatchGoal[] = [
  { minute: "6'", scorer: "鈴木 奎吾", team: "U-21清水エスパルス" },
  { minute: "12'", scorer: "熊取谷 一星", team: "東京ヴェルディU-21" },
  { minute: "18'", scorer: "山田 剛綺", team: "東京ヴェルディU-21" },
  { minute: "52'", scorer: "小澤 煌志", team: "U-21清水エスパルス" },
  { minute: "60'", scorer: "山田 剛綺", team: "東京ヴェルディU-21" },
  { minute: "67'", scorer: "大藤 颯太", team: "東京ヴェルディU-21" },
];

// 同時刻の複数交代はIN/OUTの個別対応が確定できないため登録せず、
// 公式資料から一対一で確認できる75分の交代のみ保持する。
export const u21ShimizuSubstitutions: MatchSubstitution[] = [
  { minute: "75'", team: "東京ヴェルディU-21", playerIn: "田邉 秀斗", playerOut: "白井 亮丞" },
];

export const u21ShimizuHomeOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["41 中村 圭佑"], DF: ["83 松田 陸", "79 佐古 真礼"],
    MF: ["28 山本 丈偉", "42 今井 健人", "89 食野 壮磨", "24 仲山 獅恩"],
    FW: ["90 熊取谷 一星", "27 白井 亮丞", "84 山田 剛綺", "96 松橋 優安"],
  },
  bench: { GK: ["91 名和 優太朗"], DF: ["82 田邉 秀斗"], MF: ["30 川村 楽人"], FW: ["51 大藤 颯太", "80 キム ヒョンウ"] },
};

export const u21ShimizuAwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["71 猪越 優惟"], DF: ["39 日髙 華杜", "20 オム ジュヨン", "70 高木 践", "27 針生 涼太"],
    MF: ["41 鈴木 奎吾", "55 杉山 琥二郎", "62 小澤 煌志"], FW: ["33 土居 佑至", "58 澤田 卓磨", "97 大畑 凜生"],
  },
  bench: { GK: ["30 佐々木 智太郎"], DF: ["63 品竹 友哉", "66 大垣 徹平"], MF: ["57 鈴木 晴智", "61 河波 飛和"], FW: ["64 遠藤 優空", "60 佐野 丈梓"] },
};

/** U-21清水戦の東京V予想フォーメーション候補（公式配置ではない）。 */
export const u21ShimizuPredictedFormationOptions: PredictedLineup[] = [
  {
    formation: "3-4-2-1",
    starters: [
      { number: 41, name: "中村 圭佑", position: "GK" },
      { number: 79, name: "佐古 真礼", position: "DF" }, { number: 28, name: "山本 丈偉", position: "DF" }, { number: 83, name: "松田 陸", position: "DF" },
      { number: 96, name: "松橋 優安", position: "MF" }, { number: 24, name: "仲山 獅恩", position: "MF" }, { number: 89, name: "食野 壮磨", position: "MF" }, { number: 42, name: "今井 健人", position: "MF" },
      { number: 90, name: "熊取谷 一星", position: "MF" }, { number: 27, name: "白井 亮丞", position: "MF" }, { number: 84, name: "山田 剛綺", position: "FW" },
    ],
  },
  {
    formation: "4-4-2",
    starters: [
      { number: 41, name: "中村 圭佑", position: "GK" },
      { number: 96, name: "松橋 優安", position: "DF" }, { number: 79, name: "佐古 真礼", position: "DF" }, { number: 83, name: "松田 陸", position: "DF" }, { number: 42, name: "今井 健人", position: "DF" },
      { number: 24, name: "仲山 獅恩", position: "MF" }, { number: 89, name: "食野 壮磨", position: "MF" }, { number: 28, name: "山本 丈偉", position: "MF" }, { number: 90, name: "熊取谷 一星", position: "MF" },
      { number: 27, name: "白井 亮丞", position: "FW" }, { number: 84, name: "山田 剛綺", position: "FW" },
    ],
  },
];

/** 10/3川崎戦：ユーザー提供の公式確定結果。開始時フォーメーションは未確認。 */
export const u21KawasakiMatch = {
  id: "u21-next-3",
  status: "finished" as MatchStatus,
  competition: "2026／27Ｕ-21Ｊリーグ 東西リーグラウンド EAST 第4節",
  kickoffAt: "2026-10-03T15:03:00+09:00",
  kickoffLabel: "15:03",
  scheduleNote: undefined as string | undefined,
  venue: "Uvanceとどろきスタジアム by Fujitsu",
  isVerdyHome: false,
  homeTeamName: "U-21川崎フロンターレ",
  awayTeamName: "東京ヴェルディU-21",
  homeScore: 4,
  awayScore: 1,
};

export const u21KawasakiGoals: MatchGoal[] = [
  { minute: "5'", scorer: "持山 匡佑", team: u21KawasakiMatch.homeTeamName },
  { minute: "14'", scorer: "持山 匡佑", team: u21KawasakiMatch.homeTeamName },
  { minute: "39'", scorer: "神田 奏真", team: u21KawasakiMatch.awayTeamName },
  { minute: "78'", scorer: "山市 秀翔", team: u21KawasakiMatch.homeTeamName },
  { minute: "83'", scorer: "小林 悠", team: u21KawasakiMatch.homeTeamName },
];

// 東京V62・79分、川崎64分は同時刻複数交代。OUT/INの対応未確定のため未収録。
export const u21KawasakiSubstitutions: MatchSubstitution[] = [
  { minute: "22'", team: u21KawasakiMatch.awayTeamName, playerOut: "山田 剛綺", playerIn: "高居 丈流" },
  { minute: "46'", team: u21KawasakiMatch.homeTeamName, playerOut: "持山 匡佑", playerIn: "加藤 昊" },
  { minute: "66'", team: u21KawasakiMatch.homeTeamName, playerOut: "武内 勇人", playerIn: "廣瀬 寧生" },
  { minute: "76'", team: u21KawasakiMatch.homeTeamName, playerOut: "カイキ ケイロス", playerIn: "小林 悠" },
];

export const u21KawasakiCards: MatchCard[] = [
  { player: "中村 圭佑", team: u21KawasakiMatch.awayTeamName, type: "red" },
  // 由井航太は警告2枚による退場。既存型はsecond-yellowを区別できないためredで保持。
  { player: "由井 航太", team: u21KawasakiMatch.homeTeamName, type: "red" },
  { player: "山市 秀翔", team: u21KawasakiMatch.homeTeamName, type: "yellow" },
  { player: "川村 楽人", team: u21KawasakiMatch.awayTeamName, type: "yellow" },
];

export const u21KawasakiOfficialRecord: OfficialMatchRecord = {
  kickoff: "15:03",
  attendance: 9474,
  weather: "曇のち晴",
  temperature: "22.8℃",
  humidity: "56%",
};

export const u21KawasakiHomeOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["33 イ クンヒョン"],
    DF: ["30 野田 裕人", "35 對馬 羽琉", "2 松長根 悠仁", "31 渡邉 拓眞"],
    MF: ["26 由井 航太", "25 山市 秀翔", "24 武内 勇人", "20 持山 匡佑", "34 長 璃喜"],
    FW: ["93 カイキ ケイロス"],
  },
  bench: {
    GK: ["21 小村 風人"],
    DF: ["37 上野 煌士郎", "39 藤田 明日翔"],
    MF: ["16 木村 風斗", "32 加藤 昊"],
    FW: ["11 小林 悠", "36 廣瀬 寧生"],
  },
};

export const u21KawasakiAwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["41 中村 圭佑"],
    DF: ["83 松田 陸", "82 田邉 秀斗"],
    MF: ["28 山本 丈偉", "89 食野 壮磨", "24 仲山 獅恩", "42 今井 健人"],
    FW: ["27 白井 亮丞", "38 神田 奏真", "84 山田 剛綺", "94 松橋 優安"],
  },
  bench: {
    GK: ["91 高居 丈流"],
    DF: ["92 原田 爽潤"],
    MF: ["30 川村 楽人", "87 下吉 洸平"],
    FW: ["51 大藤 颯太", "80 キム ヒョンウ", "90 熊取谷 一星"],
  },
};

/**
 * === 東西リーグラウンド EAST 第1節（FC東京U-21戦）アーカイブ ===
 * 第2節（U-21浦和レッズ戦）が新たな「現在表示中の1試合」スナップショットになったため、
 * このファイルの他の定数群（u21Match等）から本節のデータを退避する。BELEZAのMatch番号
 * サフィックスと同じ方針：値は変更せず、名称にMatch1サフィックスを付けて保持する。
 * 詳細ページ（/u21/matches/[id]）はu21Matchの1件のみを描画する設計のため、本節の詳細
 * URL（u21-match-1）は退避後は到達不能になる（BELEZAのbelezaMatch1と同じ既知の制約）。
 */
export const u21Match1 = {
  id: "u21-match-1",
  status: "finished" as MatchStatus,
  competition: "2026／27Ｕ-21Ｊリーグ 東西リーグラウンド EAST 第1節",
  fixtureMeta: {
    competition: "2026/27 U-21 Jリーグ",
    stage: "東西リーグラウンド",
    roundLabel: "第1節",
  } satisfies FixtureMeta,
  /**
   * 雷雨の影響により、東京ヴェルディ公式発表でキックオフが19:00へ変更された
   * （当初18:00）。19:03と表記するJリーグ公式アプリ画面も確認されたが、
   * 東京ヴェルディ公式の開催案内（19:00キックオフ）を予定時刻として採用していた。
   * 実際の公式Kick Offは、Jリーグ公式試合記録（officialRecord.kickoff）で
   * 確認できる19:04が正。予定19:00と実績19:04を混同しないよう、
   * kickoffAt/kickoffLabelは予定時刻の記録として残し、実績はofficialRecordに分離する。
   */
  kickoffAt: "2026-08-22T19:00:00+09:00",
  kickoffLabel: "19:00",
  scheduleNote: "雷雨の影響により、キックオフ時刻が19:00に変更されました。",
  venue: "味の素フィールド西が丘",
  isVerdyHome: true,
  homeTeamName: "東京ヴェルディU-21",
  awayTeamName: "FC東京U-21",
  homeScore: 0,
  awayScore: 3,
};

/**
 * 公式試合記録（J.LEAGUE Official Match Record）で確認できた事実のみを登録する。
 * 出典：https://www.jleague.jp/match/u-21/2026/082229/（Phase 6-I.4確認）。
 */
export const u21Match1OfficialRecord: OfficialMatchRecord = {
  kickoff: "19:04",
  attendance: 1606,
  weather: "雨のち曇",
  temperature: "27.9℃",
  humidity: "90%",
  sourceUrl: "https://www.jleague.jp/match/u-21/2026/082229/",
};

export const u21Match1Goals: MatchGoal[] = [
  { minute: "10'", scorer: "永野 修都", team: "FC東京U-21" },
  { minute: "68'", scorer: "田中 希和", team: "FC東京U-21" },
  { minute: "84'", scorer: "田中 希和", team: "FC東京U-21" },
];

export const u21Match1Cards: MatchCard[] = [
  { minute: "38'", player: "木下 晴天", team: "東京ヴェルディU-21", type: "yellow" },
  { minute: "30'", player: "田中 遥大", team: "FC東京U-21", type: "yellow" },
];

/**
 * 公式試合記録の「後半○分」表記を、前半45分基準の絶対分表記へ変換して統一する
 * （得点記録で既に採用している表記方式と揃える）。後半45+1分はアディショナルタイム
 * 表記（90+1'）へ変換。時刻自体は公式記録の値をそのまま使用し、推測は行わない。
 */
export const u21Match1Substitutions: MatchSubstitution[] = [
  { minute: "45'", team: "FC東京U-21", playerIn: "相馬 陸人", playerOut: "永野 修都" },
  { minute: "74'", team: "東京ヴェルディU-21", playerIn: "川本 悠祐", playerOut: "下吉 洸平" },
  { minute: "74'", team: "東京ヴェルディU-21", playerIn: "沼田 晃人", playerOut: "川村 楽人" },
  { minute: "74'", team: "FC東京U-21", playerIn: "中野 寛基", playerOut: "友松 祐貴" },
  { minute: "84'", team: "東京ヴェルディU-21", playerIn: "若月 蓮", playerOut: "大藤 颯太" },
  { minute: "84'", team: "FC東京U-21", playerIn: "樋口 佳", playerOut: "小湊 絆" },
  { minute: "90+1'", team: "FC東京U-21", playerIn: "石村 琢人", playerOut: "橋本 凜来" },
  { minute: "90+1'", team: "FC東京U-21", playerIn: "オノノジュ 類主", playerOut: "田中 希和" },
];

/**
 * 公式発表済みのStarting XI・控え（Phase 6-I.3確認）。
 * formationは公式画面から確認できないため登録しない（推測禁止）。
 */
export const u21Match1HomeOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["41 中村 圭佑"],
    DF: ["86 カマラ シェック セザール", "85 渡邉 春来", "79 佐古 真礼"],
    MF: ["88 木下 晴天", "87 下吉 洸平", "42 今井 健人", "92 原田 爽潤"],
    FW: ["24 仲山 獅恩", "51 大藤 颯太", "30 川村 楽人"],
  },
  bench: {
    GK: ["91 名和 優太朗"],
    DF: ["96 渡部 直宏"],
    MF: ["90 川本 悠祐", "93 若月 蓮"],
    FW: ["98 沼田 晃人"],
  },
};

export const u21Match1AwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["58 後藤 亘"],
    DF: ["69 田中 遥大", "72 松野 泰知", "44 鈴木 楓", "61 橋本 凜来", "20 永野 修都"],
    MF: ["65 梶山 蓮翔", "21 菅原 悠太", "62 友松 祐貴", "38 田中 希和"],
    FW: ["25 小湊 絆"],
  },
  bench: {
    GK: ["37 渡邊 麻舟"],
    DF: ["55 石村 琢人", "70 相馬 陸人"],
    MF: ["60 中野 寛基", "64 オノノジュ 類主", "67 冨田 真隆"],
    FW: ["63 樋口 佳"],
  },
};

export type U21MatchResult = "win" | "draw" | "loss";

export interface U21SeasonHistoryEntry {
  id: string;
  dateLabel: string;
  round: string;
  homeTeamName: string;
  awayTeamName: string;
  homeScore: number;
  awayScore: number;
  /** 東京ヴェルディU-21から見た結果。 */
  result: U21MatchResult;
}

/**
 * 2026/27シーズンのU-21試合履歴。今季の試合のみを蓄積する（過去シーズンは混ぜない）。
 * 第2節（U-21浦和レッズ戦）は公式結果確認済みのため、確定結果としてここへ追加する。
 */
export const u21SeasonHistory: U21SeasonHistoryEntry[] = [
  {
    id: u21Match.id,
    dateLabel: "09.12",
    round: "第2節",
    homeTeamName: u21Match.homeTeamName,
    awayTeamName: u21Match.awayTeamName,
    homeScore: u21Match.homeScore!,
    awayScore: u21Match.awayScore!,
    result: "win",
  },
  {
    id: u21Match1.id,
    dateLabel: "08.22",
    round: "EAST 第1節",
    homeTeamName: u21Match1.homeTeamName,
    awayTeamName: u21Match1.awayTeamName,
    homeScore: u21Match1.homeScore,
    awayScore: u21Match1.awayScore,
    result: "loss",
  },
];

/**
 * 第2節終了後のNEXT 5（公式日程のみ）。U-21浦和レッズ戦はu21Match（現在表示中の1試合）へ
 * 昇格したため、重複登録を避けるためこの一覧からは外す。交流戦ラウンドの日程は公式発表
 * （2026-10-10確認）で確定済み。2027年開催分（日程候補のみ・会場未定）は登録しない。
 * 会場は公式確認できた場合のみ設定する。
 */
export const u21UpcomingMatches: UpcomingFixture[] = [
  {
    id: "u21-next-2",
    dateLabel: "09.20 SUN",
    kickoffLabel: "14:00",
    fixtureMeta: {
      competition: "2026/27 U-21 Jリーグ",
      stage: "東西リーグラウンド",
      roundLabel: "第3節",
    },
    isHome: true,
    opponentName: "U-21清水エスパルス",
  },
  {
    id: "u21-next-3",
    dateLabel: "10.03 SAT",
    kickoffLabel: u21KawasakiMatch.kickoffLabel,
    fixtureMeta: {
      competition: "2026/27 U-21 Jリーグ",
      stage: "東西リーグラウンド",
      roundLabel: "第4節",
    },
    isHome: false,
    opponentName: "U-21川崎フロンターレ",
  },
  {
    id: "u21-next-4",
    dateLabel: "10.17 SAT",
    kickoffLabel: "15:00",
    fixtureMeta: {
      competition: "2026/27 U-21 Jリーグ",
      stage: "東西リーグラウンド",
      roundLabel: "第5節",
    },
    isHome: false,
    opponentName: "U-21ジュビロ磐田",
    venue: "大久保G",
  },
  {
    id: "u21-next-5",
    dateLabel: "11.01 SUN",
    kickoffLabel: "13:00",
    fixtureMeta: {
      competition: "2026/27 U-21 Jリーグ",
      stage: "交流戦ラウンド",
      roundLabel: "第1節",
    },
    isHome: true,
    opponentName: "U-21名古屋グランパス",
    venue: "AGFフィールド",
  },
  {
    id: "u21-next-6",
    dateLabel: "11.22 SUN",
    kickoffLabel: "14:00",
    fixtureMeta: {
      competition: "2026/27 U-21 Jリーグ",
      stage: "交流戦ラウンド",
      roundLabel: "第2節",
    },
    isHome: false,
    opponentName: "U-21ガンバ大阪",
    venue: "パナソニック スタジアム 吹田",
  },
  // 以下はU-21 Jリーグ日程（https://www.verdy.co.jp/beleza/news/15080 ・9/3更新、2026-10-10確認）
  // の確定日程。ホーム／アウェイは会場（AGFフィールド・味の素フィールド西が丘＝ホーム）から判定。
  {
    id: "u21-next-7",
    dateLabel: "11.29 SUN",
    kickoffLabel: "13:00",
    fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第3節" },
    isHome: true,
    opponentName: "U-21ヴィッセル神戸",
    venue: "味の素フィールド西が丘",
  },
  {
    id: "u21-next-8",
    dateLabel: "12.06 SUN",
    kickoffLabel: "13:00",
    fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第4節" },
    isHome: false,
    opponentName: "U-21V・ファーレン長崎",
    venue: "PEACE STADIUM Connected by SoftBank",
  },
  {
    id: "u21-next-9",
    dateLabel: "12.12 SAT",
    kickoffLabel: "13:00",
    fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第5節" },
    isHome: true,
    opponentName: "U-21ファジアーノ岡山",
    venue: "AGFフィールド",
  },
];
