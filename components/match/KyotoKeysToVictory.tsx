import { SectionHeader } from "@/components/ui/SectionHeader";
import { attackPatterns, gamePlans, victoryConditions, viewingPoints } from "@/lib/match/kyoto-keys-to-victory";

function TacticalDiagram({ pattern, index }: { pattern: typeof attackPatterns[number]; index: number }) {
 return <figure className="space-y-2"><svg viewBox="0 0 320 290" role="img" aria-label={`${pattern.title}の戦術提案の模式図`} className="w-full max-w-md border border-primary-green bg-surface-tint">
  <defs><marker id={`arrow-move-${index}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#006b48" /></marker><marker id={`arrow-pass-${index}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#9a5b00" /></marker></defs>
  <rect x="12" y="34" width="296" height="245" fill="none" stroke="#8ab9a3" /><rect x="65" y="34" width="190" height="94" fill="none" stroke="#679d83" strokeWidth="2"/><rect x="132" y="27" width="56" height="7" fill="none" stroke="#679d83"/><text x="160" y="18" textAnchor="middle" fontSize="12" fill="#315c49">攻撃方向 ↑</text>
  {pattern.moves.map(([fx,fy,tx,ty], moveIndex)=><path key={moveIndex} d={`M ${fx} ${fy} L ${tx} ${ty}`} fill="none" stroke="#006b48" strokeWidth="3" markerEnd={`url(#arrow-move-${index})`} />)}
  {pattern.passes.map(([px,py,qx,qy], passIndex)=><g key={passIndex}><path d={`M ${px} ${py} L ${qx} ${qy}`} fill="none" stroke="#9a5b00" strokeWidth="3" strokeDasharray="6 4" markerEnd={`url(#arrow-pass-${index})`} />{pattern.passes.length > 1 && <text x={(px+qx)/2+10} y={(py+qy)/2} fontSize="13" fontWeight="bold" fill="#704200" stroke="#f3f8f5" strokeWidth="3" paintOrder="stroke">{passIndex+1}</text>}</g>)}
  {pattern.players.map(player=><g key={player.name}><circle cx={player.x} cy={player.y} r="8" fill={"opponent" in player && player.opponent ? "#6c3c82" : "#006b48"}/><text x={player.x} y={player.y+20} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#173b2a" stroke="#f3f8f5" strokeWidth="3" paintOrder="stroke">{player.name}</text></g>)}
 </svg><figcaption className="text-xs text-text-secondary">緑の丸：東京V、紫の丸：京都／緑の実線：選手の移動／茶色の破線：パス（数字は順序）。位置と動きは戦術提案の模式図です。</figcaption></figure>;
}
export function KyotoKeysToVictory() {
 return <section aria-label="ヴェルディが勝つために" className="space-y-5">
  <SectionHeader title="ヴェルディが勝つために" eyebrow="KEYS TO VICTORY" />
  <p>京都は順位・直近成績で東京Vを上回る。記録を踏まえ、勝利に近づくための選択肢を考える。以下は当サイトの戦術提案であり、試合の結果を示すものではない。</p>
  <h3 className="font-bold text-deep-green">勝利に向けた４つの条件</h3><p className="text-sm text-text-secondary">先制と失点数は今季の３勝に共通する記録。決定機と終盤守備は今節への目標であり、いずれも勝利の絶対条件ではない。</p>
  <ol className="space-y-3">{victoryConditions.map(([title,body])=><li key={title}><strong>{title}：</strong>{body}</li>)}</ol>
  <p>新井晴樹と佐藤響が京都の右に並ぶ場合は福田・溝口・平川、反対側なら松橋・内田・森田で供給を制限する。実際の左右は未確定。京都のスプリントは攻撃時・守備時の内訳が未取得で、場面別の解釈は仮説にとどまる。</p>
  <h3 className="font-bold text-deep-green">具体的な攻撃パターン</h3><p className="text-sm text-text-secondary">各図は実際の配置や観測結果ではなく、攻撃方向を上にした戦術提案です。</p>
  <div className="grid gap-5 lg:grid-cols-3">{attackPatterns.map((pattern,index)=><article key={pattern.title} className="min-w-0 space-y-2"><h4 className="font-bold">{index+1}. {pattern.title}</h4><TacticalDiagram pattern={pattern} index={index}/><p className="text-sm leading-relaxed">{pattern.body}</p></article>)}</div>
  <p className="text-sm">奪取後の最初のパスを素早く前へつけることも選択肢。「奪って３秒」は戦術上の提案で、検証済みの数値基準ではない。</p>
  <h3 className="font-bold text-deep-green">試合展開別ゲームプラン</h3><dl className="grid gap-3 sm:grid-cols-2">{gamePlans.map(([title,body])=><div key={title} className="border border-border p-3"><dt className="font-bold">{title}</dt><dd className="text-sm">{body}</dd></div>)}</dl>
  <p className="text-sm text-text-secondary">交代は当日のベンチ入り・選手の状態・試合展開を前提に、通常の人数・機会の規定に従う。</p>
  <h3 className="font-bold text-deep-green">観戦ポイント</h3><ol className="list-decimal space-y-1 pl-5 text-sm">{viewingPoints.map(point=><li key={point}>{point}</li>)}</ol>
 </section>;
}
