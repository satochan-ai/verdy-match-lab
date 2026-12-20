export type MatchStatus = "scheduled" | "live" | "half_time" | "finished";

export type HomeAway = "home" | "away";

export interface Team {
  id: string;
  name: string;
  isVerdy: boolean;
}

export interface KeyPlayer {
  name: string;
  note: string;
}

export interface TeamProfile {
  formation: string;
  characteristics: {
    attack: string;
    defense: string;
  };
  keyPlayers: KeyPlayer[];
  recentTrend: string;
}

export interface PredictedStarter {
  number?: number;
  name: string;
  position: string;
  alternative?: string;
}

export interface PredictedLineup {
  formation: string;
  starters: PredictedStarter[];
}

export interface PositionPlayerGroups {
  GK: string[];
  DF: string[];
  MF: string[];
  FW: string[];
}

export interface PreviousMatch {
  label: string;
  opponent: string;
  score: string;
  goals?: PreviousMatchGoal[];
  starters: PositionPlayerGroups;
  bench: PositionPlayerGroups;
}

export interface PreviousMatchGoal {
  minute: string;
  scorer: string;
  team: string;
  /** アシスト。公式結果で確認できた場合のみ設定する（推測で埋めない）。 */
  assist?: string;
}

/** Matchの自試合の得点記録。前節参照用のPreviousMatchGoalと同一形状のため型を共有する。 */
export type MatchGoal = PreviousMatchGoal;

/** PK戦のキッカー1人分の結果。orderは蹴った順（1始まり）。 */
export interface PenaltyKickResult {
  order: number;
  player: string;
  result: "goal" | "miss";
}

/**
 * PK戦の結果。homeScore/awayScoreはPKスコア（試合本体のスコアとは別）。
 * キッカー個別結果（homeKicks/awayKicks）は公式で確認できた場合のみ設定する。
 */
export interface PenaltyShootout {
  homeScore: number;
  awayScore: number;
  homeKicks?: PenaltyKickResult[];
  awayKicks?: PenaltyKickResult[];
}

export interface MatchCard {
  /** 公式結果ページで確認できた場合のみ設定する。未確認ならundefinedのまま。 */
  minute?: string;
  player: string;
  team: string;
  type: "yellow" | "red";
}

/** 公式試合記録で確認できた交代。 */
export interface MatchSubstitution {
  minute: string;
  team: string;
  playerIn: string;
  playerOut: string;
}

/** チームごとの公式試合終了スタッツ。 */
export interface TeamMatchStats {
  shots: number;
  shotsOnTarget: number;
  possession: string;
  passSuccessRate: string;
  /** 公式記録で取得できない場合は未設定のまま保持する。 */
  distance?: string;
  sprints?: number;
  offsides: number;
  corners: number;
  freeKicks: number;
  /** 公式試合記録で確認できたファウル数。旧データ互換のため任意。 */
  fouls?: number;
  yellowCards: number;
  redCards: number;
}

export interface MatchStats {
  sourceUrl?: string;
  home: TeamMatchStats;
  away: TeamMatchStats;
}

/** 公式試合記録で確認できた試合運営情報。 */
export interface OfficialMatchRecord {
  kickoff?: string;
  attendance?: number;
  weather?: string;
  temperature?: string;
  humidity?: string;
  /** 主審。公式記録で確認できた場合のみ設定する。 */
  referee?: string;
  /** 副審。公式記録で確認できた場合のみ設定する。 */
  assistantReferees?: string[];
  /** 第4の審判。公式記録で確認できた場合のみ設定する。 */
  fourthOfficial?: string;
  varReferee?: string;
  assistantVarReferee?: string;
  sourceUrl?: string;
}

/** 公式発表された実際のStarting XI / Bench。予想（PredictedLineup）とは別物として扱う。 */
export interface ActualLineup {
  manager?: string;
  /** 公式発表画面で確認できた場合のみ設定する。 */
  formation?: string;
  /**
   * 公式フォーメーション図の並び（"背番号 名前"）。GK→最終ライン→前線の順で、各行は画面左→右。
   * starters（登録ポジション別リスト）とは別に、図の行がポジション別リストと一致しない場合のみ設定する。
   */
  pitchOrder?: string[];
  /** formation／pitchOrderの出典・時点（例：Jリーグ公式「前半0分」）。確認できた場合のみ設定する。 */
  formationBasis?: string;
  starters: PositionPlayerGroups;
  bench: PositionPlayerGroups;
}

