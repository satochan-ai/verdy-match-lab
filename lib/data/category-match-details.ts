import { omiyaEmpressMatch } from "../mock/beleza-omiya-empress.ts";
import { empressCerezoMatch } from "../mock/beleza-cerezo-empress.ts";
import { chukyoMatch } from "../mock/beleza-chukyo-empress.ts";
import { belezaMatch, belezaMatch1, belezaMatch2, belezaMatch3, belezaMatch4, belezaMatch5, belezaElfenMatch, belezaUrawaCupMatch, belezaReginaMatch } from "../mock/beleza.ts";
import { u21Match, u21Match1, u21ShimizuMatch, u21KawasakiMatch } from "../mock/u21.ts";
import { u21IwataMatch } from "../mock/u21-iwata-result.ts";
import { belezaReginaLeagueMatch } from "../mock/beleza-regina-league.ts";
import { belezaElfenLeagueMatch } from "../mock/beleza-elfen-league.ts";
import { belezaCerezoLeagueMatch } from "../mock/beleza-cerezo-league.ts";
import { belezaOmiyaLeagueMatch } from "../mock/beleza-omiya-league.ts";
import { belezaStellaLeagueMatch } from "../mock/beleza-stella-league.ts";
import { belezaNiigataLeagueMatch } from "../mock/beleza-niigata-league.ts";
import { belezaSendaiLeagueMatch } from "../mock/beleza-sendai-league.ts";
import { belezaInacLeagueMatch } from "../mock/beleza-inac-league.ts";

import { u21NagoyaMatch } from "../mock/u21-nagoya-result.ts";
import { u21GambaMatch } from "../mock/u21-gamba-result.ts";
import { u21KobeMatch } from "../mock/u21-kobe-result.ts";

import { u21NagasakiMatch } from "../mock/u21-nagasaki-result.ts";

import { u21OkayamaMatch } from "../mock/u21-okayama-result.ts";

// 詳細ルートが描画できる登録データを正本とし、一覧の任意IDは受け付けない。
const details = {
  beleza: [omiyaEmpressMatch, empressCerezoMatch, chukyoMatch, belezaMatch, belezaMatch1, belezaMatch2, belezaMatch3, belezaMatch4, belezaMatch5, belezaElfenMatch, belezaUrawaCupMatch, belezaReginaMatch, belezaReginaLeagueMatch, belezaElfenLeagueMatch, belezaCerezoLeagueMatch, belezaOmiyaLeagueMatch, belezaStellaLeagueMatch, belezaNiigataLeagueMatch, belezaSendaiLeagueMatch, belezaInacLeagueMatch],
  u21: [u21Match, u21Match1, u21ShimizuMatch, u21KawasakiMatch, u21IwataMatch, u21NagoyaMatch, u21GambaMatch, u21KobeMatch, u21NagasakiMatch, u21OkayamaMatch],
};

export function getCategoryDetailHref(category: keyof typeof details, id: string | undefined): string | undefined {
  return id && details[category].some((match) => match?.id === id)
    ? `/${category}/matches/${encodeURIComponent(id)}` : undefined;
}
