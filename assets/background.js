(async function () {

  const scriptURL = new URL(".", document.currentScript.src);
  const folderURL = new URL("backgrounds/", scriptURL);

  // 1.png〜100.pngを検索
  const candidates = Array.from(
    { length: 100 },
    (_, i) => new URL(`${i + 1}.png`, folderURL).href
  );

  // 存在する画像だけを取得
  const checked = await Promise.all(
    candidates.map(src => new Promise(resolve => {
      const img = new Image();

      img.onload = () => resolve(src);
      img.onerror = () => resolve(null);

      img.src = src;
    }))
  );

  const available = checked.filter(Boolean);

  if (available.length === 0) {
    console.error("背景画像が見つかりません");
    return;
  }

  // 直前の背景画像を取得
  const previous = sessionStorage.getItem("currentBackground");

  // 直前と同じ画像を除外
  const choices = available.filter(src => src !== previous);
  const pool = choices.length ? choices : available;

  // ページを開くたびにランダムで選択
  const selected = pool[Math.floor(Math.random() * pool.length)];

  sessionStorage.setItem("currentBackground", selected);

  // 背景画像を適用
  document.body.style.backgroundImage = `url("${selected}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundAttachment = "fixed";
  document.body.style.backgroundColor = "black";

  console.log("背景読み込み成功:", selected);

})();