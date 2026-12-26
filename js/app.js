<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f4f5f4">
  <title>Personal Research Lab</title>
  <link rel="stylesheet" href="css/common.css">
  <link rel="stylesheet" href="css/lab.css">
</head>
<body>
  <header class="site-header">
    <h1 id="app-name" class="site-title">研究アプリ</h1>
    <p id="app-purpose" class="site-subtitle"></p>
  </header>

  <main class="container">
    <a class="btn" href="index.html">← トップページに戻る</a>

    <form id="lab-form" class="panel" autocomplete="off">
      <h2 class="section-title">条件入力</h2>
      <div id="fields" class="fields"></div>
      <div class="actions">
        <button id="run" type="submit" class="btn btn-primary">分析を実行</button>
        <button type="reset" class="btn">入力をリセット</button>
      </div>
    </form>

    <section class="panel">
      <h2 class="section-title">結果</h2>
      <div id="result" aria-live="polite"></div>
    </section>

    <!-- アプリ固有の追加欄 -->
    <div id="extra"></div>
  </main>

  <script src="js/apps.js"></script>
  <script src="js/minerals.js"></script>
  <script src="js/lab.js"></script>
</body>
</html>