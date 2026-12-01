// 記録の達人（自社版）の設定。秘密の値は置かない。
// googleClientId＝記録の達人と同じ OAuth クライアントID（Google Cloud プロジェクト gijiroku-app・kamozaki0413@kamobase.com）。
// 同じ https://hisao-k.github.io で動くので使える。公開されても問題ない値。接続先の取り違えは auth.gs の nonce の確認で防ぐ。
//   承認済みの JavaScript 生成元は https://hisao-k.github.io。公開先を変えたらここも変える。
// 各社のGAS（データの出し入れ）のURLは、導入時に渡す設定用リンク（?api=...）で端末に覚えさせる（名刺管理君と同じ）。
window.GIJIROKU_CONFIG = {
  googleClientId: '233985464963-8bgd10brj0eu62lv3k370mq2qko267mh.apps.googleusercontent.com',
};
