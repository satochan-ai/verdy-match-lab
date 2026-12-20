import { kashimaResult } from "./top-kashima-result.ts";
import { gambaResult } from "./top-gamba-result.ts";
import { machidaEmperorResult } from "./top-machida-emperor-result.ts";
import { kyotoResult } from "./top-kyoto-result.ts";
import type { Match } from "@/types/domain";
import { hiroshimaResult } from "./top-hiroshima-result.ts";
import { fcTokyoResult } from "./top-fc-tokyo-result.ts";
import { yokohamaFmResult } from "./top-yokohama-fm-result.ts";
import { fukuokaResult } from "./top-fukuoka-result.ts";
import { nagasakiResult } from "./top-nagasaki-result.ts";
import { machidaResult } from "./top-machida-result.ts";
import { mitoResult } from "./top-mito-result.ts";
import { nagoyaResult } from "./top-nagoya-result.ts";
import { shimizuResult } from "./top-shimizu-result.ts";

const verdy = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };

function opponent(id: string, name: string) {
  return { id, name, isVerdy: false };
}

export const matches: Match[] = [
  kashimaResult,
  gambaResult,
  machidaEmperorResult,
  kyotoResult,
  machidaResult,
  mitoResult,
  nagoyaResult,
  shimizuResult,
  nagasakiResult,
  fukuokaResult,
  yokohamaFmResult,
  fcTokyoResult,
  hiroshimaResult,
  {
    id: "sched-emperor-tottori",
    homeTeam: opponent("gainare-tottori", "ガイナーレ鳥取"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-10-07T19:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    extraTime: true,
    extraTimeScore: { home: 0, away: 0 },
    penaltyShootout: {
      homeScore: 3,
      awayScore: 4,
      homeKicks: [
        { order: 1, player: "本保 奏希", result: "miss" },
        { order: 2, player: "荒井 涼", result: "miss" },
        { order: 3, player: "田制 裕作", result: "goal" },
        { order: 4, player: "二階堂 正哉", result: "goal" },
        { order: 5, player: "橋本 清太郎", result: "goal" },
      ],
      awayKicks: [
        { order: 1, player: "染野 唯月", result: "goal" },
        { order: 2, player: "神田 奏真", result: "goal" },
        { order: 3, player: "福田 湧矢", result: "miss" },
        { order: 4, player: "山本 丈偉", result: "goal" },
        { order: 5, player: "食野 壮磨", result: "goal" },
      ],
    },
    goals: [],
    substitutions: [
      { minute: "HT", team: "東京V", playerOut: "平川 怜", playerIn: "食野 壮磨" },
      { minute: "HT", team: "東京V", playerOut: "溝口 修平", playerIn: "新井 悠太" },
      { minute: "56'", team: "東京V", playerOut: "藤本 寛也", playerIn: "山本 丈偉" },
      { minute: "84'", team: "東京V", playerOut: "齋藤 功佑", playerIn: "神田 奏真" },
      { minute: "84'", team: "東京V", playerOut: "白井 亮丞", playerIn: "仲山 獅恩" },
      { minute: "延長前半開始", team: "東京V", playerOut: "松田 陸", playerIn: "鈴木 海音" },
      { minute: "67'", team: "鳥取", playerOut: "東條 敦輝", playerIn: "本保 奏希" },
      { minute: "67'", team: "鳥取", playerOut: "三木 直土", playerIn: "吉田 伊吹" },
      { minute: "75'", team: "鳥取", playerOut: "ムン ミン", playerIn: "荒井 涼" },
      { minute: "80'", team: "鳥取", playerOut: "金浦 真樹", playerIn: "二階堂 正哉" },
      { minute: "80'", team: "鳥取", playerOut: "河村 匠", playerIn: "橋本 清太郎" },
      { minute: "96'", team: "鳥取", playerOut: "藤田 一途", playerIn: "田制 裕作" },
    ],
    cards: [
      { minute: "17'", team: "東京V", player: "藤本 寛也", type: "yellow" },
      { minute: "37'", team: "東京V", player: "松田 陸", type: "yellow" },
    ],
    timeSegment: null,
    fixtureMeta: {
      competition: "天皇杯 JFA 第106回全日本サッカー選手権大会",
      roundLabel: "3回戦",
    },
    actualLineups: {
      away: {
        formation: "3-4-1-2",
        starters: {
          GK: ["1 マテウス"],
          DF: ["29 佐古 真礼", "4 林 尚輝", "36 松田 陸"],
          MF: ["18 溝口 修平", "8 齋藤 功佑", "16 平川 怜", "14 福田 湧矢", "19 藤本 寛也"],
          FW: ["27 白井 亮丞", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["15 鈴木 海音"],
          MF: ["20 食野 壮磨", "24 仲山 獅恩", "28 山本 丈偉", "30 川村 楽人", "40 新井 悠太"],
          FW: ["38 神田 奏真", "51 大藤 颯太"],
        },
      },
      home: {
        formation: "3-1-4-2",
        starters: {
          GK: ["88 バーンズ アントン"],
          DF: ["55 大嶋 春樹", "3 ヴァンイヤーデン ショーン", "42 金浦 真樹"],
          MF: ["15 木内 達也", "14 河村 匠", "2 藤田 一途", "8 東條 敦輝", "32 ムン ミン"],
          FW: ["9 篠田 大輝", "10 三木 直土"],
        },
        bench: {
          GK: ["47 桃井 玲"],
          DF: ["4 二階堂 正哉", "7 荒井 涼", "34 鄭 翔英", "77 橋本 清太郎"],
          MF: ["16 田制 裕作", "21 矢島 慎也", "27 本保 奏希"],
          FW: ["22 吉田 伊吹"],
        },
      },
    },
    // 未提供の戦術プロフィール・予想データは補完しない。
    verdyProfile: {
      formation: "",
      characteristics: { attack: "", defense: "" },
      keyPlayers: [],
      recentTrend: "",
    },
    opponentProfile: {
      formation: "",
      characteristics: { attack: "", defense: "" },
      keyPlayers: [],
      recentTrend: "",
    },
    matchNotes: [],
    focusPoints: [],
    strategies: [],
  },
  {
    id: "match-1",
    homeTeam: verdy,
    awayTeam: opponent("kashiwa-reysol", "柏レイソル"),
    isVerdyHome: true,
    kickoffAt: "2026-08-14T19:00:00+09:00",
    venue: "ＭＵＦＧスタジアム（国立競技場）",
    status: "finished",
    homeScore: 1,
    awayScore: 3,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第2節" },
    /**
     * 公式試合記録（https://www.jleague.jp/match/j1/2026/081401/、Phase 6-I.4確認）で
     * 再確認。中川敦瑛の警告時刻は公式記録上「59'」（後半14分）が正しく、旧データの
     * 「65'」は誤りだったため修正した。
     */
    officialRecord: {
      kickoff: "19:00",
      attendance: 44690,
      weather: "晴れ",
      temperature: "27.4℃",
      humidity: "90%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/081401/",
    },
    /**
     * 公式結果（https://www.verdy.co.jp/match/info/2026081401/result）で確認できた
     * 得点・アシストのみを記録。11分の遠藤アシストはユーザー確認情報でも公式結果でも
     * 未確認のため空欄のまま（推測で埋めない）。
     */
    goals: [
      { minute: "2'", scorer: "林 尚輝", team: "東京V", assist: "食野 壮磨" },
      { minute: "11'", scorer: "遠藤 渓太", team: "柏" },
      { minute: "65'", scorer: "瀬川 祐輔", team: "柏", assist: "渡井 理己" },
      { minute: "82'", scorer: "久保 藤次郎", team: "柏", assist: "渡井 理己" },
    ],
    cards: [
      { minute: "59'", player: "中川 敦瑛", team: "柏", type: "yellow" },
      { minute: "88'", player: "鈴木 海音", team: "東京V", type: "yellow" },
      { minute: "90+6'", player: "渡井 理己", team: "柏", type: "yellow" },
    ],
    substitutions: [
      { minute: "55'", team: "東京V", playerIn: "新井 悠太", playerOut: "松橋 優安" },
      { minute: "55'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "平川 怜" },
      { minute: "56'", team: "柏", playerIn: "瀬川 祐輔", playerOut: "垣田 裕暉" },
      { minute: "56'", team: "柏", playerIn: "渡井 理己", playerOut: "山内 日向汰" },
      { minute: "73'", team: "東京V", playerIn: "仲山 獅恩", playerOut: "食野 壮磨" },
      { minute: "73'", team: "東京V", playerIn: "神田 奏真", playerOut: "福田 湧矢" },
      { minute: "79'", team: "東京V", playerIn: "白井 亮丞", playerOut: "内田 陽介" },
      { minute: "79'", team: "柏", playerIn: "仲間 隼斗", playerOut: "小泉 佳穂" },
      { minute: "79'", team: "柏", playerIn: "弓場 堅真", playerOut: "遠藤 渓太" },
      { minute: "84'", team: "柏", playerIn: "馬場 晴也", playerOut: "久保 藤次郎" },
    ],
    matchStats: {
      home: {
        shots: 11,
        shotsOnTarget: 4,
        possession: "38%",
        passSuccessRate: "84%",
        distance: "121.5km",
        sprints: 88,
        offsides: 0,
        corners: 3,
        freeKicks: 9,
        yellowCards: 1,
        redCards: 0,
      },
      away: {
        shots: 16,
        shotsOnTarget: 6,
        possession: "62%",
        passSuccessRate: "89%",
        distance: "120.3km",
        sprints: 82,
        offsides: 0,
        corners: 5,
        freeKicks: 10,
        yellowCards: 2,
        redCards: 0,
      },
    },
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["6 宮原 和也", "4 林 尚輝", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "20 食野 壮磨", "16 平川 怜", "22 内田 陽介"],
          FW: ["14 福田 湧矢", "7 松橋 優安", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["5 井上 竜太", "36 松田 陸"],
          MF: ["24 仲山 獅恩", "28 山本 丈偉", "40 新井 悠太"],
          FW: ["25 熊取谷 一星", "27 白井 亮丞", "38 神田 奏真"],
        },
      },
      /**
       * actual formationの左右配置は、既存predictedLineups.away（このファイル内で維持）が
       * 使用している並び順をベースに、公式Starting XI（同一11名）を当てはめる
       * （Phase 6-I.4追加指示）。predictedLineups自体は変更しない。
       * 旧データはDF4名/FW2名という誤ったbucket分割（3-4-2-1はDF3/FW3が正）になっており、
       * OFFICIAL LINEUPのpitch表示で守備の一角が中盤列に混入する不具合があったため、
       * 併せて3/4/3の正しい分割に修正した。
       */
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["25 小島 亨介"],
          DF: ["26 杉岡 大暉", "4 古賀 太陽", "42 原田 亘"],
          MF: ["5 遠藤 渓太", "39 中川 敦瑛", "27 熊坂 光希", "24 久保 藤次郎"],
          FW: ["87 山内 日向汰", "8 小泉 佳穂", "18 垣田 裕暉"],
        },
        bench: {
          GK: ["29 永井 堅梧"],
          DF: ["88 馬場 晴也", "2 三丸 拡"],
          MF: ["40 原川 力", "44 弓場 堅真", "11 渡井 理己", "19 仲間 隼斗", "20 瀬川 祐輔"],
          FW: ["9 細谷 真大"],
        },
      },
    },
    verdyProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack: "3-4-2-1を基準に、両ワイドと2シャドーが前線へ関わる形を観戦の出発点とする。",
        defense: "両ワイドの帰陣を含めた5バック化と、中盤の距離感が守備の整理点になる。",
      },
      keyPlayers: [
        { name: "9 染野 唯月", note: "最前線で起点とフィニッシュに関わる予想。" },
        { name: "溝口 修平", note: "前節得点者。中盤から前進とフィニッシュへの関与が期待される予想。" },
      ],
      recentTrend: "直近公式戦は8月9日の川崎フロンターレ戦で1-1。3-4-2-1を使用したというユーザー確認情報を基準にする。",
    },
    opponentProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack: "3-4-2-1を基準に、2シャドーと最前線への配球が観戦上の焦点になる。",
        defense: "3CB脇と両ワイドの背後を、ミラー配置の中でどう管理するかに注目したい。",
      },
      keyPlayers: [
        { name: "4 古賀 太陽", note: "最終ラインの組み立てと守備の基準点になる予想。" },
        { name: "垣田", note: "最前線でフィニッシュに関わる予想。" },
      ],
      recentTrend: "直近公式戦は8月8日の水戸ホーリーホック戦で2-1。3-4-2-1を使用したというユーザー確認情報を基準にする。",
    },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 6, name: "宮原 和也", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 20, name: "食野 壮磨", position: "MF" },
          { number: 16, name: "平川 怜", position: "MF" },
          { number: 22, name: "内田 陽介", position: "MF" },
          { number: 14, name: "福田 湧矢", position: "FW" },
          { number: 7, name: "松橋 優安", position: "FW" },
          { number: 9, name: "染野 唯月", position: "FW" },
        ],
      },
      away: {
        formation: "3-4-2-1",
        starters: [
          { number: 25, name: "小島 亨介", position: "GK" },
          { number: 26, name: "杉岡 大暉", position: "DF" },
          { number: 4, name: "古賀 太陽", position: "DF" },
          { number: 42, name: "原田 亘", position: "DF" },
          { number: 5, name: "遠藤 渓太", position: "MF" },
          { number: 39, name: "中川 敦瑛", position: "MF" },
          { number: 27, name: "熊坂 光希", position: "MF" },
          { number: 24, name: "久保 藤次郎", position: "MF" },
          { number: 87, name: "山内 日向汰", position: "FW" },
          { number: 8, name: "小泉 佳穂", position: "FW" },
          { number: 18, name: "垣田 裕暉", position: "FW" },
        ],
      },
    },
    availability: {
      likelyUnavailable: [
        { team: "東京V", players: ["森田晃樹", "田邉秀斗", "吉田泰授", "山見大登"] },
        { team: "柏", players: ["大久保智明", "山田雄士", "渡井理己", "手塚康平"] },
      ],
      suspensionNote: "なし",
      ineligibleNote: "なし",
    },
    previousMatch: {
      label: "第1節",
      opponent: "東京ヴェルディ vs 川崎フロンターレ",
      score: "1-1",
      goals: [
        { minute: "46'", scorer: "溝口 修平", team: "東京V" },
        { minute: "90+6'", scorer: "ラザル ロマニッチ", team: "川崎" },
      ],
      starters: {
        GK: ["マテウス"],
        DF: ["鈴木 海音", "林 尚輝", "宮原 和也"],
        MF: ["内田 陽介", "食野 壮磨", "平川 怜", "溝口 修平"],
        FW: ["松橋 優安", "福田 湧矢", "染野 唯月"],
      },
      bench: {
        GK: ["長沢 祐弥"],
        DF: ["井上 竜太", "佐古 真礼"],
        MF: ["仲山 獅恩", "山本 丈偉", "新井 悠太"],
        FW: ["熊取谷 一星", "白井 亮丞", "寺沼 星文"],
      },
    },
    matchNotes: [
      "予想スタメン・formationは8月11日時点の公開情報を基準にした編集部予想。",
      "直近公式戦：東京Vは8/9川崎F戦1-1、柏は8/8水戸戦2-1（ユーザー確認情報）。",
      "8/11時点・欠場濃厚：東京V＝森田晃樹、田邉秀斗、吉田泰授、山見大登／柏＝大久保智明。",
    ],
    focusPoints: [
      "宮原・溝口・福田を軸にした左サイドからの前進",
      "柏の2シャドーと垣田を分断する守備の管理",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "左サイドからWB裏を攻略",
        description:
          "宮原・溝口・福田の関係で柏の右WB背後を狙う。福田が内側、溝口が幅を取る形から前進し、染野までボールを届ける。",
        result: "partial",
        resultComment:
          "左サイドから前進する場面は作れたものの、柏の右WB背後を継続的な決定機につなげるところまでは至らなかった。狙いは見えたが、試合を動かすほどの優位にはできなかった。",
      },
      {
        orderNo: 2,
        title: "2シャドーを前向きにさせない",
        description:
          "柏の小泉・山内への縦パスを制限し、2シャドーと垣田を分断。中央から前進させないことを狙う。",
        result: "miss",
        resultComment:
          "柏の中央での前進を十分に制限できず、前線と中盤のつながりを切ることができなかった。後半にも追加点を許し、守備面で狙った試合展開には持ち込めなかった。",
      },
      {
        orderNo: 3,
        title: "中盤2枚で主導権を握る",
        description:
          "平川・食野が中央で前向きにボールを動かし、内田・溝口を高い位置へ押し上げる。",
        result: "miss",
        resultComment:
          "平川・食野を中心に試合の主導権を握り続ける形にはできなかった。先制後に柏へ流れを渡し、後半も試合をコントロールできないまま2失点。狙ったゲーム展開には持ち込めなかった。",
      },
    ],
  },
  {
    // 次戦。PRE_MATCH分析（Phase 6-A-1〜6-A-6）と公式発表で確認できた事実のみを反映。
    // predictedLineupsは予想として維持し、actualLineupsとは独立して扱う。
    id: "match-7",
    homeTeam: opponent("fagiano-okayama", "ファジアーノ岡山"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-08-22T18:30:00+09:00",
    venue: "ＪＦＥ晴れの国スタジアム",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第3節" },
    officialRecord: {
      kickoff: "18:33",
      attendance: 14426,
      weather: "晴れ",
      temperature: "31.7℃",
      humidity: "63%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/082202/",
    },
    cards: [
      { minute: "42'", player: "井上 竜太", team: "東京V", type: "yellow" },
      { minute: "56'", player: "溝口 修平", team: "東京V", type: "yellow" },
      { minute: "66'", player: "大森 博", team: "岡山", type: "yellow" },
    ],
    substitutions: [
      { minute: "56'", team: "東京V", playerIn: "松橋 優安", playerOut: "山本 丈偉" },
      { minute: "66'", team: "東京V", playerIn: "山田 剛綺", playerOut: "平尾 勇人" },
      { minute: "66'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "福田 湧矢" },
      { minute: "86'", team: "東京V", playerIn: "白井 亮丞", playerOut: "染野 唯月" },
      { minute: "86'", team: "東京V", playerIn: "鈴木 海音", playerOut: "宮原 和也" },
      { minute: "61'", team: "岡山", playerIn: "ブラウン ノア 賢信", playerOut: "山根 永遠" },
      { minute: "65'", team: "岡山", playerIn: "レオ ガウショ", playerOut: "ルカオ" },
      { minute: "78'", team: "岡山", playerIn: "神谷 優太", playerOut: "江坂 任" },
      { minute: "78'", team: "岡山", playerIn: "一美 和成", playerOut: "ナ サンホ" },
      { minute: "86'", team: "岡山", playerIn: "森 壮一朗", playerOut: "白井 康介" },
    ],
    matchStats: {
      home: {
        shots: 14,
        shotsOnTarget: 3,
        possession: "56%",
        passSuccessRate: "75%",
        distance: "111.1km",
        sprints: 129,
        offsides: 2,
        corners: 6,
        freeKicks: 16,
        yellowCards: 1,
        redCards: 0,
      },
      away: {
        shots: 5,
        shotsOnTarget: 0,
        possession: "44%",
        passSuccessRate: "72%",
        distance: "111.5km",
        sprints: 157,
        offsides: 1,
        corners: 1,
        freeKicks: 12,
        yellowCards: 2,
        redCards: 0,
      },
    },
    verdyProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack:
          "柏戦は2分に先制したものの、その後は柏にペースを渡す展開に。ロングスローや食野壮磨を経由した崩しは機能した一方、前を向いた形でのフィニッシュは限定的だった。",
        defense:
          "柏戦はマンツーマン気味の対応から中盤でズレが生じ、相手の2シャドーを前向きにさせる場面が続いた。受け渡しの整理が課題として残る。",
      },
      keyPlayers: [],
      recentTrend: "直近は8/9川崎戦1-1、8/14柏戦1-3。柏戦は先制しながら逆転負け。",
    },
    opponentProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack:
          "前線へ早くボールを届け、ルカオへのロングボールとポストプレーを起点に攻める形が中心。江坂任・ナサンホの2シャドーがライン間で前を向けるかが崩しの鍵。WBも高い位置を取る傾向があり、縦への速さが持ち味。",
        defense:
          "3バックがハイラインを保ち、WBも高い位置を取ったまま2シャドーとルカオでプレスをかける形が基本という情報がある（一部情報源のみ・詳細未確認）。前に重心をかける分、WB裏や中盤脇にスペースが生まれる可能性がある。",
      },
      keyPlayers: [
        {
          name: "99 ルカオ",
          note: "1トップ。ポストプレー、ロングボールの収まり、裏抜け、セカンドボールの起点に注目。",
        },
        {
          name: "8 江坂 任",
          note: "シャドー。ライン間で前向きに受ける位置、ラストパス、ルカオとの距離感に注目。",
        },
        {
          name: "10 ナ サンホ",
          note: "シャドー。スピードを生かした裏への動き、1対1、ゴール前への侵入に注目。",
        },
        {
          name: "41 宮本 英治",
          note: "ボランチ。セカンドボール回収、前線への縦パス、攻撃参加のタイミングに注目。8/15長崎戦ではルカオの決勝点をアシスト。",
        },
      ],
      recentTrend: "直近は8/8Ｃ大阪戦1-2で敗戦、8/15長崎戦1-0で勝利（決勝点はルカオ、アシスト宮本英治）。",
    },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "レナート モーザー", position: "GK" },
          { number: 6, name: "大森 博", position: "DF" },
          { number: 43, name: "鈴木 喜丈", position: "DF" },
          { number: 48, name: "立田 悠悟", position: "DF" },
          { number: 51, name: "白井 康介", position: "MF" },
          { number: 41, name: "宮本 英治", position: "MF" },
          { number: 80, name: "オベルダン", position: "MF" },
          { number: 88, name: "山根 永遠", position: "MF" },
          { number: 8, name: "江坂 任", position: "FW" },
          { number: 10, name: "ナ サンホ", position: "FW" },
          { number: 99, name: "ルカオ", position: "FW" },
        ],
      },
      away: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 6, name: "宮原 和也", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 20, name: "食野 壮磨", position: "MF" },
          {
            number: 16,
            name: "平川 怜",
            position: "MF",
            alternative: "熊取谷 一星（8/14柏戦で途中交代。コンディション次第）",
          },
          { number: 22, name: "内田 陽介", position: "MF" },
          {
            number: 7,
            name: "松橋 優安",
            position: "FW",
            alternative: "新井 悠太（8/14柏戦で途中交代。コンディション次第）",
          },
          { number: 14, name: "福田 湧矢", position: "FW" },
          { number: 9, name: "染野 唯月", position: "FW" },
        ],
      },
    },
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 レナート モーザー"],
          DF: ["6 大森 博", "48 立田 悠悟", "43 鈴木 喜丈"],
          MF: ["88 山根 永遠", "80 オベルダン", "41 宮本 英治", "51 白井 康介"],
          FW: ["10 ナ サンホ", "8 江坂 任", "99 ルカオ"],
        },
        bench: {
          GK: ["13 松田 駿"],
          DF: ["18 田上 大地", "44 森 壮一朗"],
          MF: ["26 本山 遥", "33 神谷 優太", "66 西川 潤", "79 ブラウン ノア 賢信"],
          FW: ["9 レオ ガウショ", "22 一美 和成"],
        },
      },
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["5 井上 竜太", "4 林 尚輝", "6 宮原 和也"],
          MF: ["18 溝口 修平", "16 平川 怜", "28 山本 丈偉", "22 内田 陽介"],
          FW: ["14 福田 湧矢", "71 平尾 勇人", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["15 鈴木 海音"],
          MF: ["7 松橋 優安", "20 食野 壮磨", "40 新井 悠太"],
          FW: ["13 山田 剛綺", "25 熊取谷 一星", "27 白井 亮丞", "38 神田 奏真"],
        },
      },
    },
    availability: {
      likelyUnavailable: [
        { team: "岡山", players: ["小倉 幸成"] },
        { team: "東京V", players: ["山見 大登", "吉田 泰授", "森田 晃樹", "田邉 秀斗"] },
      ],
      suspensionNote: "8/16時点で確認できる出場停止情報なし（鈴木海音は8/14柏戦で警告1枚、出場停止には該当しない）。",
      ineligibleNote: "なし",
    },
    matchNotes: [
      "2026/8/22 J1第3節、ファジアーノ岡山 0-0 東京ヴェルディで試合終了。",
      "予想スタメンは8/15長崎戦（岡山）・8/14柏戦（東京V）のStarting XIを基準にした編集部予想。確定Starting XIではない。",
      "8/16時点・欠場濃厚：岡山＝小倉幸成（左膝外側半月板断裂、術後全治約6ヶ月）／東京V＝森田晃樹（左鎖骨骨折、全治6〜10週、7/23発表）、田邉秀斗（左膝内側側副靱帯損傷、全治6〜10週、7/23発表）、吉田泰授（左膝複合靭帯損傷・半月板損傷）、山見大登（左膝前十字靭帯損傷）。",
      "8/16時点・出場可否は要確認：岡山＝木村太哉（左足内果疲労骨折。6月発表時点で全治2〜3ヶ月、復帰の公式発表なし）／東京V＝平川怜（8/14柏戦で筋肉系トラブルにより途中交代。監督は重篤ではない旨をコメント）、松橋優安（8/14柏戦で足がつり途中交代。負傷発表なし）。",
      "岡山3CB・WB・2シャドーの左右配置は情報源からは確定できておらず、断定していない。",
    ],
    focusPoints: [
      "柏戦で崩れた2シャドー対応をどう修正するか",
      "ルカオへの供給経路をどう制限するか",
      "岡山WBが前に出た背後を東京Vが使えるか",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "ルカオを止めるな、供給源を止めろ",
        description:
          "ルカオ本人を潰しにいくのではなく、3CBと中盤で彼への縦パス・ロングボールの経路を消す。岡山の3CB・ボランチからルカオへ縦パスが入る場面で、東京Vがコースを限定できているかに注目したい。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "2シャドーはゾーンで受け渡す",
        description:
          "江坂任・ナサンホをマンツーマンで追わず、受け渡しのルールで前向きにさせない。ライン間に降りてきた際、東京Vの対応と受け渡しがスムーズかに注目したい。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "WB裏とボランチ脇を最速で突く",
        description:
          "岡山のWBが高い位置を取ることで生まれる背後のスペースと、中盤脇を素早く使う。東京VのWB・シャドーが岡山のWB裏やボランチ脇へ飛び出すタイミングに注目したい。",
        result: "pending",
      },
    ],
  },
  {
    // 天皇杯2回戦PRE。8/25時点の公開情報（JFA公式試合ページの登録メンバー表・
    // ザスパ群馬公式/Jリーグ公式の直近成績・沖田優監督の発言記事等）を基準にした
    // 編集部予想。JFA公式試合ページは8/25時点で「試合前」ステータスであり、
    // 両チームともスタメン発表はまだ行われていない（確認済み）。
    id: "match-8",
    homeTeam: verdy,
    awayTeam: opponent("thespakusatsu-gunma", "ザスパ群馬"),
    isVerdyHome: true,
    kickoffAt: "2026-08-26T18:30:00+09:00",
    venue: "味の素フィールド西が丘",
    status: "finished",
    homeScore: 4,
    awayScore: 1,
    timeSegment: null,
    fixtureMeta: { competition: "天皇杯 JFA 第106回全日本サッカー選手権大会", roundLabel: "2回戦" },
    verdyProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack:
          "8/22岡山戦はシュート14本・保持率56%と主導権を握ったが無得点。今回は大幅ターンオーバーの中、3バックと溝口修平を経由した前進から、CF起用が予想される寺沼星文へ収める形が軸になる見込み。",
        defense:
          "岡山戦はルカオへの供給経路を管理して無失点。今回は前がかりに来るザスパの中盤・前線をどう管理するかが焦点になる。",
      },
      keyPlayers: [
        {
          name: "45 寺沼 星文",
          note: "大幅ターンオーバーの中でCF起用が予想される。最前線の起点・フィニッシュの両方に関与できるかに注目したい。",
        },
        {
          name: "18 溝口 修平",
          note: "ビルドアップとセットプレーの起点。ザスパの前プレスに対し前を向いて配球できるかが、試合の主導権を左右する。",
        },
      ],
      recentTrend:
        "直近公式戦は8/22岡山戦0-0のドロー（J1第3節）。天皇杯は8/22岡山戦から中3日、さらに中3日で8/29鹿島戦を控える3連戦の中日にあたる。",
    },
    opponentProfile: {
      formation: "3-4-3",
      characteristics: {
        attack:
          "沖田優監督（2025年就任）は「失点を恐れず得点を増やす」超攻撃的スタイルを掲げ、ボール保持と主導権を志向。天皇杯1回戦（8/19）は出間思努の2得点と、途中出場の中島大嘉の決勝点で東北学院大学に3-1で勝利し2回戦進出。",
        defense:
          "2025シーズンはリーグ下位クラスの失点数だったという情報がある（要確認）。前がかりの姿勢の裏返しとして、背後のスペース管理に課題を抱える可能性がある。なお、Football LABの記録ではJ3リーグ公式戦（2試合）は3-4-2-1を使用しているが、天皇杯1回戦の実際のスタメンは3バック+4枚+3トップ（3-4-3）の並びだった（自己確認）。大会によってシステムを変えている可能性があり、今回どちらで来るかは未確定。",
      },
      keyPlayers: [
        {
          name: "69 出間 思努",
          note: "天皇杯1回戦で2得点。持ち場を離れて絡んでくる動きに注目したい。",
        },
        {
          name: "99 中島 大嘉",
          note: "期限付き移籍から完全移籍を勝ち取った主力FW。1回戦は途中出場から決勝点を記録。今回は先発の可能性もある。",
        },
      ],
      recentTrend:
        "J3リーグは直近3連敗（8/8鹿児島戦0-1、8/15相模原戦1-4、8/22滋賀戦2-3）。天皇杯1回戦は8/19東北学院大学に3-1で勝利し2回戦（本カード）進出。",
    },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 21, name: "長沢 祐弥", position: "GK" },
          { number: 36, name: "松田 陸", position: "DF" },
          { number: 5, name: "井上 竜太", position: "DF" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 20, name: "食野 壮磨", position: "MF" },
          { number: 28, name: "山本 丈偉", position: "MF" },
          {
            number: 40,
            name: "新井 悠太",
            position: "MF",
            alternative: "松橋 優安（右WB対抗。新井が左へ回る形も想定）",
          },
          { number: 38, name: "神田 奏真", position: "FW" },
          {
            number: 13,
            name: "山田 剛綺",
            position: "FW",
            alternative: "白井 亮丞（右シャドー対抗）",
          },
          { number: 45, name: "寺沼 星文", position: "FW" },
        ],
      },
      away: {
        formation: "3-4-3",
        starters: [
          { number: 78, name: "岡田 慎司", position: "GK" },
          { number: 23, name: "シルヴァン デランド", position: "DF" },
          { number: 30, name: "小柳 達司", position: "DF" },
          { number: 22, name: "貫 真郷", position: "DF" },
          { number: 4, name: "玉城 大志", position: "MF" },
          { number: 21, name: "池下 由也", position: "MF" },
          { number: 14, name: "櫻井 文陽", position: "MF" },
          { number: 69, name: "出間 思努", position: "MF" },
          { number: 42, name: "原田 高虎", position: "FW" },
          { number: 77, name: "小竹 知恩", position: "FW" },
          {
            number: 99,
            name: "中島 大嘉",
            position: "FW",
            alternative: "18 田中 翔太（1回戦先発。中島は途中出場で決勝点）",
          },
        ],
      },
    },
    availability: {
      likelyUnavailable: [
        { team: "東京V", players: ["田邉秀斗", "吉田泰授", "山見大登"] },
      ],
      suspensionNote: "8/25時点で確認できる出場停止情報なし。",
      ineligibleNote: "なし",
    },
    goals: [
      { minute: "24'", scorer: "神田 奏真", team: "東京V" },
      { minute: "65'", scorer: "出間 思努", team: "群馬" },
      { minute: "70'", scorer: "白井 亮丞（PK）", team: "東京V" },
      { minute: "89'", scorer: "熊取谷 一星（PK）", team: "東京V" },
      { minute: "90'", scorer: "川村 楽人", team: "東京V" },
    ],
    substitutions: [
      { minute: "45'", team: "東京V", playerIn: "新井 悠太", playerOut: "松橋 優安" },
      { minute: "45'", team: "東京V", playerIn: "柴戸 海", playerOut: "森田 晃樹" },
      { minute: "52'", team: "群馬", playerIn: "山原 康太郎", playerOut: "中村 涼" },
      { minute: "52'", team: "群馬", playerIn: "中島 大嘉", playerOut: "百田 真登" },
      { minute: "67'", team: "群馬", playerIn: "小竹 知恩", playerOut: "貫 真郷" },
      { minute: "72'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "仲山 獅恩" },
      { minute: "77'", team: "群馬", playerIn: "瀬畠 義成", playerOut: "池下 由也" },
      { minute: "77'", team: "群馬", playerIn: "風間 宏希", playerOut: "原田 高虎" },
      { minute: "80'", team: "東京V", playerIn: "山田 剛綺", playerOut: "神田 奏真" },
      { minute: "88'", team: "東京V", playerIn: "川村 楽人", playerOut: "白井 亮丞" },
      { minute: "89'", team: "群馬", playerIn: "青木 翔大", playerOut: "玉城 大志" },
      { minute: "90+1'", team: "東京V", playerIn: "山本 丈偉", playerOut: "食野 壮磨" },
    ],
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["21 長沢 祐弥"],
          DF: ["36 松田 陸", "29 佐古 真礼", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "10 森田 晃樹（C）", "20 食野 壮磨", "7 松橋 優安"],
          FW: ["24 仲山 獅恩", "27 白井 亮丞", "38 神田 奏真"],
        },
        bench: {
          GK: ["31 馬渡 洋樹"],
          DF: ["5 井上 竜太"],
          MF: ["2 柴戸 海", "28 山本 丈偉", "30 川村 楽人", "40 新井 悠太", "42 今井 健人"],
          FW: ["13 山田 剛綺", "25 熊取谷 一星"],
        },
      },
      // ザスパ群馬は公式メンバー表でStarting XI・ベンチ・Captain・監督まで確認済み。
      // ただしformation・3バック等の左右配置・pitch座標はこの資料からは確定できないため、
      // formationキー自体を設定しない（推測で座標を割り当てない）。
      away: {
        starters: {
          GK: ["88 キム ジェヒ"],
          DF: ["2 中村 涼", "30 小柳 達司", "25 中野 力瑠"],
          MF: ["21 池下 由也", "4 玉城 大志（C）", "42 原田 高虎", "69 出間 思努"],
          FW: ["22 貫 真郷", "17 百田 真登", "18 田中 翔太"],
        },
        bench: {
          GK: ["13 近藤 壱成"],
          DF: ["16 山原 康太郎"],
          MF: ["15 風間 宏希", "37 瀬畠 義成", "44 古賀 竣", "97 ソン ミンソッ"],
          FW: ["9 青木 翔大", "77 小竹 知恩", "99 中島 大嘉"],
        },
      },
    },
    matchNotes: [
      "神田奏真の先制点で前半を1-0で折り返すと、後半20分に出間思努のゴールで追いつかれたが、後半25分に白井亮丞のPK、後半44分に熊取谷一星のPK、後半45分に川村楽人のゴールで突き放し、4-1で天皇杯3回戦進出を決めた。",
      "東京V監督は城福浩、ザスパ群馬監督は沖田優（いずれも公式メンバー表で確認）。",
      "長期離脱と発表されていた森田晃樹は、天皇杯ザスパ群馬戦で公式Starting XIに復帰。10番・キャプテンとして先発し、後半開始のHTで柴戸海と交代した。復帰時期・経緯等の公式発表内容は未確認のため、Starting XI入り・キャプテン就任・HT交代という事実のみ反映する。",
      "Phase 6-L.2の予想スタメン11人中、公式Starting XI入りしたのは6人（長沢祐弥・松田陸・鈴木海音・溝口修平・食野壮磨・神田奏真）。",
      "予想スタメン・フォーメーションは8/25時点の公開情報を基準にした編集部予想。確定Starting XIではない。",
      "8/25時点、JFA公式試合ページ（https://www.jfa.jp/match/emperorscup_2026/match_page/m28.html）はスタメン発表前で、両チームの登録メンバー（東京V40名・ザスパ39名）のみが確認できる状態だった。",
      "東京Vの天皇杯登録メンバー40名のうち、8/22岡山戦の先発11人中10人が名を連ねている。平尾勇人（71）は日本大学在学中のため天皇杯登録メンバー外であり、今回の予想Starting XIには含めない（負傷やコンディション不良によるものではない）。",
      "8/16時点で長期離脱と発表済み：田邉秀斗（左膝内側側副靱帯損傷、全治6〜10週、7/23発表）、吉田泰授（左膝複合靭帯損傷・半月板損傷）、山見大登（左膝前十字靭帯損傷）。8/25時点で復帰に関する新たな公式発表は確認できない。",
      "ザスパ群馬はJ3で直近3連敗中だが、天皇杯1回戦は東北学院大学に3-1で勝利。沖田優監督（2025年就任）は大木武（甲府）・ミハイロ ペトロヴィッチ（札幌）・ペップ グアルディオラからの影響を公言し、「失点を恐れず得点を増やす」超攻撃的スタイルを掲げている（上毛新聞インタビュー等で確認）。",
    ],
    focusPoints: [
      "出間思努・中島大嘉というザスパの2枚看板を早い段階で管理できるか",
      "ザスパの前プレスに対し、3バック＋溝口修平の配球で前進できるか",
      "中3日連戦の中でメンバーを入れ替えても強度を落とさず戦えるか",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "出間思努と中島大嘉の対角を消す",
        description:
          "天皇杯1回戦で2得点した出間思努の飛び出しと、途中出場から決勝点を挙げた中島大嘉への裏へのボールを、3バックとボランチでどれだけ早い段階で管理できるかに注目したい。",
        result: "miss",
        resultComment: "出間に後半20分の同点弾を許し、狙いを完全には遂行できなかった。中島大嘉は後半7分から途中出場。",
      },
      {
        orderNo: 2,
        title: "3バック＋溝口の配球でザスパの前プレスを外す",
        description:
          "沖田監督のザスパは「失点を恐れず主導権を握る」姿勢で前から来る可能性が高い。3バックと溝口修平の立ち位置でボールを動かし、ザスパのプレスを外して前進できるかに注目したい。",
        result: "partial",
        resultComment:
          "4-1で勝利したものの、ビルドアップや前プレス回避の成否を裏付ける公式スタッツが未確認のため、結果のみで○とはせず△とする。",
      },
      {
        orderNo: 3,
        title: "ターンオーバーでも運動量を落とさない",
        description:
          "岡山戦・鹿島戦に挟まれた中3日連戦の中日として、複数ポジションでメンバーを入れ替える見込み。入れ替わった選手たちが強度を落とさず90分（あるいは延長）を戦い切れるかに注目したい。",
        result: "hit",
        resultComment: "メンバーを大きく入れ替えながら、終盤まで強度を維持。89分、90分にも得点して試合を決めた。",
      },
    ],
  },
  {
    // 第4節・鹿島戦。lib/mock/schedule.tsのsched-kashima（既存source of truth）と同一fixture。
    // Phase 6-M.1：PRE_MATCH予想Starting XIを追加。
    // Phase 6-M.2：公式Starting XI・benchが発表されたためactualLineupsを追加。
    // Phase 6-M.3：試合終了。公式結果（東京V 0-2 鹿島）とPOST MATCH記録を反映し、
    // status: "finished" / homeScore: 0 / awayScore: 2 へ更新。
    // predictedLineups・actualLineupsはいずれも答え合わせ用にそのまま維持し、上書き・削除しない。
    id: "match-9",
    homeTeam: verdy,
    awayTeam: opponent("kashima-antlers", "鹿島アントラーズ"),
    isVerdyHome: true,
    kickoffAt: "2026-08-29T19:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 0,
    awayScore: 2,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第4節" },
    officialRecord: {
      kickoff: "19:03",
      attendance: 21966,
      weather: "雨",
      temperature: "24℃",
      humidity: "90%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/082906/",
    },
    verdyProfile: {
      formation: "3-4-2-1",
      characteristics: {
        attack:
          "3-4-2-1を基準に、2シャドー（福田湧矢・熊取谷一星）とCF染野唯月の関係で鹿島CBの背後・SB脇を突く形を観戦の出発点とする。",
        defense:
          "鹿島から期限付き移籍中の溝口修平が契約上出場不可のため、左WB新井悠太・左CB宮原和也・左CM森田晃樹の連係が守備の整理点になる。",
      },
      keyPlayers: [
        {
          name: "9 染野唯月",
          note: "鹿島のCBラインを押し下げ、2シャドーが使うスペースを作れるかが焦点。",
        },
        {
          name: "10 森田晃樹",
          note: "8/26天皇杯ザスパ群馬戦で実戦復帰（先発・キャプテン・前半45分出場）。リーグ戦復帰後初戦になる可能性があり、左CMからの配球・ゲームコントロールに注目。完治や90分出場可否、鹿島戦の先発は公式未確認のため断定しない。",
        },
      ],
      recentTrend:
        "直近公式戦は8/26天皇杯2回戦・ザスパ群馬戦で4-1勝利（大幅ターンオーバー実施）。リーグ戦としては8/22第3節・ファジアーノ岡山戦が直近で0-0のドロー。",
    },
    opponentProfile: {
      formation: "4-4-2",
      characteristics: {
        attack:
          "4-4-2を基準に、FWレオ・セアラ／40番鈴木優磨の2トップへ縦パスを入れる形とサイドからのクロスを観戦の出発点とする。",
        defense:
          "右SB安西幸輝が7月に左膝前十字靭帯損傷で長期離脱中（7/21鹿島公式発表）のため、守備ラインの構成がどう変わるかが整理点になる。",
      },
      keyPlayers: [
        {
          name: "40 鈴木優磨",
          note: "鹿島の中心的な2トップの一角。中央でどれだけ自由に収められるかが試合の入り方を左右する。",
        },
        {
          name: "9 レオ・セアラ",
          note: "鈴木優磨とのコンビでフィニッシュに関わる予想。東京V3バックとの空中戦・裏抜けの攻防に注目。",
        },
      ],
      recentTrend:
        "直近の公式戦は4-4-2を基本布陣とし、早川友基・小川諒也・関川郁万・植田直通・広瀬陸斗を守備の軸とする形が続いているというユーザー確認情報を基準にする。",
    },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 6, name: "宮原 和也", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF" },
          {
            number: 15,
            name: "鈴木 海音",
            position: "DF",
            alternative: "宮原が右CBへ回り、5 井上 竜太が左CBに入る形も候補",
          },
          { number: 40, name: "新井 悠太", position: "MF" },
          { number: 10, name: "森田 晃樹", position: "MF" },
          { number: 16, name: "平川 怜", position: "MF" },
          { number: 22, name: "内田 陽介", position: "MF" },
          { number: 14, name: "福田 湧矢", position: "FW" },
          { number: 25, name: "熊取谷 一星", position: "FW" },
          { number: 9, name: "染野 唯月", position: "FW" },
        ],
      },
      away: {
        formation: "4-4-2",
        starters: [
          { number: 1, name: "早川 友基", position: "GK" },
          { number: 7, name: "小川 諒也", position: "DF" },
          { number: 5, name: "関川 郁万", position: "DF" },
          { number: 55, name: "植田 直通", position: "DF" },
          { number: 37, name: "広瀬 陸斗", position: "DF" },
          { number: 30, name: "吉田 湊海", position: "MF" },
          { number: 8, name: "マテウス・ブエノ", position: "MF" },
          { number: 10, name: "柴崎 岳", position: "MF" },
          { number: 27, name: "松村 優太", position: "MF" },
          { number: 9, name: "レオ・セアラ", position: "FW" },
          { number: 40, name: "鈴木 優磨", position: "FW" },
        ],
      },
    },
    /**
     * Phase 6-M.2：公式発表されたStarting XI・bench。actual formation配置は
     * ユーザー確認済みのpitch配置を正として登録（match-0と同じ規約）。
     * OfficialLineups→FormationPitchはGK/DF/MF/FWの配列をformationRows
     * （3-4-2-1: [3,4,2,1] / 4-4-2: [4,4,2]）で単純にスライスして行分割するため、
     * 各配列内の並び順＝ピッチ上の行・左右位置に直結する。
     * 3-4-2-1のFW配列は「先頭2名＝シャドー（左→右）、最後の1名＝アペックス（1トップ）」。
     * キャプテン表記は公式確認が取れていないため付けない。
     */
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["5 井上 竜太", "4 林 尚輝", "15 鈴木 海音"],
          MF: ["40 新井 悠太", "10 森田 晃樹", "16 平川 怜", "22 内田 陽介"],
          FW: ["25 熊取谷 一星", "7 松橋 優安", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["29 佐古 真礼", "36 松田 陸"],
          MF: ["2 柴戸 海", "24 仲山 獅恩", "28 山本 丈偉", "30 川村 楽人"],
          FW: ["27 白井 亮丞", "38 神田 奏真"],
        },
      },
      away: {
        formation: "4-4-2",
        starters: {
          GK: ["1 早川 友基"],
          DF: ["7 小川 諒也", "5 関川 郁万", "55 植田 直通", "37 広瀬 陸斗"],
          MF: ["17 エウベル", "8 マテウス・ブエノ", "10 柴崎 岳", "27 松村 優太"],
          FW: ["9 レオ・セアラ", "40 鈴木 優磨"],
        },
        bench: {
          GK: ["21 山田 大樹"],
          DF: ["3 キム・テヒョン", "4 千田 海人", "23 津久井 佳祐"],
          MF: ["6 三竿 健斗", "24 林 晴己", "35 元砂 晏翔仁ウデンバ"],
          FW: ["30 吉田 湊海", "77 チャヴリッチ"],
        },
      },
    },
    availability: {
      likelyUnavailable: [
        { team: "東京V", players: ["田邉秀斗", "吉田泰授", "山見大登"] },
        { team: "鹿島", players: ["ヤン・マテウス", "安西幸輝"] },
      ],
      suspensionNote: "8/28時点で確認できる出場停止情報なし。",
      ineligibleNote:
        "溝口修平（鹿島アントラーズからの期限付き移籍中のため、移籍元である鹿島との公式戦には出場できない契約条件）。",
    },
    goals: [
      { minute: "42'", scorer: "レオ セアラ", team: "鹿島" },
      { minute: "50'", scorer: "レオ セアラ", team: "鹿島" },
    ],
    cards: [
      { player: "平川 怜", team: "東京V", type: "yellow" },
      { player: "小川 諒也", team: "鹿島", type: "yellow" },
      { player: "広瀬 陸斗", team: "鹿島", type: "yellow" },
      { player: "エウベル", team: "鹿島", type: "yellow" },
    ],
    // Jリーグ公式（試合速報）のStarting XI表内、各選手の交代アイコン・分表示から登録。
    // 同一分に複数交代が発生した場合のOUT/IN組み合わせは、公式ページ上のリスト表示順に基づく。
    substitutions: [
      { minute: "41'", team: "東京V", playerIn: "山本 丈偉", playerOut: "森田 晃樹" },
      { minute: "46'", team: "東京V", playerIn: "白井 亮丞", playerOut: "熊取谷 一星" },
      { minute: "60'", team: "東京V", playerIn: "神田 奏真", playerOut: "染野 唯月" },
      { minute: "73'", team: "東京V", playerIn: "柴戸 海", playerOut: "平川 怜" },
      { minute: "73'", team: "東京V", playerIn: "仲山 獅恩", playerOut: "松橋 優安" },
      { minute: "90+5'", team: "東京V", playerIn: "川村 楽人", playerOut: "白井 亮丞" },
      { minute: "73'", team: "鹿島", playerIn: "三竿 健斗", playerOut: "柴崎 岳" },
      { minute: "73'", team: "鹿島", playerIn: "チャヴリッチ", playerOut: "エウベル" },
      { minute: "83'", team: "鹿島", playerIn: "津久井 佳祐", playerOut: "広瀬 陸斗" },
      { minute: "83'", team: "鹿島", playerIn: "林 晴己", playerOut: "松村 優太" },
      { minute: "88'", team: "鹿島", playerIn: "元砂 晏翔仁ウデンバ", playerOut: "マテウス ブエノ" },
      { minute: "88'", team: "鹿島", playerIn: "吉田 湊海", playerOut: "鈴木 優磨" },
    ],
    matchStats: {
      home: {
        shots: 4,
        shotsOnTarget: 2,
        possession: "40%",
        passSuccessRate: "78%",
        distance: "116.4km",
        sprints: 137,
        offsides: 0,
        corners: 5,
        freeKicks: 11,
        yellowCards: 1,
        redCards: 0,
      },
      away: {
        shots: 24,
        shotsOnTarget: 6,
        possession: "60%",
        passSuccessRate: "88%",
        distance: "110.7km",
        sprints: 126,
        offsides: 1,
        corners: 4,
        freeKicks: 16,
        yellowCards: 3,
        redCards: 0,
      },
    },
    matchNotes: [
      "天皇杯ザスパ群馬戦（8/26、4-1）から中2日で迎えるリーグ戦第4節。東京Vは天皇杯で大幅にメンバーを入れ替えながら4-1で勝利しており、鹿島戦ではリーグ戦の主力を戻すことが予想される。一方、鹿島から期限付き移籍中の溝口修平は移籍元契約により出場不可。天皇杯で実戦復帰した森田晃樹をどこまで起用するかも焦点となる。",
      "鹿島は右SB安西幸輝が7月に左膝前十字靭帯損傷で長期離脱中（7/21鹿島公式発表）。FWヤン・マテウスも今節は欠場予定（欠場理由は未確認）。",
      "東京Vの3バックは鈴木海音・林尚輝・宮原和也を第一予想とする。宮原を右CBへ回し、左CBに井上竜太を置く形も候補として考えられる。",
      "予想スタメン・フォーメーションは8/28時点の公開情報を基準にした編集部予想。確定Starting XIではない。",
      "公式Starting XI発表：東京Vは予想11人中9人が的中（マテウス・鈴木海音・林尚輝・内田陽介・森田晃樹・平川怜・新井悠太・熊取谷一星・染野唯月）。予想メンバーだった宮原和也・福田湧矢に代わり、井上竜太・松橋優安が先発。鹿島は骨格を維持しつつ、予想の吉田湊海に代わりエウベルが先発。",
      "前半42分にレオ セアラのゴールで先制を許すと、後半開始5分の50分にも同じくレオ セアラに追加点を許し、0-2で敗れた。",
      "森田晃樹は前半41分に負傷交代（山本丈偉と交代）。交代理由の詳細・診断・離脱期間等の公式発表は未確認のため、負傷交代の事実のみ記載する。",
      "警告：東京V平川怜、鹿島小川諒也・広瀬陸斗・エウベル（各分はJリーグ公式試合速報未確認のため未記載）。",
    ],
    focusPoints: [
      "溝口不在の左サイド：新井悠太・宮原和也・森田晃樹の連係で鹿島の右サイド攻撃にどう対応するか",
      "森田晃樹（左CM）と平川怜（右CM）の中盤コンビネーション",
      "福田湧矢・熊取谷一星の2シャドーとCF染野唯月の距離感、鹿島CB背後・SB脇への侵入",
      "鹿島の2トップ（レオ・セアラ、鈴木優磨）を東京V3バックがどう管理するか",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "レオ・セアラと鈴木優磨の2トップを中央で自由にさせない",
        description:
          "3バック＋森田晃樹・平川怜で中央を管理し、2トップへの縦パス、クロス後のセカンドボール、CB前のスペースを制限できるかに注目したい。",
        result: "miss",
        resultComment:
          "最重要警戒対象だったレオ セアラに42分・50分と2得点を許し、狙いを遂行できなかった。",
      },
      {
        orderNo: 2,
        title: "溝口不在の左サイドを狙われない",
        description:
          "左WB新井悠太・左CB宮原和也・左CM森田晃樹の3人の連係で、鹿島の右サイド攻撃にどう対応できるかに注目したい。",
        result: "partial",
        resultComment:
          "2失点はいずれもレオ セアラで、鹿島の右サイド（小川諒也・広瀬陸斗）発の崩れが直接の失点経路だったかはJリーグ公式のスタッツ・試合速報からは断定できない。サイド別の被シュート・クロス数等の詳細データが未確認のため、△とする。",
      },
      {
        orderNo: 3,
        title: "鹿島の4-4-2の外側を動かして前進する",
        description:
          "鹿島の2トップ＋中盤4枚を正面から突破するだけでなく、3バック・新井悠太＋内田陽介・森田晃樹＋平川怜を使い、相手ブロックの脇・外側へボールを動かして前進経路を作れるかに注目したい。",
        result: "miss",
        resultComment:
          "シュート4本（枠内2）、ボール支配率40%、パス成功率78%、アタッキングサードプレー数85回（鹿島355回）と、Jリーグ公式スタッツ上も前進・攻撃機会を作れなかったことが数字に表れており、狙いを遂行できなかった。",
      },
    ],
  },
  {
    // 第5節・神戸戦。公式試合記録（https://www.jleague.jp/match/j1/2026/090218/）で確認した
    // 試合終了記録。PRE_MATCHの予想データは答え合わせ用にそのまま保持する。
    // predictedLineups.home/awayはいずれも編集部の予想スタメン（PRE_MATCH／actualLineupsとは独立）。
    // awayは09.02時点で神戸の公式スタメン未発表のため、直近試合の4-1-2-3と起用を参考にした暫定予想。
    // 負傷・出場停止・コンディション等の欠場情報は推測で追加しない（別途最新情報でalternative等を検討）。
    id: "match-10",
    homeTeam: verdy,
    awayTeam: opponent("vissel-kobe", "ヴィッセル神戸"),
    isVerdyHome: true,
    kickoffAt: "2026-09-02T19:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 0,
    awayScore: 2,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第5節" },
    officialRecord: {
      kickoff: "19:00",
      attendance: 9087,
      weather: "曇り",
      temperature: "27.8℃",
      humidity: "67%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/090218/",
    },
    verdyProfile: {
      formation: "情報準備中",
      characteristics: { attack: "情報準備中", defense: "情報準備中" },
      keyPlayers: [],
      recentTrend: "情報準備中",
    },
    opponentProfile: {
      formation: "情報準備中",
      characteristics: { attack: "情報準備中", defense: "情報準備中" },
      keyPlayers: [],
      recentTrend: "情報準備中",
    },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF" },
          { number: 5, name: "井上 竜太", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 16, name: "平川 怜", position: "MF", alternative: "柴戸 海" },
          { number: 20, name: "食野 壮磨", position: "MF" },
          { number: 22, name: "内田 陽介", position: "MF" },
          { number: 7, name: "松橋 優安", position: "FW" },
          { number: 25, name: "熊取谷 一星", position: "FW" },
          { number: 38, name: "神田 奏真", position: "FW", alternative: "染野 唯月" },
        ],
      },
      away: {
        formation: "4-1-2-3",
        starters: [
          { number: 1, name: "前川 黛也", position: "GK" },
          { number: 15, name: "ジエゴ", position: "DF" },
          { number: 3, name: "マテウス トゥーレル", position: "DF" },
          { number: 4, name: "山川 哲史", position: "DF" },
          { number: 17, name: "髙橋 壱晟", position: "DF" },
          { number: 44, name: "日髙 光揮", position: "MF" },
          { number: 5, name: "郷家 友太", position: "MF" },
          { number: 7, name: "井手口 陽介", position: "MF" },
          { number: 26, name: "ジェアン パトリッキ", position: "FW" },
          { number: 29, name: "小松 蓮", position: "FW" },
          { number: 41, name: "永戸 勝也", position: "FW" },
        ],
      },
    },
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["5 井上 竜太", "4 林 尚輝", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "16 平川 怜", "20 食野 壮磨", "22 内田 陽介"],
          FW: ["14 福田 湧矢", "7 松橋 優安", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["29 佐古 真礼"],
          MF: ["2 柴戸 海", "8 齋藤 功佑", "28 山本 丈偉", "40 新井 悠太"],
          FW: ["27 白井 亮丞", "38 神田 奏真", "71 平尾 勇人"],
        },
      },
      away: {
        formation: "4-1-2-3",
        starters: {
          GK: ["71 権田 修一"],
          DF: ["15 ジエゴ", "3 マテウス トゥーレル", "4 山川 哲史", "17 髙橋 壱晟"],
          MF: ["24 酒井 高徳", "7 井手口 陽介", "5 郷家 友太"],
          FW: ["41 永戸 勝也", "29 小松 蓮", "2 飯野 七聖"],
        },
        bench: {
          GK: ["1 前川 黛也"],
          DF: ["31 岩波 拓也", "43 山田 海斗", "80 ンドカ・ボニフェイス"],
          MF: ["20 渡辺 皓太", "25 鍬先 祐弥", "44 日髙 光揮"],
          FW: ["10 大迫 勇也", "62 川端 彪英"],
        },
      },
    },
    goals: [
      { minute: "16'", scorer: "髙橋 壱晟", team: "神戸" },
      { minute: "51'", scorer: "永戸 勝也", team: "神戸" },
    ],
    cards: [
      { minute: "36'", player: "井上 竜太", team: "東京V", type: "yellow" },
      { minute: "39'", player: "福田 湧矢", team: "東京V", type: "yellow" },
      { minute: "39'", player: "食野 壮磨", team: "東京V", type: "yellow" },
      { minute: "39'", player: "郷家 友太", team: "神戸", type: "yellow" },
    ],
    substitutions: [
      { minute: "0'", team: "東京V", playerIn: "佐古 真礼", playerOut: "林 尚輝" },
      { minute: "14'", team: "東京V", playerIn: "新井 悠太", playerOut: "内田 陽介" },
      { minute: "14'", team: "東京V", playerIn: "齋藤 功佑", playerOut: "松橋 優安" },
      { minute: "31'", team: "東京V", playerIn: "神田 奏真", playerOut: "平川 怜" },
      { minute: "39'", team: "東京V", playerIn: "平尾 勇人", playerOut: "溝口 修平" },
      { minute: "0'", team: "神戸", playerIn: "日髙 光揮", playerOut: "郷家 友太" },
      { minute: "14'", team: "神戸", playerIn: "大迫 勇也", playerOut: "小松 蓮" },
      { minute: "31'", team: "神戸", playerIn: "鍬先 祐弥", playerOut: "飯野 七聖" },
      { minute: "44'", team: "神戸", playerIn: "川端 彪英", playerOut: "髙橋 壱晟" },
    ],
    matchStats: {
      home: { shots: 6, shotsOnTarget: 0, possession: "56%", passSuccessRate: "78%", distance: "117km", sprints: 132, offsides: 1, corners: 3, freeKicks: 13, fouls: 15, yellowCards: 3, redCards: 0 },
      away: { shots: 16, shotsOnTarget: 7, possession: "44%", passSuccessRate: "70%", distance: "116km", sprints: 130, offsides: 3, corners: 6, freeKicks: 10, fouls: 12, yellowCards: 1, redCards: 0 },
    },
    // 試合前の出場可否情報（PRE_MATCH）。ユーザー提供の暫定情報を反映し、欠場は「予定」扱い。
    // 負傷名・復帰時期・欠場理由等は今回持たせない（推測・web補完はしない）。
    // 神戸側3名は既存player dataに正式表記が無いため、ユーザー提供のフルネーム表記で登録する。
    availability: {
      likelyUnavailable: [
        { team: "東京V", players: ["森田 晃樹", "吉田 泰授", "山見 大登"] },
        { team: "神戸", players: ["佐々木 大樹", "扇原 貴宏", "アンデルソン・ロペス"] },
      ],
      suspensionNote: "なし",
      ineligibleNote: "なし",
    },
    // Editorial Layer（PRE_MATCH）。事実データ（predictedLineups/availability）とは別の
    // 編集部による試合前分析。matchNotes=試合前短評、focusPoints=注目ポイント、
    // strategies=軍師の三策（result: "pending"＝評価待ち）。試合後の答え合わせは別途行う。
    matchNotes: [
      "森田、吉田、山見の欠場が予想される東京Vにとって、中盤の構成力と前線へのボール供給が大きなテーマになる一戦。",
      "一方の神戸も佐々木、扇原、アンデルソン・ロペスの欠場が予想され、両チームとも通常とは異なる構成になる可能性がある。",
      "東京Vは守備に回る時間を長くするより、WBとシャドーを高い位置へ送り込み、神戸を自陣へ押し戻す時間をどれだけ作れるか。",
      "ホーム味の素スタジアムで、自分たちから試合のテンポを作れるかが勝負の分かれ目になりそうだ。",
    ],
    focusPoints: [
      "森田不在の中盤を誰が支配するか：東京Vは森田を欠く想定。平川または柴戸を中心に、神戸の郷家・井手口との中盤勝負で後手を踏まないことが重要。",
      "東京Vの両WB vs 神戸のサイド：溝口・内田が高い位置を取れるか。東京VがWBを押し上げられれば、神戸の前線を守備へ戻す時間を増やせる。",
      "神田か染野か、最前線の選択：前線で背負う役割を重視するか、動き出しとゴール前の勝負を重視するか。CFの選択によって東京Vの攻撃の形も変わる。",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "神戸のアンカー周辺を外して前進する",
        description:
          "神戸は4-1-2-3を想定。中央で正面からぶつかるだけではなく、東京VはシャドーとWBを使いながら神戸のアンカー脇を攻略したい。中央に相手を引きつけてから外へ展開し、溝口・内田の前進から相手最終ラインを押し下げられるかが鍵になる。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "森田不在でも中盤の距離を空けない",
        description:
          "東京Vは森田不在が予想されるため、中盤で誰がボールを落ち着かせるかが重要になる。平川を軸にする場合も柴戸を起用する場合も、前線と最終ラインの間隔を広げすぎないこと。神戸のインサイドハーフに前向きで運ばれる回数を減らしたい。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "神戸の両サイドを押し込む",
        description:
          "神戸の前線3枚に自由を与えると、東京Vの3バックが後方へ押し下げられる時間が増える。守るだけではなく、WBとシャドーが高い位置を取り、神戸のサイドを自陣へ押し戻す時間を作りたい。ボール保持時にどこまで敵陣で試合を進められるかが重要になる。",
        result: "pending",
      },
    ],
  },
  {
    // 第8節。NEXT+1準備Phase：NEXTは千葉戦（match-13）のまま維持し、この試合は
    // future scheduleからdetail linkで参照可能な先行準備ページとして扱う。
    // 千葉戦（match-13）が終了したため、東京V側の予想スタメンも今回から登録する
    // （千葉戦actual lineupをベースに、starting XI・出場時間等を踏まえた予想）。
    id: "match-14",
    homeTeam: opponent("urawa-reds", "浦和レッズ"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-09-19T18:30:00+09:00",
    venue: "埼玉スタジアム2002",
    status: "finished",
    homeScore: 3,
    awayScore: 1,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第8節" },
    verdyProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    opponentProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    predictedLineups: {
      // 浦和 本命予想（4-1-2-3）。ボザ欠場予定を踏まえ、3バック継続よりCB2枚の4バックを
      // 本線として見る（ユーザー判断により3-4-2-1から昇格）。既存alternativeFormations
      // 「対抗案B：4-1-2-3」の登録内容をそのまま採用し、新規に選手を推測追加していない。
      // 背番号は本ファイル内の他エントリで既に確認済みの値のみを転記する（推測で埋めない）。
      // 水沼 宏太のみ、本ファイル内に確認済みの背番号が存在しないため未設定のまま
      // （最終報告で未登録番号として報告する）。
      // 旧本命（3-4-2-1）はalternativeFormations「第3候補：3-4-2-1」へ降格して保持する。
      home: {
        formation: "4-1-2-3",
        starters: [
          { number: 1, name: "西川 周作", position: "GK", alternative: "福井 光輝（23）" },
          { number: 88, name: "長沼 洋一", position: "DF" },
          { number: 5, name: "根本 健太", position: "DF" },
          { number: 2, name: "宮本 優太", position: "DF" },
          { number: 6, name: "山根 視来", position: "DF", alternative: "林 幸多郎（18）" },
          { number: 12, name: "瀬古 樹", position: "アンカー" },
          { number: 13, name: "渡邊 凌磨", position: "インサイド", alternative: "南野 遥海（42）" },
          { number: 25, name: "安居 海渡", position: "インサイド", alternative: "植木 颯（37）" },
          { number: 10, name: "マテウス サヴィオ", position: "FW", alternative: "南野 遥海（42）" },
          { number: 17, name: "小森 飛絢", position: "FW", alternative: "オナイウ 阿道（45）" },
          { number: 7, name: "金子 拓郎", position: "FW", alternative: "水沼 宏太（背番号未確認）" },
        ],
      },
      // 東京V予想（3-4-2-1）。match-13 actualLineups（東京V公式スタメン）をベースにした
      // 予想スタメン。alternativesはユーザーから対応関係が確認できていないため、
      // 推測で大量に紐付けず今回は未設定のまま。
      // FormationPitchの左右配置はstarters配列の並び順がそのまま画面左→右になるため
      // （行内は反転されない）、画面左→右の目視結果に合わせて各行を並べ替えている
      // （DF：井上・林・鈴木、MF：溝口・平川・齋藤・新井、シャドー：福田・平尾）。
      away: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 5, name: "井上 竜太", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 16, name: "平川 怜", position: "MF" },
          { number: 8, name: "齋藤 功佑", position: "MF" },
          { number: 40, name: "新井 悠太", position: "MF" },
          { number: 14, name: "福田 湧矢", position: "MF" },
          { number: 71, name: "平尾 勇人", position: "MF" },
          { number: 9, name: "染野 唯月", position: "FW" },
        ],
      },
    },
    // 対戦相手（浦和）のフォーメーション案3件。ピッチ図ではなく構造化リストで
    // 比較表示する（新規追加のalternativeFormationsフィールド、他試合には影響しない）。
    // 優先順位はユーザー判断により本命：4-1-2-3／対抗：4-2-3-1／第3候補：3-4-2-1へ変更
    // （旧「案A/B/C」の番号には固執せず、内容と表示順を一致させる）。
    alternativeFormations: [
      {
        // 本命：4-1-2-3。predictedLineups.homeと同一の11名・同一の左右順・同一の背番号を
        // 保持する（本命FormationPitchとこのカードで選手名・背番号が食い違わないように
        // する）。旧「対抗案B」の登録内容を土台に、他エントリで確認済みの背番号を転記した
        // （新規推測なし）。水沼 宏太のみ背番号未確認。
        title: "本命：4-1-2-3",
        formation: "4-1-2-3",
        starters: [
          { role: "GK", number: 1, name: "西川 周作", alternative: "福井 光輝（23）" },
          { role: "DF", number: 88, name: "長沼 洋一" },
          { role: "DF", number: 5, name: "根本 健太" },
          { role: "DF", number: 2, name: "宮本 優太" },
          { role: "DF", number: 6, name: "山根 視来", alternative: "林 幸多郎（18）" },
          { role: "アンカー", number: 12, name: "瀬古 樹" },
          { role: "インサイド", number: 13, name: "渡邊 凌磨", alternative: "南野 遥海（42）" },
          { role: "インサイド", number: 25, name: "安居 海渡", alternative: "植木 颯（37）" },
          { role: "FW", number: 10, name: "マテウス サヴィオ", alternative: "南野 遥海（42）" },
          { role: "FW", number: 17, name: "小森 飛絢", alternative: "オナイウ 阿道（45）" },
          { role: "FW", number: 7, name: "金子 拓郎", alternative: "水沼 宏太（背番号未確認）" },
        ],
        note: "CBの枚数を考えると、今回はこの4バックを本線として見ている。山根がSBに入り、瀬古がアンカーとして中盤の基準点になる。",
      },
      {
        // 対抗：4-2-3-1（旧「対抗案C」）。選手構成は変更せず、優先順位のみ更新する。
        title: "対抗：4-2-3-1",
        formation: "4-2-3-1",
        starters: [
          { role: "GK", name: "西川 周作", alternative: "福井 光輝" },
          { role: "DF", name: "長沼 洋一" },
          { role: "DF", name: "根本 健太" },
          { role: "DF", name: "宮本 優太" },
          { role: "DF", name: "山根 視来", alternative: "林 幸多郎" },
          { role: "ボランチ", name: "瀬古 樹" },
          { role: "ボランチ", name: "植木 颯", alternative: "安居 海渡" },
          { role: "右", name: "金子 拓郎", alternative: "水沼 宏太" },
          { role: "トップ下", name: "渡邊 凌磨", alternative: "南野 遥海" },
          { role: "左", name: "マテウス サヴィオ", alternative: "南野 遥海" },
          { role: "CF", name: "小森 飛絢", alternative: "オナイウ" },
        ],
        note: "瀬古の相方を植木・安居のどちらにするかで中盤の運び方が変わる。CB事情を踏まえると、本命の4-1-2-3に次ぐ有力な対抗案として見ている。",
      },
      {
        // 第3候補：3-4-2-1（旧本命・旧「案A」）。選手構成・工藤起用の説明は変更せず、
        // 優先順位のみ更新する。
        title: "第3候補：3-4-2-1",
        formation: "3-4-2-1",
        starters: [
          { role: "GK", number: 1, name: "西川 周作", alternative: "福井 光輝（23）" },
          { role: "DF", number: 5, name: "根本 健太" },
          { role: "DF", number: 2, name: "宮本 優太" },
          { role: "DF", number: 15, name: "工藤 孝太" },
          { role: "WB", number: 88, name: "長沼 洋一" },
          { role: "MF", number: 25, name: "安居 海渡", alternative: "植木 颯（37）" },
          { role: "MF", number: 12, name: "瀬古 樹" },
          { role: "WB", number: 18, name: "林 幸多郎", alternative: "山根 視来（6）" },
          { role: "シャドー", number: 13, name: "渡邊 凌磨", alternative: "マテウス サヴィオ（10）" },
          { role: "シャドー", number: 7, name: "金子 拓郎", alternative: "南野 遥海（42）" },
          { role: "CF", number: 17, name: "小森 飛絢", alternative: "オナイウ 阿道（45）" },
        ],
        note: "ダニーロ ボザの欠場予定を受け、3バック右CBには工藤 孝太を起用する想定。ただしCBを3枚先発で使い切るとベンチに控えを残しにくいため、今回は第3候補として見ている。",
      },
    ],
    availability: {
      // ダニーロ ボザ：岡山戦で前半15分に負傷交代しており、今回は欠場予定として扱う。
      // 西川・金子・林は体調不良の可能性があるが欠場確定ではないため、ここには含めず
      // predictedLineups（starter本命として維持）とmatchNotesの「コンディション次第」
      // という表現でのみ扱う。
      // 東京V：ユーザー確認済みの欠場予定6名。predictedLineups.awayの先発11名には
      // 含まれていないことを確認済み（矛盾なし）。
      likelyUnavailable: [
        { team: "浦和", players: ["ダニーロ ボザ"] },
        { team: "東京V", players: ["山見 大登", "吉田 泰授", "田邊 秀斗", "宮原 和也", "森田 晃樹", "寺沼 星文"] },
      ],
      suspensionNote: "なし",
      ineligibleNote: "なし",
    },
    // 公式発表されたStarting XI・ベンチ・開始フォーメーション（ユーザー確認済み）。
    // predictedLineupsとは独立したフィールドであり、上書き・削除しない。
    // FW配列はシャドー2枚→CFの順、または該当ポジション区分の順で保持し、既存の
    // OfficialLineups/FormationPitch変換（positions.flatMap(GK→DF→MF→FW) →
    // formationRows[formation]で行分割）により、公式フォーメーション図どおりの
    // 並びで描画される。各バケット内の並び順が画面左→右に対応する。
    // 浦和ベンチのうち本ファイル内に位置情報の前例がなかった稲垣 篤志・片山 瑛一・
    // サミュエル グスタフソン・笹 修大・肥田野 蓮治、東京Vベンチの藤本 寛也は、
    // ユーザーに個別確認済みの値（推測ではない）。
    actualLineups: {
      home: {
        formation: "4-1-2-3",
        starters: {
          GK: ["1 西川 周作"],
          DF: ["18 林 幸多郎", "5 根本 健太", "2 宮本 優太", "6 山根 視来"],
          MF: ["12 瀬古 樹", "37 植木 颯", "25 安居 海渡"],
          FW: ["10 マテウス サヴィオ", "42 南野 遥海", "7 金子 拓郎"],
        },
        bench: {
          GK: ["23 福井 光輝"],
          DF: ["31 稲垣 篤志", "32 片山 瑛一", "88 長沼 洋一"],
          MF: ["11 サミュエル グスタフソン", "33 笹 修大"],
          FW: ["17 小森 飛絢", "36 肥田野 蓮治", "45 オナイウ 阿道"],
        },
      },
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス ヴィドット"],
          DF: ["5 井上 竜太", "4 林 尚輝", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "16 平川 怜", "8 齋藤 功佑", "40 新井 悠太"],
          FW: ["14 福田 湧矢", "71 平尾 勇人", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["29 佐古 真礼"],
          MF: ["2 柴戸 海", "19 藤本 寛也", "28 山本 丈偉", "42 今井 健人"],
          FW: ["7 松橋 優安", "25 熊取谷 一星", "33 一美 和成"],
        },
      },
    },
    // 公式試合記録（ユーザー確認済み）。kickoff時刻・sourceUrlは未確認のため登録しない。
    officialRecord: {
      attendance: 33652,
      weather: "雨のち曇り",
      temperature: "23.1℃",
      humidity: "90%",
    },
    goals: [
      { minute: "24'", scorer: "マテウス サヴィオ", team: "浦和", assist: "金子 拓郎" },
      { minute: "32'", scorer: "マテウス サヴィオ", team: "浦和" },
      { minute: "44'", scorer: "南野 遥海", team: "浦和", assist: "植木 颯" },
      { minute: "62'", scorer: "新井 悠太", team: "東京V", assist: "一美 和成" },
    ],
    // 公式記録どおり両チーム5人ずつ・全10交代を登録（ユーザー確認済み）。
    // 途中交代によるフォーメーション変更はactualLineups（開始時点のみ保持、match-13と
    // 同じ既存の方針）を書き換えず、matchNotes（試合総括）内の文章で表現する。
    substitutions: [
      { minute: "58'", team: "浦和", playerIn: "稲垣 篤志", playerOut: "山根 視来" },
      { minute: "67'", team: "浦和", playerIn: "片山 瑛一", playerOut: "植木 颯" },
      { minute: "67'", team: "浦和", playerIn: "小森 飛絢", playerOut: "南野 遥海" },
      { minute: "80'", team: "浦和", playerIn: "サミュエル グスタフソン", playerOut: "マテウス サヴィオ" },
      { minute: "80'", team: "浦和", playerIn: "長沼 洋一", playerOut: "安居 海渡" },
      { minute: "46'", team: "東京V", playerIn: "一美 和成", playerOut: "平尾 勇人" },
      { minute: "58'", team: "東京V", playerIn: "柴戸 海", playerOut: "齋藤 功佑" },
      { minute: "86'", team: "東京V", playerIn: "松橋 優安", playerOut: "鈴木 海音" },
      { minute: "86'", team: "東京V", playerIn: "藤本 寛也", playerOut: "福田 湧矢" },
      { minute: "89'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "新井 悠太" },
    ],
    // 試合終了レビュー（ユーザー確認済みの試合内容）。戦術軍師β「試合総括」の
    // 本文（getPostMatchAnalysisはmatchNotes[0]のみを参照）にそのまま反映されるよう、
    // 1つの文章としてまとめて登録する。試合前短評だった内容は置き換える
    // （軍師の三策・focusPoints・戦術軍師βパネル自体は削除しない＝既存のまま維持）。
    matchNotes: [
      "前半は浦和の決定力が勝った。24分、溝口のバックパスを金子に奪われ、クロスからサヴィオに先制点を許す。32分にはサヴィオの直接FKが壁の下を抜けて2点目。44分には植木のクロスから南野にヘディングを決められ、0-3で折り返した。東京Vは後半開始から平尾に代えて一美を投入し、3-4-2-1から4-4-2へ変更（右から鈴木、林、井上、溝口の4バック、福田、齋藤、平川、新井の中盤、染野と一美の2トップ）。この変更後はボールを保持する時間が増え、主導権を握った。62分、一美のアシストから新井が右足でゴール右上へ決めて1-3。その後も東京Vが押し込み続けた。浦和は67分に小森と片山を投入し3-4-2-1へ変更した（右から宮本、根本、片山の3バック、稲垣、安居、瀬古、林の中盤、金子とサヴィオのシャドー、小森のCF）が、試合の流れ自体は大きく変わらず、東京Vが攻め、浦和が跳ね返す展開が続いた。ただし東京Vはゴール前まで進んでもシュートまで持ち込めない場面が多かった。最終結果は1-3。東京Vは今季初勝利をまた逃した。前半の3失点があまりにも重かった一方、後半の4-4-2には今後につながる内容もあり、後半の内容を見る限り、4-4-2は今後の選択肢として残したい。リーグ戦はここから約3週間の中断に入り、その間にルヴァンカップと天皇杯が組まれている。この中断期間で守備の立て直しと選手間競争をもう一度進め、後半のように前へ出る時間を90分の中で増やしていきたい。",
    ],
    focusPoints: [
      "4-1-2-3か4-2-3-1か：ボザの欠場予定とCB層を考えると、3バック継続よりも4バックへ戻す可能性をやや高く見ている。4-1-2-3か4-2-3-1か、その中で瀬古がどこに立つかが今回の注目点。",
      "瀬古がいる時間と、いなくなった後：浦和が上向いてきた中で瀬古の存在は大きい。フル出場できる状態かは不透明で、途中交代した後に中盤がどう変わるかまで見たい。",
      "南野をどこで使うか：岡山戦で先発した南野は、インサイド、トップ下、サイドと複数ポジションで使える。先発継続か、途中投入かも含めて今回のキーマン候補。",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "瀬古を自由にさせない",
        description:
          "浦和の4-1-2-3では、瀬古がアンカーとして前進の起点になる。染野と2シャドーで中央への入口を制限し、簡単に前を向かせないことが重要。瀬古から前線へテンポよくボールを入れさせず、浦和の攻撃を外へ追い出したい。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "サヴィオ・金子を前向きにさせない",
        description:
          "両WGのマテウス サヴィオと金子に前向きでボールを持たせない。特に東京VのWB裏や3バック脇で1対1を作られる展開は避けたい。ボールが入ってから対応するのではなく、入る前の段階で圧力を掛けて自由を奪いたい。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "南野を抑え、小森投入にも備える",
        description:
          "先発CFの南野は中央に留まるだけでなく、動きながら最終ラインと中盤の間へ入ってくる。簡単に前を向かせず、サヴィオ・金子との連係を切りたい。後半に小森が投入された場合は、縦への速い攻撃と背後への動きへの警戒を一段上げる必要がある。",
        result: "pending",
      },
    ],
  },
  {
    // ルヴァンカップ1stラウンド2回戦（サガン鳥栖）。9/19浦和戦（match-14）から中10日、
    // 9/29ルヴァン→10/3 U21→10/7天皇杯→10/11 J1という連戦を控える。城福浩監督は中断後に
    // メンバーを一度リセットして考える趣旨の発言をしているため、直近リーグ戦の先発を
    // そのまま踏襲する単純な予想ではなく、トップ戦力・ローテーション・U21との振り分けを
    // 踏まえた2案（ユーザー提供）として登録する。相手（鳥栖）側の予想スタメンは今回未提供の
    // ため、predictedLineups（HOME/AWAY必須ペア）ではなくverdyLineupOptionsを使う。
    id: "match-15",
    homeTeam: opponent("sagan-tosu", "サガン鳥栖"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-09-29T19:00:00+09:00",
    venue: "駅前不動産スタジアム",
    status: "finished",
    // 延長戦を含む最終スコア（サガン鳥栖 2-1 東京V）。
    homeScore: 2,
    awayScore: 1,
    extraTime: true,
    timeSegment: null,
    fixtureMeta: { competition: "ルヴァン", roundLabel: "1stラウンド 2回戦" },
    // 試合終了後の公式記録（ユーザー提供）。actualLineups/goals等は予想（verdyLineupOptions）
    // とは独立して保持し、予想を公式スタメンで上書きしない。sourceUrlは未提供のため設定しない。
    // 審判情報はユーザー提供のとおり記録。
    officialRecord: {
      kickoff: "19:00",
      attendance: 2658,
      weather: "晴れ",
      temperature: "23.5℃",
      humidity: "84%",
      referee: "上田 益也",
      assistantReferees: ["塩津 祐介", "阿部 将茂"],
      fourthOfficial: "山口 大輔",
    },
    // 鳥栖側の並びは提供順のまま（画面左→右は未確認）。#13は両チームに存在する
    // （鳥栖：城定 幹大／東京V：山田 剛綺）。所属はチーム単位で保持する。
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["12 松原 颯汰"],
          DF: ["26 安藤 寿岐", "37 森下 怜哉", "3 神山 京右"],
          MF: ["7 坂本 亘基", "24 山内 翔", "2 松本 凪生", "43 芳野 凱斗"],
          FW: ["16 西澤 健太", "20 中原 輝", "10 鈴木 大馳"],
        },
        bench: {
          GK: ["31 藤嶋 栄介"],
          DF: ["4 今津 佑太", "28 吉田 真那斗", "44 阿部 海大"],
          MF: ["13 城定 幹大", "41 松岡 響祈", "47 伊澤 璃来"],
          FW: ["11 塩浜 遼", "42 合戸 晴矢"],
        },
      },
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["15 鈴木 海音", "29 佐古 真礼", "4 林 尚輝"],
          MF: ["40 新井 悠太", "8 齋藤 功佑", "2 柴戸 海", "14 福田 湧矢"],
          FW: ["38 神田 奏真", "19 藤本 寛也", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["5 井上 竜太", "18 溝口 修平"],
          MF: ["7 松橋 優安", "16 平川 怜", "28 山本 丈偉"],
          FW: ["13 山田 剛綺", "25 熊取谷 一星", "27 白井 亮丞"],
        },
      },
    },
    goals: [
      { minute: "52'", scorer: "塩浜 遼", team: "鳥栖" },
      { minute: "60'", scorer: "藤本 寛也", team: "東京V" },
      { minute: "107'", scorer: "塩浜 遼", team: "鳥栖" },
    ],
    cards: [
      { minute: "19'", player: "森下 怜哉", team: "鳥栖", type: "yellow" },
      { minute: "118'", player: "西澤 健太", team: "鳥栖", type: "yellow" },
      { minute: "31'", player: "佐古 真礼", team: "東京V", type: "yellow" },
      { minute: "58'", player: "新井 悠太", team: "東京V", type: "yellow" },
      { minute: "90+4'", player: "福田 湧矢", team: "東京V", type: "yellow" },
    ],
    // 控え・交代の所属は公式情報に基づき修正済み：#47 伊澤 璃来・#41 松岡 響祈は鳥栖所属
    // （当初は提供表の左右列混在で東京V控えと誤読していた）。#28 山本 丈偉・#27 白井 亮丞・
    // #25 熊取谷 一星・#16 平川 怜・#18 溝口 修平・#5 井上 竜太は東京V所属。
    // 東京V側の91'交代は延長を含むためそのまま記録。
    substitutions: [
      { minute: "57'", team: "東京V", playerIn: "山本 丈偉", playerOut: "柴戸 海" },
      { minute: "57'", team: "東京V", playerIn: "白井 亮丞", playerOut: "神田 奏真" },
      { minute: "79'", team: "東京V", playerIn: "平川 怜", playerOut: "齋藤 功佑" },
      { minute: "79'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "藤本 寛也" },
      { minute: "86'", team: "東京V", playerIn: "溝口 修平", playerOut: "新井 悠太" },
      { minute: "91'", team: "東京V", playerIn: "井上 竜太", playerOut: "林 尚輝" },
      { minute: "37'", team: "鳥栖", playerIn: "合戸 晴矢", playerOut: "鈴木 大馳" },
      { minute: "46'", team: "鳥栖", playerIn: "塩浜 遼", playerOut: "坂本 亘基" },
      { minute: "61'", team: "鳥栖", playerIn: "吉田 真那斗", playerOut: "中原 輝" },
      { minute: "61'", team: "鳥栖", playerIn: "伊澤 璃来", playerOut: "芳野 凱斗" },
      { minute: "86'", team: "鳥栖", playerIn: "松岡 響祈", playerOut: "松本 凪生" },
      { minute: "101'", team: "鳥栖", playerIn: "城定 幹大", playerOut: "山内 翔" },
    ],
    // home=サガン鳥栖 / away=東京V。警告数は提供スタッツのとおり（鳥栖3・東京V3）。
    // 個別の警告選手を確認できたのは鳥栖2名・東京V3名。
    matchStats: {
      home: { shots: 18, shotsOnTarget: 6, possession: "45%", passSuccessRate: "84%", offsides: 1, corners: 4, freeKicks: 15, yellowCards: 3, redCards: 0 },
      away: { shots: 19, shotsOnTarget: 5, possession: "55%", passSuccessRate: "87%", offsides: 4, corners: 7, freeKicks: 19, yellowCards: 3, redCards: 0 },
    },
    verdyProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    opponentProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    matchNotes: [
      "52分に塩浜遼が先制、60分に藤本寛也が同点ゴールを挙げたが、延長107分に塩浜遼が決勝点を挙げ、鳥栖が2-1で勝利した。",
    ],
    focusPoints: [],
    strategies: [],
    verdyLineupOptions: [
      {
        label: "第1案",
        note: "直近の連戦・ローテーションを踏まえた予想の一案。実際の先発とは異なる場合がある。",
        lineup: {
          formation: "3-4-2-1",
          starters: [
            { number: 21, name: "長沢 祐弥", position: "GK" },
            { number: 5, name: "井上 竜太", position: "DF" },
            { number: 29, name: "佐古 真礼", position: "DF" },
            { number: 15, name: "鈴木 海音", position: "DF" },
            { number: 18, name: "溝口 修平", position: "MF" },
            { number: 2, name: "柴戸 海", position: "MF" },
            { number: 8, name: "齋藤 功佑", position: "MF" },
            { number: 40, name: "新井 悠太", position: "MF" },
            { number: 19, name: "藤本 寛也", position: "シャドー" },
            { number: 17, name: "キム ヒョンウ", position: "シャドー" },
            { number: 33, name: "一美 和成", position: "CF" },
          ],
        },
      },
      {
        label: "第2案",
        note: "トップ戦力・ローテーション・U21との振り分けを踏まえた、もう一つの案。実際の先発とは異なる場合がある。",
        lineup: {
          formation: "3-4-2-1",
          starters: [
            { number: 21, name: "長沢 祐弥", position: "GK" },
            { number: 5, name: "井上 竜太", position: "DF" },
            { number: 29, name: "佐古 真礼", position: "DF" },
            { number: 22, name: "内田 陽介", position: "DF" },
            { number: 7, name: "松橋 優安", position: "MF" },
            { number: 2, name: "柴戸 海", position: "MF" },
            { number: 16, name: "平川 怜", position: "MF" },
            { number: 40, name: "新井 悠太", position: "MF" },
            { number: 38, name: "神田 奏真", position: "シャドー" },
            { number: 24, name: "仲山 獅恩", position: "シャドー" },
            { number: 33, name: "一美 和成", position: "CF" },
          ],
        },
      },
    ],
  },
  {
    // 第7節。東京ヴェルディ公式結果ページ（ユーザー確認済み、
    // https://www.verdy.co.jp/match/info/2026091302/result）で試合終了を確認し、
    // 公式記録（スコア・得点・交代・警告）を反映する。
    id: "match-13",
    homeTeam: verdy,
    awayTeam: opponent("jef-united-chiba", "ジェフユナイテッド千葉"),
    isVerdyHome: true,
    kickoffAt: "2026-09-13T18:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 1,
    awayScore: 1,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第7節" },
    verdyProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    opponentProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    predictedLineups: {
      home: {
        formation: "3-4-2-1",
        starters: [
          { number: 1, name: "マテウス", position: "GK" },
          { number: 5, name: "井上 竜太", position: "DF" },
          { number: 4, name: "林 尚輝", position: "DF", alternative: "佐古 真礼" },
          { number: 15, name: "鈴木 海音", position: "DF" },
          { number: 18, name: "溝口 修平", position: "MF" },
          { number: 8, name: "齋藤 功佑", position: "MF" },
          { number: 16, name: "平川 怜", position: "MF" },
          { number: 22, name: "内田 陽介", position: "MF" },
          { number: 14, name: "福田 湧矢", position: "MF", alternative: "キム ヒョンウ" },
          { number: 71, name: "平尾 勇人", position: "MF", alternative: "熊取谷 一星" },
          { number: 9, name: "染野 唯月", position: "FW" },
        ],
      },
      // 千葉予想は4-4-2（公式スタメンではない）。
      away: {
        formation: "4-4-2",
        starters: [
          { number: 19, name: "ホセ スアレス", position: "GK" },
          { number: 67, name: "日高 大", position: "DF" },
          { number: 28, name: "河野 貴志", position: "DF" },
          { number: 66, name: "ダニエル ホール", position: "DF" },
          { number: 39, name: "石尾 陸登", position: "DF" },
          { number: 8, name: "津久井 匠海", position: "MF" },
          { number: 4, name: "田口 泰士", position: "MF", alternative: "小林 祐介" },
          { number: 25, name: "マテウス インディオ", position: "MF" },
          { number: 18, name: "杉山 直宏", position: "MF" },
          { number: 20, name: "石川 大地", position: "FW", alternative: "エリソン" },
          { number: 29, name: "矢村 健", position: "FW" },
        ],
      },
    },
    availability: {
      likelyUnavailable: [
        { team: "東京V", players: ["山見 大登", "吉田 泰授", "田邊 秀斗", "宮原 和也", "森田 晃樹", "寺沼 星文"] },
        { team: "千葉", players: ["喜田 陽", "飯田 貴敬"] },
      ],
      suspensionNote: "なし",
      ineligibleNote: "なし",
    },
    // 公式発表されたStarting XI・ベンチ・開始フォーメーション（ユーザー確認済み公式画面）。
    // predictedLineupsとは独立したフィールドであり、上書き・削除しない。
    // FW配列はシャドー2枚→CFの順で保持し、既存のOfficialLineups/FormationPitch変換
    // （positions.flatMap(GK→DF→MF→FW) → formationRows[3-4-2-1]=[3,4,2,1]で分割）により、
    // シャドー行・CF行が公式フォーメーション画像どおりの並びで描画される（match-11と同じ変換規則）。
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["15 鈴木 海音", "4 林 尚輝", "5 井上 竜太"],
          MF: ["40 新井 悠太", "8 齋藤 功佑", "16 平川 怜", "18 溝口 修平"],
          FW: ["71 平尾 勇人", "14 福田 湧矢", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["22 内田 陽介", "29 佐古 真礼"],
          MF: ["2 柴戸 海", "7 松橋 優安", "20 食野 壮磨"],
          FW: ["25 熊取谷 一星", "33 一美 和成", "38 神田 奏真"],
        },
      },
      away: {
        formation: "4-4-2",
        starters: {
          GK: ["19 ホセ スアレス"],
          DF: ["67 日高 大", "24 鳥海 晃司", "66 ダニエル ホール", "39 石尾 陸登"],
          MF: ["8 津久井 匠海", "25 マテウス インディオ", "5 小林 祐介", "18 杉山 直宏"],
          FW: ["29 矢村 健", "20 石川 大地"],
        },
        bench: {
          GK: ["23 鈴木 椋大"],
          DF: ["28 河野 貴志"],
          MF: ["4 田口 泰士", "6 エドゥアルド", "11 米倉 恒貴", "14 椿 直起", "42 イサカ ゼイン"],
          FW: ["9 呉屋 大翔", "99 エリソン"],
        },
      },
    },
    // 公式試合記録（東京ヴェルディ公式）。シュート/GK(ゴールキック)/CK/FK/オフサイド/PKの
    // 前半・後半・計の表は掲載されているが、TeamMatchStats必須項目のshotsOnTarget・
    // possession・passSuccessRateがこの表には含まれていないため、matchStats自体は
    // 登録しない（必須項目を0や推測で埋めない。match-8と同じ「未確認ならフィールド自体を
    // 省略する」方針）。
    officialRecord: {
      kickoff: "18:04",
      attendance: 15254,
      weather: "曇",
      temperature: "26.3℃",
      sourceUrl: "https://www.verdy.co.jp/match/info/2026091302/result",
    },
    goals: [
      { minute: "58'", scorer: "エリソン", team: "千葉" },
      { minute: "90+2'", scorer: "林 尚輝", team: "東京V" },
    ],
    cards: [
      { minute: "19'", player: "マテウス", team: "東京V", type: "yellow" },
      { minute: "42'", player: "日高 大", team: "千葉", type: "yellow" },
      { minute: "45+1'", player: "福田 湧矢", team: "東京V", type: "yellow" },
      { minute: "52'", player: "石川 大地", team: "千葉", type: "yellow" },
      { minute: "82'", player: "鳥海 晃司", team: "千葉", type: "yellow" },
      { minute: "87'", player: "エリソン", team: "千葉", type: "yellow" },
    ],
    substitutions: [
      { minute: "65'", team: "東京V", playerIn: "一美 和成", playerOut: "平尾 勇人" },
      { minute: "73'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "福田 湧矢" },
      { minute: "73'", team: "東京V", playerIn: "食野 壮磨", playerOut: "齋藤 功佑" },
      { minute: "87'", team: "東京V", playerIn: "松橋 優安", playerOut: "鈴木 海音" },
      { minute: "46'", team: "千葉", playerIn: "エリソン", playerOut: "杉山 直宏" },
      { minute: "73'", team: "千葉", playerIn: "河野 貴志", playerOut: "ダニエル ホール" },
      { minute: "73'", team: "千葉", playerIn: "米倉 恒貴", playerOut: "日高 大" },
      { minute: "83'", team: "千葉", playerIn: "呉屋 大翔", playerOut: "矢村 健" },
      { minute: "90+2'", team: "千葉", playerIn: "田口 泰士", playerOut: "マテウス インディオ" },
    ],
    matchNotes: [
      "千葉は前節で今季初勝利。対する東京Vは、まだリーグ戦で勝利がない。",
      "両チームとも直前にルヴァンカップを戦っていて、メンバーを入れ替えながらこの試合を迎える。",
      "千葉はここまでリーグ戦で15失点。一方の東京Vは総得点がわずか2。数字だけを見れば、千葉の守備と東京Vの得点力のどちらが先に上向くか、という見方もできる。",
      "ただ、両チームとも序盤よりは内容が上向いてきている。千葉は前節で結果を出し、東京Vも少しずつ試合の形は作れてきた。ここから流れをつかむ意味でも大きな一戦になる。",
      "千葉が4-4-2で入るなら、東京Vは3バックで相手の2トップに対して人数を上回りながら前進できるかがひとつのポイント。両WBを高い位置まで押し上げられるか、その一方でボールを失った後に一気に運ばれないかにも注意したい。",
      "ルヴァン明けでどこまでメンバーを戻すのか、後半にどちらが先に足を止めるのか。そのあたりも含めて見ておきたい試合だ。",
    ],
    focusPoints: [
      "千葉15失点 vs 東京V総得点2：千葉はここまでリーグ戦で15失点。一方の東京Vは総得点が2。数字だけを見れば、千葉の守備と東京Vの得点力、どちらが先に上向くかはこの試合の分かりやすい見どころになる。",
      "両WBが高い位置を取れるか：内田と溝口が高い位置を取れると、東京Vは前に人数をかけやすくなる。逆に低い位置に押し込まれると5バック気味になり、攻撃が重くなりやすい。",
      "ルヴァン明けのメンバー構成：両チームとも直前にルヴァンカップを戦い、メンバーを入れ替えている。誰を戻すのか、後半まで運動量を保てるかも見ておきたい。",
    ],
    strategies: [
      {
        orderNo: 1,
        title: "後ろの3対2を使いたい",
        description:
          "千葉が4-4-2で入るなら、東京Vは3バックで相手の2トップに対して人数を上回りやすい。無理に中央へ入れるより、外のCBからWBへ逃がしながら前進できる形を作りたい。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "シャドーが前を向けるか",
        description:
          "福田や平尾が中盤と最終ラインの間で前を向けると、東京Vの攻撃はかなり楽になる。中央が詰まるなら、シャドーを経由してサイドへ出す形でもいい。まずは前を向ける場所を作れるか。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "失った後の一発に注意",
        description:
          "両WBが高い位置まで出た時にボールを失うと、その背後を使われやすい。千葉が前に2枚を残す形なら、最初の縦パスを入れさせないことが大事になる。",
        result: "pending",
      },
    ],
  },
  {
    // ルヴァンカップ1回戦。Jリーグ公式試合記録で確認できた終了後の公式記録のみを保持する。
    id: "match-12",
    homeTeam: opponent("leylac-shiga", "レイラック滋賀FC"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-09-09T18:30:00+09:00",
    venue: "平和堂ＨＡＴＯスタジアム",
    status: "finished",
    homeScore: 0,
    awayScore: 1,
    timeSegment: null,
    fixtureMeta: { competition: "ルヴァン", roundLabel: "1回戦" },
    officialRecord: {
      kickoff: "18:30",
      attendance: 2885,
      weather: "曇り",
      temperature: "22.9℃",
      humidity: "86%",
      sourceUrl: "https://www.jleague.jp/match/leaguecup/2026/090904/",
    },
    actualLineups: {
      home: {
        formation: "4-4-2",
        starters: {
          GK: ["1 伊東 倖希"],
          DF: ["36 前川 智敬", "48 谷田 壮志朗", "2 平井 駿助", "4 井出 敬大"],
          MF: ["23 竜田 柊士", "7 久保 瑛史", "32 海口 彦太", "30 山口 隆希"],
          FW: ["10 人見 拓哉", "29 日野 友貴"],
        },
        bench: {
          GK: ["41 本吉 勇貴"],
          DF: ["55 小野寺 健也"],
          MF: ["8 中村 健人", "11 三宅 海斗", "16 鈴木 翔太", "18 秋山 駿", "66 松原 海斗"],
          FW: ["9 坂元 一渚璃", "77 北條 真汰"],
        },
      },
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["21 長沢 祐弥"],
          DF: ["36 松田 陸", "29 佐古 真礼", "22 内田 陽介"],
          MF: ["7 松橋 優安", "2 柴戸 海", "28 山本 丈偉", "42 今井 健人"],
          FW: ["38 神田 奏真", "24 仲山 獅恩", "27 白井 亮丞"],
        },
        bench: {
          GK: ["41 中村 圭佑"],
          DF: ["50 カマラ シェック セザール"],
          MF: ["20 食野 壮磨", "30 川村 楽人"],
          FW: ["13 山田 剛綺", "17 キム ヒョンウ", "25 熊取谷 一星", "51 大藤 颯太", "71 平尾 勇人"],
        },
      },
    },
    goals: [{ minute: "90+5'", scorer: "キム ヒョンウ", team: "東京V" }],
    cards: [
      { minute: "27'", player: "柴戸 海", team: "東京V", type: "yellow" },
      { minute: "33'", player: "神田 奏真", team: "東京V", type: "yellow" },
      { minute: "75'", player: "食野 壮磨", team: "東京V", type: "yellow" },
      { minute: "90+2'", player: "今井 健人", team: "東京V", type: "yellow" },
      { minute: "34'", player: "久保 瑛史", team: "滋賀", type: "yellow" },
    ],
    substitutions: [
      { minute: "14'", team: "東京V", playerIn: "平尾 勇人", playerOut: "神田 奏真" },
      { minute: "14'", team: "東京V", playerIn: "食野 壮磨", playerOut: "柴戸 海" },
      { minute: "23'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "松橋 優安" },
      { minute: "30'", team: "東京V", playerIn: "キム ヒョンウ", playerOut: "白井 亮丞" },
      { minute: "23'", team: "滋賀", playerIn: "北條 真汰", playerOut: "日野 友貴" },
      { minute: "23'", team: "滋賀", playerIn: "三宅 海斗", playerOut: "山口 隆希" },
      { minute: "23'", team: "滋賀", playerIn: "松原 海斗", playerOut: "竜田 柊士" },
      { minute: "14'", team: "滋賀", playerIn: "中村 健人", playerOut: "久保 瑛史" },
      { minute: "34'", team: "滋賀", playerIn: "秋山 駿", playerOut: "前川 智敬" },
    ],
    matchStats: {
      home: { shots: 12, shotsOnTarget: 3, possession: "49%", passSuccessRate: "74%", offsides: 1, corners: 5, freeKicks: 15, yellowCards: 1, redCards: 0 },
      away: { shots: 15, shotsOnTarget: 6, possession: "51%", passSuccessRate: "80%", offsides: 0, corners: 7, freeKicks: 15, yellowCards: 4, redCards: 0 },
    },
    verdyProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    opponentProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    matchNotes: [], focusPoints: [], strategies: [],
  },
  {
    // 第6節。公式試合記録（https://www.jleague.jp/match/j1/2026/090608/）で確認できた
    // 試合終了記録。試合前の予測・分析は作成せず、公式記録のみを保持する。
    id: "match-11",
    homeTeam: opponent("cerezo-osaka", "セレッソ大阪"),
    awayTeam: verdy,
    isVerdyHome: false,
    kickoffAt: "2026-09-06T19:00:00+09:00",
    venue: "YANMAR HANASAKA STADIUM",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第6節" },
    officialRecord: {
      kickoff: "19:00",
      attendance: 16939,
      weather: "曇り一時雨",
      temperature: "26℃",
      humidity: "76%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/090608/",
    },
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["23 中村 航輔"], DF: ["4 井上 黎生人", "44 畠中 槙之輔", "27 ディオン クールズ"],
          MF: ["66 大畑 歩夢", "36 ジャクソン アーバイン", "10 田中 駿汰", "2 中村 拓海"],
          FW: ["14 横山 夢樹", "41 小見 洋太", "11 チアゴ アンドラーデ"],
        },
        bench: { GK: [], DF: [], MF: [], FW: [] },
      },
      away: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"], DF: ["5 井上 竜太", "29 佐古 真礼", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "8 齋藤 功佑", "16 平川 怜", "40 新井 悠太"],
          FW: ["14 福田 湧矢", "71 平尾 勇人", "9 染野 唯月"],
        },
        bench: { GK: [], DF: [], MF: [], FW: [] },
      },
    },
    goals: [],
    cards: [{ minute: "16'", player: "小見 洋太", team: "東京V", type: "yellow" }],
    substitutions: [
      { minute: "44'", team: "東京V", playerIn: "柴戸 海", playerOut: "食野 壮磨" },
      { minute: "44'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "松橋 優安" },
      { minute: "44'", team: "東京V", playerIn: "パブロ サバック", playerOut: "横山 夢樹" },
      { minute: "40'", team: "Ｃ大阪", playerIn: "香川 真司", playerOut: "大畑 歩夢" },
      { minute: "33'", team: "Ｃ大阪", playerIn: "神田 奏真", playerOut: "福田 湧矢" },
      { minute: "28'", team: "Ｃ大阪", playerIn: "ルーカス フェルナンデス", playerOut: "チアゴ アンドラーデ" },
      { minute: "19'", team: "東京V", playerIn: "松橋 優安", playerOut: "平尾 勇人" },
      { minute: "19'", team: "東京V", playerIn: "食野 壮磨", playerOut: "齋藤 功佑" },
      { minute: "19'", team: "東京V", playerIn: "奥田 勇斗", playerOut: "中村 拓海" },
      { minute: "16'", team: "Ｃ大阪", playerIn: "櫻川 ソロモン", playerOut: "小見 洋太" },
    ],
    matchStats: {
      home: { shots: 17, shotsOnTarget: 2, possession: "62%", passSuccessRate: "81%", distance: "118.1km", sprints: 141, offsides: 2, corners: 8, freeKicks: 10, yellowCards: 1, redCards: 0 },
      away: { shots: 5, shotsOnTarget: 2, possession: "38%", passSuccessRate: "68%", distance: "120.4km", sprints: 152, offsides: 0, corners: 3, freeKicks: 8, yellowCards: 0, redCards: 0 },
    },
    verdyProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    opponentProfile: { formation: "情報準備中", characteristics: { attack: "情報準備中", defense: "情報準備中" }, keyPlayers: [], recentTrend: "情報準備中" },
    matchNotes: [], focusPoints: [], strategies: [],
  },
  {
    // 第1節。公式試合記録（https://www.jleague.jp/match/j1/2026/080901/）で確認できた
    // 事実のみを反映。当時PRE_MATCH分析・predictedLineupsを作成していなかったため、
    // 後から予想を捏造して追加しない（verdyProfile/opponentProfileは情報準備中のまま維持）。
    id: "match-0",
    homeTeam: verdy,
    awayTeam: opponent("kawasaki-frontale", "川崎フロンターレ"),
    isVerdyHome: true,
    kickoffAt: "2026-08-09T18:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 1,
    awayScore: 1,
    timeSegment: null,
    fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第1節" },
    officialRecord: {
      kickoff: "18:00",
      attendance: 27452,
      weather: "晴れ",
      temperature: "30℃",
      humidity: "69%",
      sourceUrl: "https://www.jleague.jp/match/j1/2026/080901/",
    },
    goals: [
      { minute: "46'", scorer: "溝口 修平", team: "東京V" },
      { minute: "90+6'", scorer: "ラザル ロマニッチ", team: "川崎F" },
    ],
    cards: [{ minute: "68'", player: "伊藤 達哉", team: "川崎F", type: "yellow" }],
    substitutions: [
      { minute: "61'", team: "川崎F", playerIn: "マルシーニョ", playerOut: "紺野 和也" },
      { minute: "61'", team: "川崎F", playerIn: "ラザル ロマニッチ", playerOut: "持山 匡佑" },
      { minute: "63'", team: "東京V", playerIn: "仲山 獅恩", playerOut: "松橋 優安" },
      { minute: "63'", team: "東京V", playerIn: "井上 竜太", playerOut: "鈴木 海音" },
      { minute: "73'", team: "東京V", playerIn: "熊取谷 一星", playerOut: "食野 壮磨" },
      { minute: "75'", team: "川崎F", playerIn: "大関 友翔", playerOut: "橘田 健人" },
      { minute: "75'", team: "川崎F", playerIn: "佐々木 旭", playerOut: "三浦 颯太" },
      { minute: "80'", team: "東京V", playerIn: "白井 亮丞", playerOut: "溝口 修平" },
      { minute: "80'", team: "東京V", playerIn: "新井 悠太", playerOut: "福田 湧矢" },
      { minute: "86'", team: "川崎F", playerIn: "宮城 天", playerOut: "山本 悠樹" },
    ],
    matchStats: {
      home: {
        shots: 14,
        shotsOnTarget: 4,
        possession: "34%",
        passSuccessRate: "72%",
        distance: "117.6km",
        sprints: 116,
        offsides: 1,
        corners: 4,
        freeKicks: 10,
        yellowCards: 0,
        redCards: 0,
      },
      away: {
        shots: 15,
        shotsOnTarget: 4,
        possession: "66%",
        passSuccessRate: "84%",
        distance: "111.9km",
        sprints: 108,
        offsides: 2,
        corners: 4,
        freeKicks: 15,
        yellowCards: 1,
        redCards: 0,
      },
    },
    /**
     * actual formation配置はユーザーが試合映像／公式表示から確認した配置を正として登録
     * （Phase 6-I.4追加指示）。OfficialLineups→FormationPitchはGK/DF/MF/FWの配列を
     * formationRows（3-4-2-1: [3,4,2,1] / 4-2-3-1: [4,2,3,1]）で単純にスライスして
     * 行分割するため、各配列内の並び順＝ピッチ上の行・左右位置に直結する。
     * 3-4-2-1のFW配列は「先頭2名＝シャドー、最後の1名＝アペックス（1トップ）」、
     * 4-2-3-1のMF配列は「先頭2名＝アンカー、続く3名＝2列目」としてスライスされる。
     */
    actualLineups: {
      home: {
        formation: "3-4-2-1",
        starters: {
          GK: ["1 マテウス"],
          DF: ["6 宮原 和也", "4 林 尚輝", "15 鈴木 海音"],
          MF: ["18 溝口 修平", "20 食野 壮磨", "16 平川 怜", "22 内田 陽介"],
          FW: ["14 福田 湧矢", "7 松橋 優安", "9 染野 唯月"],
        },
        bench: {
          GK: ["21 長沢 祐弥"],
          DF: ["5 井上 竜太", "29 佐古 真礼"],
          MF: ["24 仲山 獅恩", "28 山本 丈偉", "40 新井 悠太"],
          FW: ["25 熊取谷 一星", "27 白井 亮丞", "45 寺沼 星文"],
        },
      },
      away: {
        formation: "4-2-3-1",
        starters: {
          GK: ["49 スベンド ブローダーセン"],
          DF: ["13 三浦 颯太", "4 ペドロ ホマーノ", "3 谷口 栄斗", "29 山原 怜音"],
          MF: ["6 山本 悠樹", "8 橘田 健人", "17 伊藤 達哉", "14 脇坂 泰斗", "18 紺野 和也"],
          FW: ["20 持山 匡佑"],
        },
        bench: {
          GK: ["1 山口 瑠伊"],
          DF: ["5 佐々木 旭", "22 フィリップ ウレモヴィッチ"],
          MF: ["16 大関 友翔", "19 河原 創", "34 長 璃喜"],
          FW: ["9 ラザル ロマニッチ", "23 マルシーニョ", "24 宮城 天"],
        },
      },
    },
    verdyProfile: {
      formation: "情報準備中",
      characteristics: { attack: "情報準備中", defense: "情報準備中" },
      keyPlayers: [],
      recentTrend: "情報準備中",
    },
    opponentProfile: {
      formation: "情報準備中",
      characteristics: { attack: "情報準備中", defense: "情報準備中" },
      keyPlayers: [],
      recentTrend: "情報準備中",
    },
    matchNotes: [
      "46分に溝口修平、90+6分に川崎のラザル ロマニッチがそれぞれ得点し、1-1で終了。",
    ],
    focusPoints: [],
    strategies: [],
  },
  {
    id: "match-2",
    homeTeam: verdy,
    awayTeam: opponent("yokohama-blue", "YOKOHAMA BLUE FC"),
    isVerdyHome: true,
    isDemo: true,
    kickoffAt: "2026-08-08T14:00:00+09:00",
    venue: "味の素スタジアム",
    status: "live",
    homeScore: 1,
    awayScore: 1,
    timeSegment: "second_late",
    verdyProfile: {
      formation: "4-3-3",
      characteristics: {
        attack: "サイドを起点にテンポよくボールを動かす攻撃が持ち味。",
        defense: "前線からの規律あるプレスで相手のビルドアップを制限する。",
      },
      keyPlayers: [{ name: "10 山内 蓮", note: "中盤でゲームを組み立てるキーマン。" }],
      recentTrend: "直近5試合で3勝1分1敗、後半の得点が多い傾向。",
    },
    opponentProfile: {
      formation: "3-5-2",
      characteristics: {
        attack: "中央密集からのコンビネーションが持ち味。",
        defense: "3バックのため、サイドの1対1守備に不安がある。",
      },
      keyPlayers: [{ name: "11 川原 匠", note: "得点感覚に優れる2トップの一角。" }],
      recentTrend: "終盤に失点する試合が多く、体力面に課題。",
    },
    matchNotes: ["前半途中から相手が3バックへ変更し、中盤の噛み合わせが変化した。"],
    focusPoints: ["終盤の運動量勝負", "セットプレーの精度"],
    strategies: [
      {
        orderNo: 1,
        title: "相手右サイド裏を狙う",
        description: "相手の右サイドバックは背後のスペース管理に課題がある。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "中盤で数的優位を作る",
        description: "3バックの相手に対し中盤で数的優位を作りたい。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "終盤の運動量に注意",
        description: "相手は終盤に失点する試合が多く、押し込みが効きやすい。",
        result: "pending",
      },
    ],
  },
  {
    id: "match-3",
    homeTeam: opponent("chiba-united", "CHIBA UNITED"),
    awayTeam: verdy,
    isVerdyHome: false,
    isDemo: true,
    kickoffAt: "2026-08-01T15:00:00+09:00",
    venue: "フクダ電子アリーナ",
    status: "half_time",
    homeScore: 0,
    awayScore: 0,
    timeSegment: "first_late",
    verdyProfile: {
      formation: "4-3-3",
      characteristics: {
        attack: "サイドを起点にテンポよくボールを動かす攻撃が持ち味。",
        defense: "前線からの規律あるプレスで相手のビルドアップを制限する。",
      },
      keyPlayers: [{ name: "9 大道寺 陸", note: "決定力の高いストライカー。" }],
      recentTrend: "アウェイでは慎重な入りをする傾向がある。",
    },
    opponentProfile: {
      formation: "4-2-3-1",
      characteristics: {
        attack: "トップ下を経由した崩しが持ち味。",
        defense: "ボランチ2枚の守備範囲が広く安定している。",
      },
      keyPlayers: [{ name: "8 三田村 悠", note: "攻守にわたり存在感のあるボランチ。" }],
      recentTrend: "ホームでは堅い守備をベースに試合を進める。",
    },
    matchNotes: ["前半はお互い決定機が少なく、様子見の展開が続いた。"],
    focusPoints: ["後半の運動量", "サイドチェンジの精度"],
    strategies: [
      {
        orderNo: 1,
        title: "サイドチェンジでリズムを変える",
        description: "相手の守備が中央に寄る傾向があり、サイドチェンジで揺さぶりたい。",
        result: "pending",
      },
      {
        orderNo: 2,
        title: "ボランチ脇のスペースを使う",
        description: "相手ボランチが広い守備範囲を持つ分、背後のスペースが空きやすい。",
        result: "pending",
      },
      {
        orderNo: 3,
        title: "後半早い時間の入りを慎重に",
        description: "アウェイでは入りが慎重になりやすく、後半立ち上がりのミスに注意したい。",
        result: "pending",
      },
    ],
  },
  {
    id: "match-4",
    homeTeam: verdy,
    awayTeam: opponent("saitama-fc", "SAITAMA FC"),
    isVerdyHome: true,
    isDemo: true,
    kickoffAt: "2026-07-25T18:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 2,
    awayScore: 1,
    timeSegment: null,
    verdyProfile: {
      formation: "4-3-3",
      characteristics: {
        attack: "サイドを起点にテンポよくボールを動かす攻撃が持ち味。",
        defense: "前線からの規律あるプレスで相手のビルドアップを制限する。",
      },
      keyPlayers: [{ name: "9 大道寺 陸", note: "決定力の高いストライカー。" }],
      recentTrend: "直近5試合で3勝1分1敗。",
    },
    opponentProfile: {
      formation: "4-4-2",
      characteristics: {
        attack: "セットプレーからの得点力が高い。",
        defense: "対人守備は強いが、背後のケアに課題。",
      },
      keyPlayers: [{ name: "5 東 一馬", note: "セットプレーの精度が高いCB。" }],
      recentTrend: "アウェイでは失点が増える傾向。",
    },
    matchNotes: ["相手はセットプレーからの失点が多い。"],
    focusPoints: ["セットプレーの守備", "背後のスペース管理"],
    strategies: [
      {
        orderNo: 1,
        title: "相手右サイド裏を狙う",
        description: "相手の右サイドバックは背後のスペース管理に課題がある。",
        result: "hit",
        resultComment: "前半20分、左サイドからの崩しで先制点につながった。",
      },
      {
        orderNo: 2,
        title: "セットプレーを警戒する",
        description: "相手はセットプレーからの得点力が高く、守備の集中が必要。",
        result: "partial",
        resultComment: "失点はセットプレーからだったが、それ以外はほぼ抑えられた。",
      },
      {
        orderNo: 3,
        title: "終盤の運動量で上回る",
        description: "終盤にかけて運動量で上回り、試合を優位に進めたい。",
        result: "hit",
        resultComment: "後半終盤に追加点を奪い、試合を決定づけた。",
      },
    ],
  },
  {
    id: "match-5",
    homeTeam: opponent("kanagawa-athletic", "KANAGAWA ATHLETIC"),
    awayTeam: verdy,
    isVerdyHome: false,
    isDemo: true,
    kickoffAt: "2026-07-18T19:00:00+09:00",
    venue: "三ツ沢公園球技場",
    status: "finished",
    homeScore: 0,
    awayScore: 0,
    timeSegment: null,
    verdyProfile: {
      formation: "4-3-3",
      characteristics: { attack: "サイドを起点にテンポよくボールを動かす攻撃が持ち味。", defense: "前線からの規律あるプレス。" },
      keyPlayers: [{ name: "10 山内 蓮", note: "中盤の司令塔。" }],
      recentTrend: "アウェイでは決定力を欠く試合が続いた。",
    },
    opponentProfile: {
      formation: "5-3-2",
      characteristics: { attack: "カウンター主体。", defense: "5バックで堅く守る。" },
      keyPlayers: [{ name: "3 桐生 蓮太", note: "守備の要となるCB。" }],
      recentTrend: "ホームでは守備を固める傾向。",
    },
    matchNotes: ["相手は5バックで守りを固めてくることが予想された。"],
    focusPoints: ["崩しの引き出しの多さ", "セカンドボールの回収"],
    strategies: [
      {
        orderNo: 1,
        title: "サイドを深くえぐる",
        description: "5バックの守備網を横に広げるため、サイドの深い位置を狙う。",
        result: "partial",
        resultComment: "深さは作れたが最後のクロスの質が課題として残った。",
      },
      {
        orderNo: 2,
        title: "セカンドボールを支配する",
        description: "跳ね返りの多い展開を想定し、中盤でのセカンドボール回収を徹底する。",
        result: "miss",
        resultComment: "相手のセカンドボール回収が上回り、リズムを作れなかった。",
      },
      {
        orderNo: 3,
        title: "終盤の交代カードで変化をつける",
        description: "終盤に前線の交代でリズムを変えたい。",
        result: "partial",
        resultComment: "変化は出せたが、決定機はわずかにとどまった。",
      },
    ],
  },
  {
    id: "match-6",
    homeTeam: verdy,
    awayTeam: opponent("shonan-united", "SHONAN UNITED"),
    isVerdyHome: true,
    isDemo: true,
    kickoffAt: "2026-07-11T18:00:00+09:00",
    venue: "味の素スタジアム",
    status: "finished",
    homeScore: 1,
    awayScore: 2,
    timeSegment: null,
    verdyProfile: {
      formation: "4-3-3",
      characteristics: { attack: "サイドを起点にテンポよくボールを動かす攻撃が持ち味。", defense: "前線からの規律あるプレス。" },
      keyPlayers: [{ name: "9 大道寺 陸", note: "決定力の高いストライカー。" }],
      recentTrend: "ホームでは得点力が高い一方、守備の集中力に波がある。",
    },
    opponentProfile: {
      formation: "4-3-3",
      characteristics: { attack: "個の突破力を活かした攻撃。", defense: "ハイラインを敷く積極的な守備。" },
      keyPlayers: [{ name: "17 湊 悠真", note: "突破力のあるドリブラー。" }],
      recentTrend: "アウェイでも得点力を落とさない傾向。",
    },
    matchNotes: ["相手は個の突破力が高く、1対1での対応が鍵になる。"],
    focusPoints: ["1対1での対応", "ハイラインの背後管理"],
    strategies: [
      {
        orderNo: 1,
        title: "背後のスペースを管理する",
        description: "相手のハイラインに対し、背後を突く形を作りたい。",
        result: "miss",
        resultComment: "逆に自陣の背後を突かれる形で先制を許した。",
      },
      {
        orderNo: 2,
        title: "個の突破を複数人で対応する",
        description: "相手のドリブラーに対し、1人で無理に対応しない連携を徹底する。",
        result: "partial",
        resultComment: "前半は機能したが、後半に対応が乱れる場面があった。",
      },
      {
        orderNo: 3,
        title: "早い時間での先制を狙う",
        description: "試合の主導権を握るため、早い時間帯での得点を狙う。",
        result: "miss",
        resultComment: "先に失点する展開となり、狙いとは逆の入りになった。",
      },
    ],
  },
];

// Top/Archiveなど公開一覧向け。isDemoなmatchはここでは除外するが、
// getMatchByIdはURL直接アクセスでの開発回帰確認用にmatches全体を対象のまま残す。
const publicMatches = matches.filter((m) => !m.isDemo);

export function getMatchById(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}

export function getNextMatch(): Match | null {
  const upcoming = publicMatches
    .filter((m) => m.status === "scheduled")
    .sort((a, b) => new Date(a.kickoffAt).getTime() - new Date(b.kickoffAt).getTime());
  // scheduledな試合が無い場合は過去試合へフォールバックしない（過去試合を
  // NEXT MATCHとして誤表示しないため）。呼び出し側でnullを空状態として扱う。
  return upcoming[0] ?? null;
}

export function getRecentFinishedMatch(): Match {
  const finished = publicMatches
    .filter((m) => m.status === "finished")
    .sort((a, b) => new Date(b.kickoffAt).getTime() - new Date(a.kickoffAt).getTime());
  return finished[0] ?? matches[0];
}

export function getArchiveMatches(): Match[] {
  return publicMatches
    .filter((m) => m.status === "finished")
    .sort((a, b) => new Date(b.kickoffAt).getTime() - new Date(a.kickoffAt).getTime());
}