export interface AvailabilityInfo {
  likelyUnavailable: {
    team: string;
    players: string[];
  }[];
  suspensionNote: string;
  ineligibleNote: string;
}

/**
 * 対戦相手の対抗フォーメーション案（本命＝predictedLineups以外）。predictedLineupsは
 * 1試合につきHOME/AWAY各1フォーメーションしか保持できないため、比較用の軽量な構造として
 * 別フィールドに保持する。初回実装ではFormationPitch等のピッチ図描画は行わず、
 * ポジション別の構造化リストとしてのみ表示するが、starters側の形はPredictedStarterに
 * 近い形（role/name/alternative）にしておき、将来FormationPitch表示へ拡張しやすくする。
 */
export interface AlternativeFormationPosition {
  role: string;
  name: string;
  /** ユーザー確認済みの背番号がある場合のみ設定する（推測で埋めない）。 */
  number?: number;
  alternative?: string;
}

export interface AlternativeFormation {
  title: string;
  formation: string;
  starters: AlternativeFormationPosition[];
  note?: string;
}

/**
 * 自チーム（東京V）の予想スタメンが複数案あり、かつ相手側の予想スタメンが
 * 未確定・未提供の試合向けの軽量な構造。predictedLineups（HOME/AWAY必須ペア）は
 * 相手側の予想も揃っている試合専用のため、相手側を推測で埋めたくない試合では
 * こちらを使う。FormationPitchでの描画に使えるよう、中身はPredictedLineupそのもの。
 */
export interface LineupOption {
  /** 案のラベル。例："第1案"。 */
  label: string;
  lineup: PredictedLineup;
  /** 断定を避けた注記（任意）。 */
  note?: string;
}

export type StrategyResult = "pending" | "hit" | "partial" | "miss";

export interface Strategy {
  orderNo: 1 | 2 | 3;
  title: string;
  description: string;
  result: StrategyResult;
  resultComment?: string;
}

export type TimeSegment =
  | "first_early"
  | "first_mid"
  | "first_late"
  | "second_early"
  | "second_mid"
  | "second_late";

export type ScoreSituation =
  | "even"
  | "lead_1"
  | "behind_1"
  | "lead_2plus"
  | "behind_2plus";

export type SpecialSituation =
  | "red_card_own"
  | "red_card_opponent"
  | "under_pressure"
  | "attacking_no_goal"
  | "cannot_keep_possession";

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  isVerdyHome: boolean;
  kickoffAt: string;
  venue: string;
  status: MatchStatus;
  homeScore: number | null;
  awayScore: number | null;
  /**
   * 延長戦を含む結果の場合のみtrue（homeScore/awayScoreは延長を含む最終スコア）。
   * 90分で決着した試合・未設定の試合は従来どおりの表示のまま変わらない。
   */
  extraTime?: boolean;
  extraTimeScore?: { home: number; away: number };
  penaltyShootout?: PenaltyShootout;
  timeSegment: TimeSegment | null;
  verdyProfile: TeamProfile;
  opponentProfile: TeamProfile;
  predictedLineups?: {
    home: PredictedLineup;
    away: PredictedLineup;
  };
  /**
   * 対戦相手の対抗フォーメーション案（本命以外）。既存試合ではpredictedLineupsを
   * 配列化せず、この試合が未設定の場合は従来どおりの表示のまま変わらない。
   */
  alternativeFormations?: AlternativeFormation[];
  /**
   * 自チーム（東京V）側の予想スタメン複数案。相手側の予想スタメンが未提供の試合で、
   * predictedLineups（HOME/AWAY必須ペア）を使わずに複数案を表示するための専用フィールド。
   * 通常のpredictedLineupsが設定されている試合には影響しない。
   */
  verdyLineupOptions?: LineupOption[];
  previousMatch?: PreviousMatch;
  availability?: AvailabilityInfo;
  /** この試合自体の得点記録。finished以降、公式結果が確認できた場合のみ設定する。 */
  goals?: MatchGoal[];
  /** この試合自体の警告・退場記録。finished以降、公式結果が確認できた場合のみ設定する。 */
  cards?: MatchCard[];
  /** 公式試合記録で確認できた交代。 */
  substitutions?: MatchSubstitution[];
  /** 公式試合終了スタッツ。 */
  matchStats?: MatchStats;
  /** 公式試合記録で確認できたキックオフ時刻・天候等。 */
  officialRecord?: OfficialMatchRecord;
  /**
   * 公式発表された実際のStarting XI / Bench。predictedLineupsとは独立したフィールドで、
   * 予想を実績で上書きしない（PRE_MATCHのpredictedLineupsはそのまま残す）。
   */
  actualLineups?: {
    home: ActualLineup;
    away: ActualLineup;
  };
  matchNotes: string[];
  focusPoints: string[];
  strategies: Strategy[];
  /** 大会名・ステージ・節/回戦をfixture card上で表示するためのメタデータ。確認できた試合のみ設定する。 */
  fixtureMeta?: FixtureMeta;
  /**
   * mock運用専用のoptional field。trueの場合、Top/Archiveなど公開一覧からは除外する
   * （URL直接アクセスでの開発回帰確認は維持）。DBマッパー（lib/data/mappers.ts）は
   * この値を設定しないため、DB由来のMatchは常にundefined＝公開扱いとなる。
   */
  isDemo?: boolean;
}

