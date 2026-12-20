import assert from "node:assert/strict";
import test from "node:test";
import { scheduleMatches } from "../mock/schedule.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getUpcomingFixtures } from "./fixture-selectors.ts";

test("公式日程の第22〜38節とNEXT 5", () => {
  const expected = [["第22節", "2027-02-20T15:00:00+09:00", false, "サンフレッチェ広島", "エディオンピースウイング広島"], ["第23節", "2027-02-28T15:00:00+09:00", false, "京都サンガF.C.", "サンガスタジアム by ＫＹＯＣＥＲＡ"], ["第24節", "2027-03-06T15:00:00+09:00", true, "横浜F・マリノス", "ＭＵＦＧスタジアム"], ["第25節", "2027-03-10T19:00:00+09:00", false, "ジェフユナイテッド千葉", "フクダ電子アリーナ"], ["第26節", "2027-03-13T15:00:00+09:00", true, "水戸ホーリーホック", "味の素スタジアム"], ["第27節", "2027-03-20T16:00:00+09:00", false, "柏レイソル", "三協フロンテア柏スタジアム"], ["第28節", "2027-04-03T15:00:00+09:00", true, "FC町田ゼルビア", "味の素スタジアム"], ["第29節", "2027-04-10T15:00:00+09:00", true, "ガンバ大阪", "味の素スタジアム"], ["第30節", "2027-04-17T17:00:00+09:00", false, "川崎フロンターレ", "Ｕｖａｎｃｅとどろきスタジアム　ｂｙ　Ｆｕｊｉｔｓｕ"], ["第31節", "2027-04-24T14:00:00+09:00", true, "清水エスパルス", "味の素スタジアム"], ["第32節", "2027-04-29T14:00:00+09:00", false, "アビスパ福岡", "ベスト電器スタジアム"], ["第33節", "2027-05-04T15:00:00+09:00", true, "セレッソ大阪", "味の素スタジアム"], ["第34節", "2027-05-09T14:00:00+09:00", false, "FC東京", "味の素スタジアム"], ["第35節", "2027-05-15T15:00:00+09:00", false, "ヴィッセル神戸", "ノエビアスタジアム神戸"], ["第36節", "2027-05-22T14:00:00+09:00", true, "V・ファーレン長崎", "味の素スタジアム"], ["第37節", "2027-05-29T14:00:00+09:00", true, "ファジアーノ岡山", "味の素スタジアム"], ["第38節", "2027-06-06T14:00:00+09:00", false, "名古屋グランパス", "パロマ瑞穂スタジアム"]];
  const actual = scheduleMatches.filter(f => f.competition === "j1" && Number(f.round?.match(/第(\d+)節/)?.[1]) >= 22);
  assert.deepEqual(actual.map(f => [f.round, f.kickoffAt, f.isVerdyHome, f.opponentName, f.venue]), expected);
  assert.equal(new Set(scheduleMatches.map(f => f.id)).size, scheduleMatches.length);
  assert.equal(scheduleMatches.filter(f => f.round === "第21節" && f.competition === "j1").length, 1);
  assert.deepEqual(getUpcomingFixtures(topFixtures, new Date("2026-12-20T00:00:00+09:00"), 5).map(f => f.opponentName), ["浦和レッズ", "サンフレッチェ広島", "京都サンガF.C.", "横浜F・マリノス", "ジェフユナイテッド千葉"]);
});
