"use strict";

// 研究アプリの一覧。アプリを追加するときは、ここに1件足します。
const APPS = [
  {
    id: "irrigation-design",
    name: "灌水設計シミュレーター",
    description: "圃場条件や配管条件から灌水設計を検討する。"
  },
  {
    id: "irrigation-diagnosis",
    name: "灌水トラブル診断",
    description: "灌水設備の不具合について原因と確認方法を整理する。"
  },
  {
    id: "farm-management",
    name: "農業経営シミュレーター",
    description: "収量、販売価格、経費などから農業経営を分析する。"
  },
  {
    id: "economic-structure",
    name: "経済構造分析",
    description: "生産者、卸売業者、小売業者、消費者などのお金の流れを分析する。"
  },
  {
    id: "world-simulator",
    name: "世界シミュレーター",
    description: "人口、AI、自動化、資源などの条件を変えて未来を考察する。"
  },
  {
    id: "virtual-ecosystem",
    name: "仮想生態系",
    description: "生物、環境、栄養、捕食などの関係をシミュレーションする。"
  }
];

const TOAST_DURATION_MS = 2500;
let toastTimer = null;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createCard(app) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "app-card";
  button.dataset.appId = app.id;
  button.append(
    createElement("span", "app-name", app.name),
    createElement("span", "app-description", app.description),
    createElement("span", "app-status", "準備中")
  );
  button.addEventListener("click", () => {
    showToast(`「${app.name}」は準備中です。`);
  });
  item.appendChild(button);
  return item;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");

  // 続けて押した場合は、表示時間を数え直します。
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.textContent = "";
  }, TOAST_DURATION_MS);
}

function renderApps() {
  const list = document.getElementById("app-list");
  APPS.forEach((app) => list.appendChild(createCard(app)));
}

renderApps();