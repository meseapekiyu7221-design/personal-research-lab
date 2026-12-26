"use strict";

// トップページ：APPS からカード（リンク）を作ります。
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

const list = document.getElementById("app-list");

APPS.forEach((app) => {
  const item = document.createElement("li");
  const link = createElement("a", "app-card", "");
  link.href = `app.html?id=${encodeURIComponent(app.id)}`;
  link.append(
    createElement("span", "app-name", app.name),
    createElement("span", "app-description", app.description),
    createElement("span", "app-status", app.ready ? "一部利用可" : "準備中")
  );
  item.appendChild(link);
  list.appendChild(item);
});