/**
 * TOP TEAM / BELEZA / U-21の3カテゴリーで再利用する、fixture表示用の大会メタデータ。
 * 「大会名」「ステージ」「節・回戦」を分離して保持し、大会ごとに異なる節/回戦表現
 * （第○節・○回戦・リーグステージ 第○節 等）を無理に単一のsectionNumber等へ統一しない。
 */
export interface FixtureMeta {
  /** 大会名。例："2026 J1リーグ" "天皇杯 JFA 第106回全日本サッカー選手権大会"。 */
  competition: string;
  /** ステージ名（該当する大会のみ）。例："リーグステージ" "東西リーグラウンド"。 */
  stage?: string;
  /** 節・回戦・ラウンド表記。例："第2節" "2回戦"。公式で確認できた場合のみ設定する。 */
  roundLabel?: string;
}

/**
 * BELEZA / U-21のNEXT 5（今後の公式日程）表示用の軽量fixture情報。
 * 日時・会場が未確定の場合は、単一の値を勝手に確定しない
 * （dateLabelに範囲表記、kickoffLabelに"TBD"を許容し、venueは未確認ならundefinedのまま）。
 */
export interface UpcomingFixture {
  broadcast?: string;
  id: string;
  /** 表示用日付ラベル。例："08.29 SAT"。日程未確定の場合は "10.31 - 11.02" のような範囲表記も許容する。 */
  dateLabel: string;
  /** 表示用キックオフラベル。例："18:00"。未確定の場合は "TBD"。 */
  kickoffLabel: string;
  fixtureMeta: FixtureMeta;
  isHome: boolean;
  hideHomeAwayLabel?: boolean;
  opponentName: string;
  /** 公式サイトで確認できた場合のみ設定する（推測で埋めない）。未設定ならUI側でTBD扱い。 */
  venue?: string;
}

/** MATCH SCHEDULE表示用の大会区分。東京ヴェルディトップチームの公式戦のみを対象とする。 */
export type Competition = "j1" | "emperor_cup" | "levain_cup";

/**
 * MATCH SCHEDULE（前後最大5試合）表示専用の軽量な試合情報。
 * Matchのように詳細画面向けの重いフィールド（predictedLineups・strategies等）を持たず、
 * 一覧表示に必要な最小限の項目のみを持つ。detailMatchIdがある試合のみ詳細ページへリンクする。
 */
export interface ScheduleMatch {
  id: string;
  competition: Competition;
  /** 公式サイトで節数・ラウンドが確認できた場合のみ設定する（推測で埋めない）。 */
  round?: string;
  kickoffAt: string;
  venue: string;
  isVerdyHome: boolean;
  opponentName: string;
  /** 対戦相手が未定の場合（例：天皇杯の抽選待ち）にtrue。 */
  opponentTbd?: boolean;
  status: MatchStatus;
  homeScore?: number | null;
  awayScore?: number | null;
  /** 詳細Matchが存在する試合のみ設定する。未設定の行はリンクしない。 */
  detailMatchId?: string;
  opponentRecentMatches?: OpponentRecentMatch[];
}

export interface OpponentRecentMatch {
  date: string;
  competition: string;
  homeAway: "H" | "A";
  opponent: string;
  scoreFor: number;
  scoreAgainst: number;
  result: "W" | "D" | "L";
}
