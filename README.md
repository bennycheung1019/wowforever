# WoW Forever 德魯伊裝備手冊

繁體中文、無後端的個人裝備追蹤網站，供台服 60 級貓德 DPS／恢復德在打副本時同屏查看。

## 使用方式

直接開啟 `index.html`，或以任何靜態伺服器提供本目錄。GitHub Pages 工作流程在推送至 `main` 時嘗試部署根目錄。

網站提供副本、專精與優先度篩選、搜尋、裝備收集與真幣兌換進度、JSON 備份及匯入。進度以 `localStorage` 存在目前瀏覽器，不會跨裝置同步；換瀏覽器前請先下載備份。

## 資料判讀

資料於 2026-12-01 依 [Wowhead Forever 貓德攻略](https://www.wowhead.com/forever/guide/classes/druid/feral/bis-gear-dps)及 [恢復德攻略](https://www.wowhead.com/forever/guide/classes/druid/restoration/bis-gear)核對。「Forever 攻略」表示來源見於 Forever 專用攻略，不代表台服角色實測。英文物品名稱刻意保留，以免誤用未核實的正式譯名。版本更新、掉落表及兌換價請在遊戲內再次確認。

先前討論中的「虔誠長裙＝通靈學院」、「Bleak Howler Armguards＝哈雷肯」與 Forever 攻略不一致，本站按攻略改成斯坦索姆瑞文戴爾男爵、黑石塔下層基茲魯爾。

## 本機檢查

```sh
node --check app.js
node --check data.js
node test.mjs
```
