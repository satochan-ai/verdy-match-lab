import type { CommonFixture } from "@/lib/types/fixture";
import type { Strategy } from "@/types/domain";

// 行は攻撃方向を上にした左から右の予想。公式先発ではない。
export const verdyLineup = [
  [{number:25,name:"熊取谷一星",role:"FW"},{number:33,name:"一美和成",role:"FW"}],
  [{number:14,name:"福田湧矢",role:"左MF"},{number:16,name:"平川怜",role:"中央MF"},{number:10,name:"森田晃樹",role:"中央MF"},{number:7,name:"松橋優安",role:"右MF"}],
  [{number:18,name:"溝口修平",role:"左SB"},{number:29,name:"佐古真礼",role:"CB"},{number:4,name:"林尚輝",role:"CB"},{number:22,name:"内田陽介",role:"右SB"}],
  [{number:1,name:"マテウス",role:"GK"}],
];
export const kyotoLineup = [
  [{number:9,name:"ラファエル エリアス",nameBreak:"ラファエル ",role:"FW"}],
  [{number:23,name:"加藤拓己",role:"シャドー"},{number:77,name:"新井晴樹",role:"シャドー"}],
  [{number:62,name:"志知孝明",role:"WB"},{number:6,name:"ジョアン ペドロ",nameBreak:"ジョアン ",role:"中央MF"},{number:10,name:"福岡慎平",role:"中央MF"},{number:44,name:"佐藤響",role:"WB"}],
  [{number:15,name:"永田倖大",role:"CB"},{number:50,name:"鈴木義宜",role:"CB"},{number:5,name:"アピアタウィア久",nameBreak:"アピアタウィア",role:"CB"}],
  [{number:1,name:"太田岳志",role:"GK"}],
];
export const kyotoStrategies = [
 {orderNo:1,title:"新井晴樹に自由を与えない",description:"京都の新井・佐藤が右に並ぶ場合、福田が内側へのパスコースを制限し、溝口が対面するWBに対応、平川が中央のスペースを管理する。新井が反対側なら松橋・内田・森田で同様に分担する。林・佐古はエリアスとファーを管理し、受け渡しを確認する。",result:"pending"},
 {orderNo:2,title:"3バックの脇とセカンドボールを狙う",description:"一美を中央の起点に、左FW熊取谷はCBとWBの間や背後へ動き、右MF松橋が斜めに侵入する。福田・溝口も左から関与し、平川・森田の一方は回収に残る。相手の配置に応じて低い折り返し、ファーへのクロス、スルーパスを選ぶ。京都が4バックならSBとCBの間やSBの背後を狙う。染野が医学的に出場可能な別案では染野がFW、熊取谷が右MFを担う。",result:"pending"},
 {orderNo:3,title:"終盤に向けた交代を先手で設計する",description:"京都の75分以降の得点も意識する。55〜65分にサイド・中央の強度維持、70〜78分にFWまたは右SB、83分以降に残りの交代を検討する。時刻は目安で、同点・ビハインド時は白井・山見など攻撃面、リード時は齋藤・柴戸など中央の強度維持を選択肢とする。当日のベンチ入りと状況を前提に通常5人・3機会を超えず、ハーフタイムや特別な交代規定は別途考慮する。",result:"pending"},
] satisfies Strategy[];
export function shouldShowKyotoPreview(fixture: Pick<CommonFixture, "id" | "status"> | undefined) {
 return fixture?.id === "sched-kyoto" && (fixture.status === "scheduled" || fixture.status === "live" || fixture.status === "half_time");
}
