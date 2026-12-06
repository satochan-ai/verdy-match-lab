import { SectionHeader } from "@/components/ui/SectionHeader";

const distance = [
  ["福田 湧矢", "12.2"], ["熊取谷 一星", "11.7"], ["森田 晃樹", "11.2"], ["新井 晴樹", "11.2"],
  ["ジョアン ペドロ", "11.0"], ["溝口 修平", "10.6"], ["鈴木 義宜", "10.6"], ["佐古 真礼", "10.4"],
  ["志知 孝明", "10.3"], ["林 尚輝", "10.1"],
];
const sprints = [
  ["福田 湧矢", "18"], ["内田 陽介", "16"], ["新井 晴樹", "16"], ["中野 瑠馬", "16"],
  ["加藤 拓己", "16"], ["佐藤 響", "15"], ["熊取谷 一星", "14"], ["ラファエル エリアス", "14"],
  ["佐古 真礼", "12"], ["鈴木 義宜", "11"],
];

function Ranking({ title, unit, entries }: { title: string; unit: string; entries: string[][] }) {
  return <div className="min-w-0"><h4 className="font-bold">{title}</h4>
    <table className="mt-2 w-full text-left text-xs"><thead><tr className="border-b border-border"><th className="py-1">選手</th><th className="py-1 text-right">{unit}</th></tr></thead>
      <tbody>{entries.map(([name, value]) => <tr className="border-b border-border" key={name}><th scope="row" className="py-1 font-normal">{name}</th><td className="py-1 text-right tabular-nums">{value}</td></tr>)}</tbody>
    </table></div>;
}

export function KyotoBroadcastData() {
  return <section aria-label="DAZN放送データ" className="space-y-4 text-sm leading-relaxed">
    <SectionHeader title="DAZN放送データ（参考）" eyebrow="BROADCAST DATA" />
    <p>出典：本人提供のDAZN放送グラフィック／Jリーグ公式トラッキング。Football LABのxG・走行データの時系列や平均とは別に掲載します。</p>
    <h3 className="font-bold">ボール奪取位置</h3>
    <div className="overflow-x-auto"><table className="w-full min-w-[340px] text-center text-xs tabular-nums"><thead><tr className="border-b border-border"><th className="py-1 text-left">チーム</th><th>回数</th><th>平均位置</th><th>攻撃側</th><th>中盤</th><th>守備側</th></tr></thead>
      <tbody><tr className="border-b border-border"><th className="py-1 text-left">東京V</th><td>66回</td><td>35.9m</td><td>9%</td><td>33%</td><td>58%</td></tr>
      <tr className="border-b border-border"><th className="py-1 text-left">京都</th><td>64回</td><td>33.3m</td><td>3%</td><td>39%</td><td>58%</td></tr></tbody></table></div>
    <p className="text-xs text-text-secondary">攻撃側・中盤・守備側はそれぞれアタッキングサード・ミドルサード・ディフェンシブサード。過去の自前集計と同じ基準かは未確認。</p>
    <div className="grid gap-6 sm:grid-cols-2"><Ranking title="選手別走行距離・両チーム上位" unit="km" entries={distance} /><Ranking title="選手別スプリント・両チーム上位" unit="回" entries={sprints} /></div>
    <h3 className="font-bold">一美とラファエル エリアス</h3>
    <div className="overflow-x-auto"><table className="w-full min-w-[340px] text-center text-xs tabular-nums"><thead><tr className="border-b border-border"><th className="py-1 text-left">項目</th><th>一美 和成</th><th>ラファエル エリアス</th></tr></thead>
      <tbody>{[["出場時間", "66分", "—"], ["得点", "1", "0"], ["シュート", "1", "4"], ["チャンスクリエイト", "1", "0"], ["走行距離", "7.8km", "10.0km"], ["スプリント", "6回", "14回"]].map(([label, home, away]) => <tr className="border-b border-border" key={label}><th scope="row" className="py-1 text-left font-normal">{label}</th><td>{home}</td><td>{away}</td></tr>)}</tbody></table></div>
    <p className="text-xs text-text-secondary">放送グラフィックと公式アプリの枠内シュート数は一致しないため、試合スタッツには公式アプリの1–0を採用しています。</p>
  </section>;
}
