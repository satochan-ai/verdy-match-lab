import type { CommonFixture } from "../types/fixture";
/** 岡山戦の結果登録前を再現する。過去の遷移テストが現行結果に依存しないようにする。 */
export const beforeOkayamaResult = (fixtures: readonly CommonFixture[]): CommonFixture[] => fixtures
  .filter(f => f.id !== "u21-east-6-urawa")
  .map(f => f.id === "u21-next-9" ? { ...f, status: "scheduled", score: undefined, detailMatchId: undefined } : f);
