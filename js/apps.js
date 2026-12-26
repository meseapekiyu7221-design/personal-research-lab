"use strict";

// 研究アプリの一覧。fields は条件入力欄（[id, ラベル, 種類]）です。
const APPS = [
  {
    id: "irrigation-design",
    name: "灌水設計シミュレーター",
    description: "圃場条件や配管条件から灌水設計を検討する。",
    fields: [["area", "圃場面積（㎡）", "number"], ["flow", "水源の流量（L/分）", "number"],
             ["pipe", "配管の内径（mm）", "number"], ["length", "配管の長さ（m）", "number"]]
  },
  {
    id: "irrigation-diagnosis",
    name: "灌水トラブル診断",
    description: "灌水設備の不具合について原因と確認方法を整理する。",
    fields: [["symptom", "症状", "text"], ["place", "発生場所", "text"],
             ["since", "いつから", "text"], ["memo", "確認したこと", "textarea"]]
  },
  {
    id: "farm-management",
    name: "農業経営シミュレーター",
    description: "収量、販売価格、経費などから農業経営を分析する。",
    fields: [["yield", "収量（kg）", "number"], ["price", "販売単価（円/kg）", "number"],
             ["cost", "経費（円）", "number"]]
  },
  {
    id: "economic-structure",
    name: "経済構造分析",
    description: "生産者、卸売業者、小売業者、消費者などのお金の流れを分析する。",
    fields: [["producer", "生産者の販売価格（円）", "number"],
             ["wholesale", "卸売価格（円）", "number"], ["retail", "小売価格（円）", "number"]]
  },
  {
    id: "world-simulator",
    name: "世界シミュレーター",
    description: "人口、AI、自動化、資源などの条件を変えて未来を考察する。",
    fields: [["population", "人口（億人）", "number"], ["automation", "自動化率（%）", "number"],
             ["resource", "資源量の想定", "text"], ["hypothesis", "仮説", "textarea"]]
  },
  {
    id: "virtual-ecosystem",
    name: "仮想生態系",
    description: "生物、環境、栄養、捕食などの関係をシミュレーションする。",
    fields: [["plants", "植物の数", "number"], ["herbivores", "草食動物の数", "number"],
             ["predators", "捕食者の数", "number"]]
  },
  {
    id: "mineral-lab",
    name: "鉱物・宝石分析ラボ",
    description: "鉱物の特徴、産地、性質、品質、価値などを観察・分析する。",
    ready: true,
    fields: [] // 入力欄は minerals.js で定義
  }
];