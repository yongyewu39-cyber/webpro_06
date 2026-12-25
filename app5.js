"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id: 1, code: "JE01", name: "東京駅" },
  { id: 2, code: "JE07", name: "舞浜駅" },
  { id: 3, code: "JE12", name: "新習志野駅" },
  { id: 4, code: "JE13", name: "幕張豊砂駅" },
  { id: 5, code: "JE14", name: "海浜幕張駅" },
  { id: 6, code: "JE05", name: "新浦安駅" }
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo", (req, res) => {
  res.render("db2", { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
   res.redirect('/public/keiyo_add.html');

});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

//新習志野時刻表システム

// トップページ
app.get("/", (req, res) => {

    res.redirect("/public/top.html");

});

const timetable = [
 {id: 1, time: "04:57", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 2, time: "05:07", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 3, time: "05:11", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 4, time: "05:25", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 5, time: "05:27", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 6, time: "05:36", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 7, time: "05:41", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 8, time: "05:44", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 9, time: "05:49", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 10, time: "05:56", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 11, time: "05:58", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 12, time: "06:07", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 13, time: "06:13", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 14, time: "06:21", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 15, time: "06:25", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 16, time: "06:28", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 17, time: "06:32", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 18, time: "06:39", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 19, time: "06:41", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 20, time: "06:47", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 21, time: "06:49", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 22, time: "06:53", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 23, time: "06:55", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 24, time: "07:04", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 25, time: "07:12", destination: "大宮", type: "各駅停車(しもうさ号)", direction: "up", day: "weekday"},
  {id: 26, time: "07:14", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 27, time: "07:19", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 28, time: "07:22", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 29, time: "07:31", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 30, time: "07:33", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 31, time: "07:36", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 32, time: "07:43", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 33, time: "07:46", destination: "東所沢", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 34, time: "07:49", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 35, time: "07:58", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 36, time: "08:01", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 37, time: "08:04", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 38, time: "08:07", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 39, time: "08:14", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 40, time: "08:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 41, time: "08:20", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 42, time: "08:27", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 43, time: "08:33", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 44, time: "08:35", destination: "東所沢", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 45, time: "08:43", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 46, time: "08:46", destination: "東所沢", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 47, time: "08:50", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 48, time: "09:00", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 49, time: "09:03", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 50, time: "09:06", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 51, time: "09:08", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 52, time: "09:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 53, time: "09:22", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 54, time: "09:26", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 55, time: "09:30", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 56, time: "09:33", destination: "東所沢", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 57, time: "09:41", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 58, time: "09:55", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 59, time: "09:58", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 60, time: "10:09", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 61, time: "10:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 62, time: "10:41", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 63, time: "10:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 64, time: "11:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 65, time: "11:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 66, time: "11:43", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 67, time: "11:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 68, time: "12:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 69, time: "12:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 70, time: "12:41", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 71, time: "12:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 72, time: "13:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 73, time: "13:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 74, time: "13:43", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 75, time: "13:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 76, time: "14:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 77, time: "14:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 78, time: "14:43", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 79, time: "14:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 80, time: "15:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 81, time: "15:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 82, time: "15:37", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 83, time: "15:45", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 84, time: "15:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 85, time: "15:54", destination: "大宮", type: "各駅停車(しもうさ号)", direction: "up", day: "weekday"},

  {id: 86, time: "16:10", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 87, time: "16:14", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 88, time: "16:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 89, time: "16:23", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 90, time: "16:30", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 91, time: "16:36", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 92, time: "16:41", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 93, time: "16:50", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 94, time: "16:53", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 95, time: "16:57", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 96, time: "17:00", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 97, time: "17:04", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 98, time: "17:08", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 99, time: "17:14", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 100, time: "17:18", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 101, time: "17:22", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 102, time: "17:26", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 103, time: "17:33", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 104, time: "17:35", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 105, time: "17:38", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 106, time: "17:42", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 107, time: "17:45", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 108, time: "17:55", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 109, time: "17:58", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 110, time: "18:02", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 111, time: "18:06", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 112, time: "18:13", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 113, time: "18:19", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 114, time: "18:24", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 115, time: "18:29", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 116, time: "18:35", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 117, time: "18:37", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 118, time: "18:40", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 119, time: "18:50", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 120, time: "18:58", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 121, time: "19:02", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 122, time: "19:08", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 123, time: "19:12", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 124, time: "19:22", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 125, time: "19:30", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 126, time: "19:33", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 127, time: "19:42", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 128, time: "19:51", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 129, time: "19:55", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 130, time: "20:02", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 131, time: "20:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 132, time: "20:21", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 133, time: "20:26", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 134, time: "20:30", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 135, time: "20:33", destination: "東所沢", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 136, time: "20:38", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 137, time: "20:47", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 138, time: "20:49", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 139, time: "20:54", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"}, // ◆ 運転日注意
  {id: 140, time: "20:57", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 141, time: "21:06", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 142, time: "21:11", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 143, time: "21:14", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 144, time: "21:21", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 145, time: "21:25", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 146, time: "21:34", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 147, time: "21:38", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 148, time: "21:42", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 149, time: "21:56", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 150, time: "22:03", destination: "府中本町", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 151, time: "22:06", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 152, time: "22:13", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 153, time: "22:25", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 154, time: "22:36", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 155, time: "22:52", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 156, time: "23:00", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 157, time: "23:08", destination: "西船橋", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 158, time: "23:16", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 159, time: "23:26", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},
  {id: 160, time: "23:45", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  {id: 161, time: "00:06", destination: "東京", type: "各駅停車", direction: "up", day: "weekday"},

  // 平日・下り（146件）
  {id: 162, time: "05:05", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 163, time: "05:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 164, time: "05:28", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 165, time: "05:34", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 166, time: "05:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 167, time: "05:55", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 168, time: "06:05", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 169, time: "06:09", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 170, time: "06:23", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 171, time: "06:34", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 172, time: "06:37", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 173, time: "06:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 174, time: "06:55", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 175, time: "06:59", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 176, time: "07:07", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 177, time: "07:15", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 178, time: "07:22", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 179, time: "07:28", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 180, time: "07:31", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 181, time: "07:42", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 182, time: "07:46", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 183, time: "07:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 184, time: "07:57", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 185, time: "08:02", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 186, time: "08:09", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 187, time: "08:11", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 188, time: "08:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 189, time: "08:19", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 190, time: "08:24", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 191, time: "08:27", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 192, time: "08:30", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 193, time: "08:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 194, time: "08:41", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 195, time: "08:45", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 196, time: "08:47", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 197, time: "08:50", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 198, time: "08:58", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 199, time: "09:01", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 200, time: "09:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 201, time: "09:08", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 202, time: "09:14", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 203, time: "09:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 204, time: "09:26", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 205, time: "09:34", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 206, time: "09:37", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 207, time: "09:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 208, time: "09:53", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 209, time: "10:02", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 210, time: "10:11", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 211, time: "10:27", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 212, time: "10:40", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 213, time: "10:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 214, time: "10:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 215, time: "11:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 216, time: "11:27", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 217, time: "11:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 218, time: "11:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 219, time: "12:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 220, time: "12:25", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 221, time: "12:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 222, time: "12:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 223, time: "13:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 224, time: "13:25", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 225, time: "13:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 226, time: "13:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 227, time: "14:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 228, time: "14:26", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 229, time: "14:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 230, time: "14:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 231, time: "15:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 232, time: "15:26", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 233, time: "15:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 234, time: "15:53", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 235, time: "15:56", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 236, time: "16:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 237, time: "16:18", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 238, time: "16:25", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 239, time: "16:42", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 240, time: "16:47", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 241, time: "16:53", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 242, time: "17:02", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 243, time: "17:07", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 244, time: "17:14", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 245, time: "17:17", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 246, time: "17:30", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 247, time: "17:32", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 248, time: "17:35", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 249, time: "17:41", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 250, time: "17:46", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 251, time: "17:53", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 252, time: "17:56", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 253, time: "18:00", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 254, time: "18:08", destination: "誉田", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 255, time: "18:13", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 256, time: "18:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 257, time: "18:25", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 258, time: "18:27", destination: "君津", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 259, time: "18:32", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 260, time: "18:36", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 261, time: "18:46", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 262, time: "18:48", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 263, time: "18:51", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 264, time: "18:59", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 265, time: "19:05", destination: "上総一ノ宮・成東", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 266, time: "19:10", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 267, time: "19:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 268, time: "19:19", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 269, time: "19:31", destination: "君津", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 270, time: "19:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 271, time: "19:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 272, time: "19:44", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 273, time: "19:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 274, time: "19:55", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 275, time: "19:58", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 276, time: "20:02", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 277, time: "20:07", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 278, time: "20:12", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 279, time: "20:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 280, time: "20:27", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 281, time: "20:30", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 282, time: "20:38", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 283, time: "20:46", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 284, time: "20:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 285, time: "20:58", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 286, time: "21:01", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 287, time: "21:15", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 288, time: "21:17", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 289, time: "21:29", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 290, time: "21:33", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 291, time: "21:37", destination: "君津", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 292, time: "21:54", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 293, time: "22:00", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 294, time: "22:11", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 295, time: "22:17", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 296, time: "22:28", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 297, time: "22:35", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 298, time: "22:45", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 299, time: "22:52", destination: "君津", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 300, time: "23:04", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 301, time: "23:14", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 302, time: "23:27", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 303, time: "23:36", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 304, time: "23:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  {id: 305, time: "00:03", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 306, time: "00:21", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},
  {id: 307, time: "00:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "weekday"},

  // 土曜休日・上り（140件）
  {id: 308, time: "04:50", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 309, time: "04:57", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意

  {id: 310, time: "05:07", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 311, time: "05:11", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 312, time: "05:24", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 313, time: "05:26", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 314, time: "05:36", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 315, time: "05:37", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 316, time: "05:43", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 317, time: "05:46", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 318, time: "05:54", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 319, time: "05:58", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 320, time: "06:06", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 321, time: "06:11", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 322, time: "06:14", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 323, time: "06:19", destination: "大宮", type: "各駅停車(しもうさ号)", direction: "up", day: "holiday"},
  {id: 324, time: "06:24", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 325, time: "06:35", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 326, time: "06:44", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 327, time: "06:51", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 328, time: "07:00", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 329, time: "07:03", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 330, time: "07:08", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 331, time: "07:13", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 332, time: "07:29", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 333, time: "07:34", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 334, time: "07:36", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 335, time: "07:42", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 336, time: "07:45", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 337, time: "07:51", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 338, time: "07:55", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 339, time: "08:01", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 340, time: "08:05", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 341, time: "08:13", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 342, time: "08:22", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 343, time: "08:27", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 344, time: "08:30", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 345, time: "08:37", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 346, time: "08:44", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 347, time: "08:51", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 348, time: "08:57", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 349, time: "09:00", destination: "東所沢", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 350, time: "09:06", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 351, time: "09:14", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 352, time: "09:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 353, time: "09:31", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 354, time: "09:34", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 355, time: "09:43", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 356, time: "09:46", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 357, time: "09:50", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 358, time: "09:57", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 359, time: "10:05", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 360, time: "10:08", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 361, time: "10:24", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 362, time: "10:40", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 363, time: "10:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 364, time: "11:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 365, time: "11:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 366, time: "11:39", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 367, time: "11:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 368, time: "12:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 369, time: "12:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 370, time: "12:39", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 371, time: "12:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 372, time: "13:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 373, time: "13:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 374, time: "13:40", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 375, time: "13:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 376, time: "14:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 377, time: "14:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 378, time: "14:39", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 379, time: "14:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 380, time: "15:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 381, time: "15:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 382, time: "15:40", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 383, time: "15:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 384, time: "16:01", destination: "大宮", type: "各駅停車(しもうさ号)", direction: "up", day: "holiday"},
  {id: 385, time: "16:11", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 386, time: "16:20", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 387, time: "16:23", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 388, time: "16:36", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 389, time: "16:53", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 390, time: "16:57", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 391, time: "17:07", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 392, time: "17:09", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 393, time: "17:19", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 394, time: "17:24", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 395, time: "17:27", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 396, time: "17:32", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 397, time: "17:37", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 398, time: "17:44", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 399, time: "17:47", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 400, time: "17:51", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 401, time: "17:56", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 402, time: "18:05", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 403, time: "18:10", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 404, time: "18:14", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 405, time: "18:22", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 406, time: "18:29", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 407, time: "18:34", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 408, time: "18:41", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 409, time: "18:44", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 410, time: "18:50", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 411, time: "18:56", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 412, time: "19:03", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 413, time: "19:12", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 414, time: "19:17", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 415, time: "19:23", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 416, time: "19:28", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 417, time: "19:30", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 418, time: "19:41", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 419, time: "19:46", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 420, time: "19:50", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 421, time: "19:55", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 422, time: "20:04", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 423, time: "20:16", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 424, time: "20:25", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 425, time: "20:28", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 426, time: "20:33", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 427, time: "20:37", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 428, time: "20:40", destination: "府中本町", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 429, time: "20:49", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 430, time: "20:54", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 431, time: "21:03", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 432, time: "21:12", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 433, time: "21:22", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 434, time: "21:25", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 435, time: "21:37", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 436, time: "21:43", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 437, time: "21:50", destination: "西船橋", type: "各駅停車", direction: "up", day: "holiday"}, // ◆ 運転日注意
  {id: 438, time: "21:55", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 439, time: "22:02", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 440, time: "22:14", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 441, time: "22:26", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 442, time: "22:41", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 443, time: "22:52", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 444, time: "23:09", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 445, time: "23:26", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},
  {id: 446, time: "23:45", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  {id: 447, time: "00:06", destination: "東京", type: "各駅停車", direction: "up", day: "holiday"},

  // 土曜休日・下り（127件）
  {id: 448, time: "05:03", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 449, time: "05:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 450, time: "05:28", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 451, time: "05:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 452, time: "05:52", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 453, time: "06:03", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"}, // ◆ 運転日注意
  {id: 454, time: "06:08", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 455, time: "06:22", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 456, time: "06:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 457, time: "06:46", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 458, time: "06:58", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 459, time: "07:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 460, time: "07:18", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 461, time: "07:22", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 462, time: "07:29", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 463, time: "07:41", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 464, time: "07:45", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 465, time: "07:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 466, time: "07:58", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 467, time: "08:01", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 468, time: "08:08", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 469, time: "08:11", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 470, time: "08:18", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 471, time: "08:25", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 472, time: "08:32", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 473, time: "08:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 474, time: "08:43", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 475, time: "08:46", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 476, time: "08:53", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 477, time: "08:58", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 478, time: "09:02", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 479, time: "09:06", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 480, time: "09:10", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 481, time: "09:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 482, time: "09:22", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 483, time: "09:25", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 484, time: "09:36", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 485, time: "09:44", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 486, time: "09:51", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 487, time: "10:02", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 488, time: "10:05", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 489, time: "10:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 490, time: "10:18", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 491, time: "10:24", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 492, time: "10:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 493, time: "10:49", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 494, time: "11:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 495, time: "11:22", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 496, time: "11:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 497, time: "11:50", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 498, time: "12:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 499, time: "12:21", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 500, time: "12:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 501, time: "12:50", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 502, time: "13:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 503, time: "13:19", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 504, time: "13:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 505, time: "13:50", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 506, time: "14:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 507, time: "14:22", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 508, time: "14:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 509, time: "14:50", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 510, time: "15:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 511, time: "15:20", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 512, time: "15:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 513, time: "15:51", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 514, time: "16:04", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 515, time: "16:18", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 516, time: "16:31", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 517, time: "16:35", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 518, time: "16:42", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 519, time: "16:50", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 520, time: "16:54", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 521, time: "17:02", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 522, time: "17:07", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 523, time: "17:09", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 524, time: "17:23", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 525, time: "17:27", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 526, time: "17:31", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 527, time: "17:37", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 528, time: "17:44", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 529, time: "17:47", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 530, time: "17:52", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 531, time: "18:05", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 532, time: "18:13", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 533, time: "18:23", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 534, time: "18:27", destination: "君津", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 535, time: "18:30", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 536, time: "18:34", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 537, time: "18:40", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 538, time: "18:43", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 539, time: "18:52", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 540, time: "18:56", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 541, time: "19:01", destination: "上総一ノ宮・成東", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 542, time: "19:10", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 543, time: "19:15", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 544, time: "19:25", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 545, time: "19:31", destination: "君津", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 546, time: "19:40", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 547, time: "19:46", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 548, time: "19:56", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 549, time: "20:00", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 550, time: "20:04", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 551, time: "20:10", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 552, time: "20:18", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 553, time: "20:23", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 554, time: "20:28", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 555, time: "20:40", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 556, time: "20:49", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 557, time: "20:54", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 558, time: "21:14", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 559, time: "21:24", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 560, time: "21:31", destination: "海浜幕張", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 561, time: "21:39", destination: "君津", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 562, time: "21:58", destination: "上総一ノ宮", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 563, time: "22:04", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 564, time: "22:16", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 565, time: "22:35", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 566, time: "22:51", destination: "君津", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 567, time: "23:00", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 568, time: "23:14", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 569, time: "23:27", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 570, time: "23:37", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 571, time: "23:49", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

  {id: 572, time: "00:03", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 573, time: "00:20", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},
  {id: 574, time: "00:39", destination: "蘇我", type: "各駅停車", direction: "down", day: "holiday"},

]

let nextTimetableId = 1;

for (let train of timetable) {
  if (train.id >= nextTimetableId) {
    nextTimetableId = train.id + 1;
  }
}

const routes = [
  {
    destination: "東京",
    type: "各駅停車",
    direction: "up",
    stops: [
      "南船橋",
      "二俣新町",
      "市川塩浜",
      "新浦安",
      "舞浜",
      "葛西臨海公園",
      "新木場",
      "潮見",
      "越中島",
      "八丁堀",
      "東京"
    ]
  },

  {
    destination: "蘇我",
    type: "各駅停車",
    direction: "down",
    stops: [
    "幕張豊砂",
    "海浜幕張",
    "検見川浜",
    "稲毛海岸",
    "千葉みなと",
    "蘇我"
    ]
  },
  
  {
    destination:"海浜幕張",
    type:"各駅停車",
    direction:"down",
    stops:[
    "幕張豊砂",
    "海浜幕張"
    ]
  },

  {
    destination:"府中本町",
    type:"各駅停車",
    direction:"up",
    stops: [
    "南船橋",
    "西船橋",
    "船橋法典",
    "市川大野",
    "東松戸",
    "新八柱",
    "新松戸",
    "南流山",
    "三郷",
    "新三郷",
    "吉川美南",
    "吉川",
    "越谷レイクタウン",
    "南越谷",
    "東川口",
    "東浦和",
    "南浦和",
    "武蔵浦和",
    "西浦和",
    "北朝霞",
    "新座",
    "東所沢",
    "新秋津",
    "新小平",
    "西国分寺",
    "北府中",
    "府中本町"
    ]
  },

   {
    destination:"西船橋",
    type:"各駅停車",
    direction:"up",
    stops: [
    "南船橋",
    "西船橋",
    
    ]
  },

   {
    destination:"東所沢",
    type:"各駅停車",
    direction:"up",
    stops: [
    "南船橋",
    "西船橋",
    "船橋法典",
    "市川大野",
    "東松戸",
    "新八柱",
    "新松戸",
    "南流山",
    "三郷",
    "新三郷",
    "吉川美南",
    "吉川",
    "越谷レイクタウン",
    "南越谷",
    "東川口",
    "東浦和",
    "南浦和",
    "武蔵浦和",
    "西浦和",
    "北朝霞",
    "新座",
    "東所沢",
    ]
  },

   {
    destination:"大宮",
    type:"各駅停車(しもうさ号)",
    direction:"up",
    stops: [
        "南船橋",
    "西船橋",
    "船橋法典",
    "市川大野",
    "東松戸",
    "新八柱",
    "新松戸",
    "南流山",
    "三郷",
    "新三郷",
    "吉川美南",
    "吉川",
    "越谷レイクタウン",
    "南越谷",
    "東川口",
    "東浦和",
    "南浦和",
    "武蔵浦和",
    "大宮",
    ]
  },

  {
  destination: "君津",
  type: "各駅停車",
  direction: "down",
  stops: [
    "幕張豊砂",
    "海浜幕張",
    "検見川浜",
    "稲毛海岸",
    "千葉みなと",
    "蘇我",
    "浜野",
    "八幡宿",
    "五井",
    "姉ケ崎",
    "長浦",
    "袖ケ浦",
    "巌根",
    "木更津",
    "君津"
  ]
},

{
  destination: "上総一ノ宮",
  type: "各駅停車",
  direction: "down",
  stops: [
    "幕張豊砂",
    "海浜幕張",
    "検見川浜",
    "稲毛海岸",
    "千葉みなと",
    "蘇我",
    "鎌取",
    "誉田",
    "土気",
    "大網",
    "永田",
    "本納",
    "新茂原",
    "茂原",
    "八積",
    "上総一ノ宮"
  ]
},

{
  destination: "誉田",
  type: "各駅停車",
  direction: "down",
  stops: [
    "幕張豊砂",
    "海浜幕張",
    "検見川浜",
    "稲毛海岸",
    "千葉みなと",
    "蘇我",
    "鎌取",
    "誉田"
  ]
},

{
  destination: "上総一ノ宮・成東",
  type: "各駅停車",
  direction: "down",
  stops: [
    "幕張豊砂",
    "海浜幕張",
    "検見川浜",
    "稲毛海岸",
    "千葉みなと",
    "蘇我",
    "鎌取",
    "誉田（列車分割）",
    "土気",
    "大網",
    "上総一ノ宮方面：永田 → 本納 → 新茂原 → 茂原 → 八積 → 上総一ノ宮",
    "成東方面：福俵 → 東金 → 求名 → 成東"
  ]
}
];

function timetableTime(time) {

  const hour = Number(time.split(":")[0]);
  const minute = Number(time.split(":")[1]);

  let total = hour * 60 + minute;

  if (hour < 4) {
    total = total + 1440;
  }

  return total;
}

function timetableRows() {
  return timetable.map((train, number) => {
    return {train: train, number: number};
  }).sort((a, b) => {
    return timetableTime(a.train.time) -
           timetableTime(b.train.time);
  });
}

function findTimetableRoute(train) {

  for (let route of routes) {

    if (route.destination === train.destination &&
        route.type === train.type &&
        route.direction === train.direction) {

      return route;

    }
  }

  return null;
}


app.get("/timetable", (req, res) => {

  const direction = req.query.direction || "";
  const hour = req.query.hour || "";
  const day = req.query.day || "weekday";

  let data = timetableRows();

  data = data.filter(row =>
    row.train.day === day
  );

  if (direction !== "") {
    data = data.filter(row =>
      row.train.direction === direction
    );
  }

  if (hour !== "") {
    data = data.filter(row =>
      Number(row.train.time.split(":")[0]) === Number(hour)
    );
  }

  res.render("timetable", {
    data: data,
    direction: direction,
    hour: hour,
    day: day,
    time: "",
    searched: false
  });

});

app.get("/timetable/search", (req, res) => {

  const time = req.query.time || "";
  const direction = req.query.direction || "";
  const hour = req.query.hour || "";
  const day = req.query.day || "weekday";

  let data = timetableRows();

  data = data.filter(row =>
    row.train.day === day
  );

  if (time !== "") {
  data = data.filter(row =>
    timetableTime(row.train.time) >= timetableTime(time)
  );
}

  if (direction !== "") {
    data = data.filter(row =>
      row.train.direction === direction
    );
  }

if (direction === "") {

  const up = data.filter(row =>
    row.train.direction === "up"
  ).slice(0, 3);

  const down = data.filter(row =>
    row.train.direction === "down"
  ).slice(0, 3);

  data = up;

  for (let row of down) {
    data.push(row);
  }

} else {

  data = data.slice(0, 3);

}

  res.render("timetable", {
    data: data,
    direction: direction,
    hour: hour,
    day: day,
    time: time,
    searched: true
  });

});


app.get("/timetable/create", (req, res) => {

  res.redirect("/public/timetable_new.html");

});

app.get("/timetable/:number", (req, res) => {

  const number = Number(req.params.number);
  const detail = timetable[number];

  if (!detail) {
    return res.status(404).send("列車情報がありません");
  }

  let stops = [];

for (let route of routes) {
  if (route.destination === detail.destination &&
      route.type === detail.type &&
      route.direction === detail.direction) {

    stops = route.stops;
    break;

  }
}

res.render("timetable_detail", {
  number: number,
  data: detail,
  stops: stops
});

});

app.get("/timetable/delete/:number", (req, res) => {

  const number = Number(req.params.number);

  if (!timetable[number]) {
    return res.status(404).send("列車情報がありません");
  }

  timetable.splice(number, 1);

  res.redirect("/timetable");

});


app.post("/timetable", (req, res) => {

  const time = req.body.time;
  const destination = req.body.destination;
  const type = req.body.type;
  const direction = req.body.direction;
  const day = req.body.day;

  if (day !== "weekday" && day !== "holiday") {
    return res.status(400).send("ダイヤの種類が正しくありません");
  }

  const id = nextTimetableId++;

  timetable.push({
    id: id,
    time: time,
    destination: destination,
    type: type,
    direction: direction,
    day: day
  });

  console.log(timetable);

  res.redirect("/timetable?day=" + day);

});


app.get("/timetable/edit/:number", (req, res) => {

  const number = Number(req.params.number);
  const detail = timetable[number];

  if (!detail) {
    return res.status(404).send("列車情報がありません");
  }

const route = findTimetableRoute(detail);

let stops = [];

if (route !== null) {
  stops = route.stops;
}

res.render("timetable_edit", {
  number: number,
  data: detail,
  stops: stops
});

});

app.post("/timetable/update/:number", (req, res) => {

  const number = Number(req.params.number);
  const day = req.body.day;

  if (!timetable[number]) {
    return res.status(404).send("列車情報がありません");
  }

  if (day !== "weekday" && day !== "holiday") {
    return res.status(400).send("ダイヤの種類が正しくありません");
  }

  timetable[number].time = req.body.time;
  timetable[number].destination = req.body.destination;
  timetable[number].type = req.body.type;
  timetable[number].direction = req.body.direction;
  timetable[number].day = day;

  console.log(timetable);

  res.redirect("/timetable?day=" + day);

});

app.post("/timetable/stops/update/:number", (req, res) => {

  const number = Number(req.params.number);
  const train = timetable[number];

  if (!train) {
    return res.status(404).send("列車情報がありません");
  }

  let route = findTimetableRoute(train);

  const action = req.body.action;
  const index = Number(req.body.index);
  const station = req.body.station;

  if (action === "add") {

    if (!station || station.trim() === "") {
      return res.status(400).send("駅名を入力してください");
    }

    if (route === null) {

      route = {
        destination: train.destination,
        type: train.type,
        direction: train.direction,
        stops: []
      };

      routes.push(route);
    }

    route.stops.push(station.trim());

  } else {

    if (route === null || !route.stops[index]) {
      return res.status(404).send("停車駅がありません");
    }

    const stops = route.stops;

    // 停車駅名の変更
    if (action === "rename") {

      if (!station || station.trim() === "") {
        return res.status(400).send("駅名を入力してください");
      }

      stops[index] = station.trim();

    }

    if (action === "delete") {
      stops.splice(index, 1);
    }

    if (action === "up" && index > 0) {

      const temp = stops[index];

      stops[index] = stops[index - 1];

      stops[index - 1] = temp;

    }
    if (action === "down" && index < stops.length - 1) {

      const temp = stops[index];

      stops[index] = stops[index + 1];

      stops[index + 1] = temp;

    }

  }

 res.redirect("/timetable/edit/" + number);

});

// Minecraftレシピ参照システム

const recipeCategories = [
  "道具",
  "武器",
  "防具",
  "建築",
  "生活用品",
  "レッドストーン",
  "素材",
  "食料",
  "その他"
];

const recipes = [

  // 鉄製の道具・防具

  {id: 1, name: "鉄のツルハシ", category: "道具", count: 1,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["","棒",""],["","棒",""]]},

  {id: 2, name: "鉄のドア", category: "建築", count: 3,
    recipe: [["鉄インゴット","鉄インゴット",""],["鉄インゴット","鉄インゴット",""],["鉄インゴット","鉄インゴット",""]]},

  {id: 3, name: "鉄の剣", category: "武器", count: 1,
    recipe: [["","鉄インゴット",""],["","鉄インゴット",""],["","棒",""]]},

  {id: 4, name: "鉄の斧", category: "道具", count: 1,
    recipe: [["鉄インゴット","鉄インゴット",""],["鉄インゴット","棒",""],["","棒",""]]},

  {id: 5, name: "鉄のシャベル", category: "道具", count: 1,
    recipe: [["","鉄インゴット",""],["","棒",""],["","棒",""]]},

  {id: 6, name: "鉄のクワ", category: "道具", count: 1,
    recipe: [["鉄インゴット","鉄インゴット",""],["","棒",""],["","棒",""]]},

  {id: 7, name: "鉄のヘルメット", category: "防具", count: 1,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","","鉄インゴット"],["","",""]]},

  {id: 8, name: "鉄のチェストプレート", category: "防具", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"]]},

  {id: 9, name: "鉄のレギンス", category: "防具", count: 1,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","","鉄インゴット"],["鉄インゴット","","鉄インゴット"]]},

  {id: 10, name: "鉄のブーツ", category: "防具", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","","鉄インゴット"],["","",""]]},


  // 木製の道具

  {id: 11, name: "木の剣", category: "武器", count: 1,
    recipe: [["","オークの板材",""],["","オークの板材",""],["","棒",""]]},

  {id: 12, name: "木のツルハシ", category: "道具", count: 1,
    recipe: [["オークの板材","オークの板材","オークの板材"],["","棒",""],["","棒",""]]},

  {id: 13, name: "木の斧", category: "道具", count: 1,
    recipe: [["オークの板材","オークの板材",""],["オークの板材","棒",""],["","棒",""]]},

  {id: 14, name: "木のシャベル", category: "道具", count: 1,
    recipe: [["","オークの板材",""],["","棒",""],["","棒",""]]},

  {id: 15, name: "木のクワ", category: "道具", count: 1,
    recipe: [["オークの板材","オークの板材",""],["","棒",""],["","棒",""]]},


  // 石製の道具

  {id: 16, name: "石の剣", category: "武器", count: 1,
    recipe: [["","丸石",""],["","丸石",""],["","棒",""]]},

  {id: 17, name: "石のツルハシ", category: "道具", count: 1,
    recipe: [["丸石","丸石","丸石"],["","棒",""],["","棒",""]]},

  {id: 18, name: "石の斧", category: "道具", count: 1,
    recipe: [["丸石","丸石",""],["丸石","棒",""],["","棒",""]]},

  {id: 19, name: "石のシャベル", category: "道具", count: 1,
    recipe: [["","丸石",""],["","棒",""],["","棒",""]]},

  {id: 20, name: "石のクワ", category: "道具", count: 1,
    recipe: [["丸石","丸石",""],["","棒",""],["","棒",""]]},


  // 金製の道具

  {id: 21, name: "金の剣", category: "武器", count: 1,
    recipe: [["","金インゴット",""],["","金インゴット",""],["","棒",""]]},

  {id: 22, name: "金のツルハシ", category: "道具", count: 1,
    recipe: [["金インゴット","金インゴット","金インゴット"],["","棒",""],["","棒",""]]},

  {id: 23, name: "金の斧", category: "道具", count: 1,
    recipe: [["金インゴット","金インゴット",""],["金インゴット","棒",""],["","棒",""]]},

  {id: 24, name: "金のシャベル", category: "道具", count: 1,
    recipe: [["","金インゴット",""],["","棒",""],["","棒",""]]},

  {id: 25, name: "金のクワ", category: "道具", count: 1,
    recipe: [["金インゴット","金インゴット",""],["","棒",""],["","棒",""]]},


  // ダイヤモンド製の道具

  {id: 26, name: "ダイヤモンドの剣", category: "武器", count: 1,
    recipe: [["","ダイヤモンド",""],["","ダイヤモンド",""],["","棒",""]]},

  {id: 27, name: "ダイヤモンドのツルハシ", category: "道具", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["","棒",""],["","棒",""]]},

  {id: 28, name: "ダイヤモンドの斧", category: "道具", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド",""],["ダイヤモンド","棒",""],["","棒",""]]},

  {id: 29, name: "ダイヤモンドのシャベル", category: "道具", count: 1,
    recipe: [["","ダイヤモンド",""],["","棒",""],["","棒",""]]},

  {id: 30, name: "ダイヤモンドのクワ", category: "道具", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド",""],["","棒",""],["","棒",""]]},


  // 金の防具

  {id: 31, name: "金のヘルメット", category: "防具", count: 1,
    recipe: [["金インゴット","金インゴット","金インゴット"],["金インゴット","","金インゴット"],["","",""]]},

  {id: 32, name: "金のチェストプレート", category: "防具", count: 1,
    recipe: [["金インゴット","","金インゴット"],["金インゴット","金インゴット","金インゴット"],["金インゴット","金インゴット","金インゴット"]]},

  {id: 33, name: "金のレギンス", category: "防具", count: 1,
    recipe: [["金インゴット","金インゴット","金インゴット"],["金インゴット","","金インゴット"],["金インゴット","","金インゴット"]]},

  {id: 34, name: "金のブーツ", category: "防具", count: 1,
    recipe: [["金インゴット","","金インゴット"],["金インゴット","","金インゴット"],["","",""]]},


  // ダイヤモンドの防具

  {id: 35, name: "ダイヤモンドのヘルメット", category: "防具", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["ダイヤモンド","","ダイヤモンド"],["","",""]]},

  {id: 36, name: "ダイヤモンドのチェストプレート", category: "防具", count: 1,
    recipe: [["ダイヤモンド","","ダイヤモンド"],["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["ダイヤモンド","ダイヤモンド","ダイヤモンド"]]},

  {id: 37, name: "ダイヤモンドのレギンス", category: "防具", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["ダイヤモンド","","ダイヤモンド"],["ダイヤモンド","","ダイヤモンド"]]},

  {id: 38, name: "ダイヤモンドのブーツ", category: "防具", count: 1,
    recipe: [["ダイヤモンド","","ダイヤモンド"],["ダイヤモンド","","ダイヤモンド"],["","",""]]},


  // 革の防具

  {id: 39, name: "革の帽子", category: "防具", count: 1,
    recipe: [["革","革","革"],["革","","革"],["","",""]]},

  {id: 40, name: "革の上着", category: "防具", count: 1,
    recipe: [["革","","革"],["革","革","革"],["革","革","革"]]},

  {id: 41, name: "革のズボン", category: "防具", count: 1,
    recipe: [["革","革","革"],["革","","革"],["革","","革"]]},

  {id: 42, name: "革のブーツ", category: "防具", count: 1,
    recipe: [["革","","革"],["革","","革"],["","",""]]},


  // その他の武器・道具

  {id: 43, name: "弓", category: "武器", count: 1,
    recipe: [["","棒","糸"],["棒","","糸"],["","棒","糸"]]},

  {id: 44, name: "クロスボウ", category: "武器", count: 1,
    recipe: [["棒","鉄インゴット","棒"],["糸","トリップワイヤーフック","糸"],["","棒",""]]},

  {id: 45, name: "矢", category: "武器", count: 4,
    recipe: [["","火打石",""],["","棒",""],["","羽根",""]]},

  {id: 46, name: "盾", category: "防具", count: 1,
    recipe: [["オークの板材","鉄インゴット","オークの板材"],["オークの板材","オークの板材","オークの板材"],["","オークの板材",""]]},

  {id: 47, name: "バケツ", category: "道具", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["","鉄インゴット",""],["","",""]]},

  {id: 48, name: "ハサミ", category: "道具", count: 1,
    recipe: [["","鉄インゴット",""],["鉄インゴット","",""],["","",""]]},

  {id: 49, name: "釣竿", category: "道具", count: 1,
    recipe: [["","","棒"],["","棒","糸"],["棒","","糸"]]},

  {id: 50, name: "火打石と打ち金", category: "道具", count: 1,
    recipe: [["鉄インゴット","火打石",""],["","",""],["","",""]]},

  {id: 51, name: "コンパス", category: "道具", count: 1,
    recipe: [["","鉄インゴット",""],["鉄インゴット","レッドストーンダスト","鉄インゴット"],["","鉄インゴット",""]]},

  {id: 52, name: "時計", category: "道具", count: 1,
    recipe: [["","金インゴット",""],["金インゴット","レッドストーンダスト","金インゴット"],["","金インゴット",""]]},

  {id: 53, name: "望遠鏡", category: "道具", count: 1,
    recipe: [["","アメジストの欠片",""],["","銅インゴット",""],["","銅インゴット",""]]},

  {id: 54, name: "ブラシ", category: "道具", count: 1,
    recipe: [["","羽根",""],["","銅インゴット",""],["","棒",""]]},


  // 生活用品・作業設備

  {id: 55, name: "作業台", category: "生活用品", count: 1,
    recipe: [["オークの板材","オークの板材",""],["オークの板材","オークの板材",""],["","",""]]},

  {id: 56, name: "チェスト", category: "生活用品", count: 1,
    recipe: [["オークの板材","オークの板材","オークの板材"],["オークの板材","","オークの板材"],["オークの板材","オークの板材","オークの板材"]]},

  {id: 57, name: "樽", category: "生活用品", count: 1,
    recipe: [["オークの板材","オークのハーフブロック","オークの板材"],["オークの板材","","オークの板材"],["オークの板材","オークのハーフブロック","オークの板材"]]},

  {id: 58, name: "かまど", category: "生活用品", count: 1,
    recipe: [["丸石","丸石","丸石"],["丸石","","丸石"],["丸石","丸石","丸石"]]},

  {id: 59, name: "溶鉱炉", category: "生活用品", count: 1,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","かまど","鉄インゴット"],["滑らかな石","滑らかな石","滑らかな石"]]},

  {id: 60, name: "燻製器", category: "生活用品", count: 1,
    recipe: [["","オークの原木",""],["オークの原木","かまど","オークの原木"],["","オークの原木",""]]},

  {id: 61, name: "金床", category: "生活用品", count: 1,
    recipe: [["鉄ブロック","鉄ブロック","鉄ブロック"],["","鉄インゴット",""],["鉄インゴット","鉄インゴット","鉄インゴット"]]},

  {id: 62, name: "エンチャントテーブル", category: "生活用品", count: 1,
    recipe: [["","本",""],["ダイヤモンド","黒曜石","ダイヤモンド"],["黒曜石","黒曜石","黒曜石"]]},

  {id: 63, name: "本棚", category: "生活用品", count: 1,
    recipe: [["オークの板材","オークの板材","オークの板材"],["本","本","本"],["オークの板材","オークの板材","オークの板材"]]},

  {id: 64, name: "醸造台", category: "生活用品", count: 1,
    recipe: [["","",""],["","ブレイズロッド",""],["丸石","丸石","丸石"]]},

  {id: 65, name: "大釜", category: "生活用品", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"]]},

  {id: 66, name: "石切台", category: "生活用品", count: 1,
    recipe: [["","鉄インゴット",""],["石","石","石"],["","",""]]},

  {id: 67, name: "鍛冶台", category: "生活用品", count: 1,
    recipe: [["鉄インゴット","鉄インゴット",""],["オークの板材","オークの板材",""],["オークの板材","オークの板材",""]]},

  {id: 68, name: "砥石", category: "生活用品", count: 1,
    recipe: [["棒","石のハーフブロック","棒"],["オークの板材","","オークの板材"],["","",""]]},

  {id: 69, name: "製図台", category: "生活用品", count: 1,
    recipe: [["紙","紙",""],["オークの板材","オークの板材",""],["オークの板材","オークの板材",""]]},

  {id: 70, name: "機織り機", category: "生活用品", count: 1,
    recipe: [["糸","糸",""],["オークの板材","オークの板材",""],["","",""]]},

  {id: 71, name: "白色のベッド", category: "生活用品", count: 1,
    recipe: [["白色の羊毛","白色の羊毛","白色の羊毛"],["オークの板材","オークの板材","オークの板材"],["","",""]]},

  {id: 72, name: "松明", category: "生活用品", count: 4,
    recipe: [["","石炭",""],["","棒",""],["","",""]]},

  {id: 73, name: "ランタン", category: "生活用品", count: 1,
    recipe: [["鉄塊","鉄塊","鉄塊"],["鉄塊","松明","鉄塊"],["鉄塊","鉄塊","鉄塊"]]},

  {id: 74, name: "焚き火", category: "生活用品", count: 1,
    recipe: [["","棒",""],["棒","石炭","棒"],["オークの原木","オークの原木","オークの原木"]]},

  {id: 75, name: "はしご", category: "建築", count: 3,
    recipe: [["棒","","棒"],["棒","棒","棒"],["棒","","棒"]]},


  // 交通・移動

  {id: 76, name: "オークのボート", category: "その他", count: 1,
    recipe: [["オークの板材","","オークの板材"],["オークの板材","オークの板材","オークの板材"],["","",""]]},

  {id: 77, name: "トロッコ", category: "その他", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"],["","",""]]},

  {id: 78, name: "レール", category: "その他", count: 16,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","棒","鉄インゴット"],["鉄インゴット","","鉄インゴット"]]},

  {id: 79, name: "パワードレール", category: "レッドストーン", count: 6,
    recipe: [["金インゴット","","金インゴット"],["金インゴット","棒","金インゴット"],["金インゴット","レッドストーンダスト","金インゴット"]]},

  {id: 80, name: "ディテクターレール", category: "レッドストーン", count: 6,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","石の感圧板","鉄インゴット"],["鉄インゴット","レッドストーンダスト","鉄インゴット"]]},

  {id: 81, name: "アクティベーターレール", category: "レッドストーン", count: 6,
    recipe: [["鉄インゴット","棒","鉄インゴット"],["鉄インゴット","レッドストーントーチ","鉄インゴット"],["鉄インゴット","棒","鉄インゴット"]]},


  // レッドストーン回路

  {id: 82, name: "ピストン", category: "レッドストーン", count: 1,
    recipe: [["オークの板材","オークの板材","オークの板材"],["丸石","鉄インゴット","丸石"],["丸石","レッドストーンダスト","丸石"]]},

  {id: 83, name: "粘着ピストン", category: "レッドストーン", count: 1,
    recipe: [["","スライムボール",""],["","ピストン",""],["","",""]]},

  {id: 84, name: "ホッパー", category: "レッドストーン", count: 1,
    recipe: [["鉄インゴット","","鉄インゴット"],["鉄インゴット","チェスト","鉄インゴット"],["","鉄インゴット",""]]},

  {id: 85, name: "ディスペンサー", category: "レッドストーン", count: 1,
    recipe: [["丸石","丸石","丸石"],["丸石","弓","丸石"],["丸石","レッドストーンダスト","丸石"]]},

  {id: 86, name: "ドロッパー", category: "レッドストーン", count: 1,
    recipe: [["丸石","丸石","丸石"],["丸石","","丸石"],["丸石","レッドストーンダスト","丸石"]]},

  {id: 87, name: "オブザーバー", category: "レッドストーン", count: 1,
    recipe: [["丸石","丸石","丸石"],["レッドストーンダスト","レッドストーンダスト","ネザークォーツ"],["丸石","丸石","丸石"]]},

  {id: 88, name: "レッドストーントーチ", category: "レッドストーン", count: 1,
    recipe: [["","レッドストーンダスト",""],["","棒",""],["","",""]]},

  {id: 89, name: "レッドストーンリピーター", category: "レッドストーン", count: 1,
    recipe: [["","",""],["レッドストーントーチ","レッドストーンダスト","レッドストーントーチ"],["石","石","石"]]},

  {id: 90, name: "レッドストーンコンパレーター", category: "レッドストーン", count: 1,
    recipe: [["","レッドストーントーチ",""],["レッドストーントーチ","ネザークォーツ","レッドストーントーチ"],["石","石","石"]]},

  {id: 91, name: "レバー", category: "レッドストーン", count: 1,
    recipe: [["","棒",""],["","丸石",""],["","",""]]},

  {id: 92, name: "石のボタン", category: "レッドストーン", count: 1,
    recipe: [["石","",""],["","",""],["","",""]]},

  {id: 93, name: "石の感圧板", category: "レッドストーン", count: 1,
    recipe: [["石","石",""],["","",""],["","",""]]},

  {id: 94, name: "オークの感圧板", category: "レッドストーン", count: 1,
    recipe: [["オークの板材","オークの板材",""],["","",""],["","",""]]},

  {id: 95, name: "レッドストーンランプ", category: "レッドストーン", count: 1,
    recipe: [["","レッドストーンダスト",""],["レッドストーンダスト","グロウストーン","レッドストーンダスト"],["","レッドストーンダスト",""]]},

  {id: 96, name: "TNT", category: "レッドストーン", count: 1,
    recipe: [["火薬","砂","火薬"],["砂","火薬","砂"],["火薬","砂","火薬"]]},

  {id: 97, name: "音符ブロック", category: "レッドストーン", count: 1,
    recipe: [["オークの板材","オークの板材","オークの板材"],["オークの板材","レッドストーンダスト","オークの板材"],["オークの板材","オークの板材","オークの板材"]]},


  // 建築用品

  {id: 98, name: "鉄のトラップドア", category: "建築", count: 1,
    recipe: [["鉄インゴット","鉄インゴット",""],["鉄インゴット","鉄インゴット",""],["","",""]]},

  {id: 99, name: "オークのドア", category: "建築", count: 3,
    recipe: [["オークの板材","オークの板材",""],["オークの板材","オークの板材",""],["オークの板材","オークの板材",""]]},

  {id: 100, name: "オークのトラップドア", category: "建築", count: 2,
    recipe: [["オークの板材","オークの板材","オークの板材"],["オークの板材","オークの板材","オークの板材"],["","",""]]},

  {id: 101, name: "オークのフェンス", category: "建築", count: 3,
    recipe: [["オークの板材","棒","オークの板材"],["オークの板材","棒","オークの板材"],["","",""]]},

  {id: 102, name: "オークのフェンスゲート", category: "建築", count: 1,
    recipe: [["棒","オークの板材","棒"],["棒","オークの板材","棒"],["","",""]]},

  {id: 103, name: "オークの階段", category: "建築", count: 4,
    recipe: [["オークの板材","",""],["オークの板材","オークの板材",""],["オークの板材","オークの板材","オークの板材"]]},

  {id: 104, name: "オークのハーフブロック", category: "建築", count: 6,
    recipe: [["オークの板材","オークの板材","オークの板材"],["","",""],["","",""]]},

  {id: 105, name: "丸石の階段", category: "建築", count: 4,
    recipe: [["丸石","",""],["丸石","丸石",""],["丸石","丸石","丸石"]]},

  {id: 106, name: "丸石のハーフブロック", category: "建築", count: 6,
    recipe: [["丸石","丸石","丸石"],["","",""],["","",""]]},

  {id: 107, name: "丸石の塀", category: "建築", count: 6,
    recipe: [["丸石","丸石","丸石"],["丸石","丸石","丸石"],["","",""]]},

  {id: 108, name: "石レンガ", category: "建築", count: 4,
    recipe: [["石","石",""],["石","石",""],["","",""]]},

  {id: 109, name: "石レンガの階段", category: "建築", count: 4,
    recipe: [["石レンガ","",""],["石レンガ","石レンガ",""],["石レンガ","石レンガ","石レンガ"]]},

  {id: 110, name: "石レンガのハーフブロック", category: "建築", count: 6,
    recipe: [["石レンガ","石レンガ","石レンガ"],["","",""],["","",""]]},

  {id: 111, name: "板ガラス", category: "建築", count: 16,
    recipe: [["ガラス","ガラス","ガラス"],["ガラス","ガラス","ガラス"],["","",""]]},

  {id: 112, name: "鉄格子", category: "建築", count: 16,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"],["","",""]]},

  {id: 113, name: "砂岩", category: "建築", count: 1,
    recipe: [["砂","砂",""],["砂","砂",""],["","",""]]},

  {id: 114, name: "レンガブロック", category: "建築", count: 1,
    recipe: [["レンガ","レンガ",""],["レンガ","レンガ",""],["","",""]]},

  {id: 115, name: "白色のカーペット", category: "建築", count: 3,
    recipe: [["白色の羊毛","白色の羊毛",""],["","",""],["","",""]]},


  // 素材

  {id: 116, name: "紙", category: "素材", count: 3,
    recipe: [["サトウキビ","サトウキビ","サトウキビ"],["","",""],["","",""]]},

  {id: 117, name: "本", category: "素材", count: 1,
    recipe: [["紙","紙",""],["紙","革",""],["","",""]]},

  {id: 118, name: "棒", category: "素材", count: 4,
    recipe: [["オークの板材","",""],["オークの板材","",""],["","",""]]},

  {id: 119, name: "オークの板材", category: "素材", count: 4,
    recipe: [["オークの原木","",""],["","",""],["","",""]]},

  {id: 120, name: "鉄ブロック", category: "素材", count: 1,
    recipe: [["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"],["鉄インゴット","鉄インゴット","鉄インゴット"]]},

  {id: 121, name: "金ブロック", category: "素材", count: 1,
    recipe: [["金インゴット","金インゴット","金インゴット"],["金インゴット","金インゴット","金インゴット"],["金インゴット","金インゴット","金インゴット"]]},

  {id: 122, name: "ダイヤモンドブロック", category: "素材", count: 1,
    recipe: [["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["ダイヤモンド","ダイヤモンド","ダイヤモンド"],["ダイヤモンド","ダイヤモンド","ダイヤモンド"]]},

  {id: 123, name: "レッドストーンブロック", category: "素材", count: 1,
    recipe: [["レッドストーンダスト","レッドストーンダスト","レッドストーンダスト"],["レッドストーンダスト","レッドストーンダスト","レッドストーンダスト"],["レッドストーンダスト","レッドストーンダスト","レッドストーンダスト"]]},


  // 食料

  {id: 124, name: "パン", category: "食料", count: 1,
    recipe: [["小麦","小麦","小麦"],["","",""],["","",""]]},

  {id: 125, name: "クッキー", category: "食料", count: 8,
    recipe: [["小麦","カカオ豆","小麦"],["","",""],["","",""]]},

  {id: 126, name: "ケーキ", category: "食料", count: 1,
    recipe: [["牛乳入りバケツ","牛乳入りバケツ","牛乳入りバケツ"],["砂糖","卵","砂糖"],["小麦","小麦","小麦"]]},

  {id: 127, name: "金のリンゴ", category: "食料", count: 1,
    recipe: [["金インゴット","金インゴット","金インゴット"],["金インゴット","リンゴ","金インゴット"],["金インゴット","金インゴット","金インゴット"]]},

  {id: 128, name: "キノコシチュー", category: "食料", count: 1,
    recipe: [["赤色のキノコ","茶色のキノコ","ボウル"],["","",""],["","",""]]},

  {id: 129, name: "パンプキンパイ", category: "食料", count: 1,
    recipe: [["カボチャ","砂糖","卵"],["","",""],["","",""]]},

  {id: 130, name: "金のニンジン", category: "食料", count: 1,
    recipe: [["金塊","金塊","金塊"],["金塊","ニンジン","金塊"],["金塊","金塊","金塊"]]},

  {id: 131, name: "ボウル", category: "生活用品", count: 4,
    recipe: [["オークの板材","","オークの板材"],["","オークの板材",""],["","",""]]},

  {id: 132, name: "砂糖", category: "素材", count: 1,
    recipe: [["サトウキビ","",""],["","",""],["","",""]]}

];

let nextRecipeId = 1;

for (let item of recipes) {
  if (item.id >= nextRecipeId) {
    nextRecipeId = item.id + 1;
  }
}


function recipeRows() {
  return recipes.map((item, number) => {
    return {item: item, number: number};
  });
}

app.get("/recipe", (req, res) => {

  res.render("recipe", {
    data: recipeRows(),
    keyword: "",
    searched: false,
    categories: recipeCategories
  });

});

app.get("/recipe/search", (req, res) => {

  const keyword = req.query.keyword || "";

  let data = recipeRows();

  data = data.filter(row =>
    row.item.name.includes(keyword)
  );

  res.render("recipe", {
    data: data,
    keyword: keyword,
    searched: true,
    categories: recipeCategories
  });

});

app.get("/recipe/create", (req, res) => {

  res.redirect("/public/recipe_new.html");

});

app.get("/recipe/:number", (req, res) => {

  const number = Number(req.params.number);
  const detail = recipes[number];
  const keyword = req.query.keyword || "";

  if (!detail) {
    return res.status(404).send("アイテム情報がありません");
  }

  res.render("recipe_detail", {
    number: number,
    data: detail,
    keyword: keyword
  });

});

function recipeFromBody(body) {

  return [
    [body.cell1 || "", body.cell2 || "", body.cell3 || ""],
    [body.cell4 || "", body.cell5 || "", body.cell6 || ""],
    [body.cell7 || "", body.cell8 || "", body.cell9 || ""]
  ];

}

app.post("/recipe", (req, res) => {

  const name = req.body.name;
  const category = req.body.category;
  const count = Number(req.body.count);

  if (!name || name.trim() === "") {
    return res.status(400).send("アイテム名を入力してください");
  }

  if (!recipeCategories.includes(category)) {
    return res.status(400).send("分類が正しくありません");
  }

  if (!Number.isInteger(count) || count < 1) {
    return res.status(400).send("作成個数が正しくありません");
  }

  const id = nextRecipeId++;

  const recipe = recipeFromBody(req.body);

  recipes.push({
    id: id,
    name: name.trim(),
    category: category,
    count: count,
    recipe: recipe
  });

  res.redirect("/recipe");

});

app.get("/recipe/edit/:number", (req, res) => {

  const number = Number(req.params.number);
  const detail = recipes[number];

  if (!detail) {
    return res.status(404).send("アイテム情報がありません");
  }

  res.render("recipe_edit", {
    number: number,
    data: detail,
    categories: recipeCategories
  });

});


app.post("/recipe/update/:number", (req, res) => {

  const number = Number(req.params.number);
  const name = req.body.name;
  const category = req.body.category;
  const count = Number(req.body.count);

  if (!recipes[number]) {
    return res.status(404).send("アイテム情報がありません");
  }

  if (!name || name.trim() === "") {
    return res.status(400).send("アイテム名を入力してください");
  }

  if (!recipeCategories.includes(category)) {
    return res.status(400).send("分類が正しくありません");
  }

  if (!Number.isInteger(count) || count < 1) {
    return res.status(400).send("作成個数が正しくありません");
  }

  recipes[number].name = name.trim();
  recipes[number].category = category;
  recipes[number].count = count;
  recipes[number].recipe = recipeFromBody(req.body);

  res.redirect("/recipe");

});

app.get("/recipe/delete/:number", (req, res) => {

  const number = Number(req.params.number);

  if (!recipes[number]) {
    return res.status(404).send("アイテム情報がありません");
  }

  recipes.splice(number, 1);

  res.redirect("/recipe");

});

// Apex Legendsの武器参照システム

const weaponCategories = [
    "AR", "SMG", "LMG", "MR", "SR", "SG", "HG", "SP", "TH", "OT"
];

const weaponCategoryNames = {
    AR: "アサルトライフル",
    SMG: "サブマシンガン",
    LMG: "ライトマシンガン",
    MR: "マークスマン",
    SR: "スナイパーライフル",
    SG: "ショットガン",
    HG: "ピストル",
    SP: "特殊武器",
    TH: "投げ物",
    OT: "その他"
};

const weaponGroups = [
    "通常武器",
    "ケアパッケージ武器",
    "特殊武器",
    "投げ物",
    "その他",
];

const weapons = [

    // アサルトライフル
    {id: 1, name: "R-301カービン", category: "AR", group: "通常武器", ammo: "ライト", damage: 15, headDamage: 20, legDamage: 11, rate: 810, magazine: 21, fireMode: "フルオート・単発", note: ""},
    {id: 2, name: "VK-47フラットライン", category: "AR", group: "通常武器", ammo: "ヘビー", damage: 20, headDamage: 26, legDamage: 15, rate: 600, magazine: 19, fireMode: "フルオート・単発", note: ""},
    {id: 3, name: "ヘムロックバーストAR", category: "AR", group: "通常武器", ammo: "ヘビー", damage: 21, headDamage: 29, legDamage: 16, rate: 474.9, magazine: 21, fireMode: "3点バースト・単発", note: "シーズン31で通常のバーストARに変更"},
    {id: 4, name: "ネメシスバーストAR", category: "AR", group: "通常武器", ammo: "エネルギー", damage: 17, headDamage: 22, legDamage: 13, rate: 503.5, magazine: 16, fireMode: "4点バースト", note: "連射速度はチャージ0%の場合"},
    {id: 5, name: "ハボックライフル", category: "AR", group: "通常武器", ammo: "エネルギー", damage: 20, headDamage: 26, legDamage: 15, rate: 672, magazine: 18, fireMode: "フルオート", note: "射撃開始前にチャージが必要"},

    // サブマシンガン
    {id: 6, name: "R-99", category: "SMG", group: "通常武器", ammo: "ライト", damage: 12, headDamage: 15, legDamage: 10, rate: 1080, magazine: 18, fireMode: "フルオート", note: ""},
    {id: 7, name: "C.A.R. SMG", category: "SMG", group: "通常武器", ammo: "ライト・ヘビー", damage: 13, headDamage: 16, legDamage: 10, rate: 930, magazine: 20, fireMode: "フルオート", note: "2026年12月9日のダメージ調整を反映"},
    {id: 8, name: "ボルトSMG", category: "SMG", group: "通常武器", ammo: "エネルギー", damage: 16, headDamage: 20, legDamage: 13, rate: 720, magazine: 20, fireMode: "フルオート", note: ""},
    {id: 9, name: "オルタネーター", category: "SMG", group: "通常武器", ammo: "ライト", damage: 18, headDamage: 23, legDamage: 14, rate: 600, magazine: 18, fireMode: "フルオート", note: "通常射撃時の数値"},
    {id: 10, name: "プラウラーバーストPDW", category: "SMG", group: "通常武器", ammo: "ヘビー", damage: 16, headDamage: 20, legDamage: 13, rate: 713.5, magazine: 20, fireMode: "5点バースト", note: ""},

    // ライトマシンガン
    {id: 11, name: "ディヴォーションLMG", category: "LMG", group: "通常武器", ammo: "エネルギー", damage: 16, headDamage: 20, legDamage: 14, rate: 900, magazine: 36, fireMode: "フルオート", note: "連射速度は最大加速時"},
    {id: 12, name: "L-スターEMG", category: "LMG", group: "通常武器", ammo: "エネルギー", damage: 19, headDamage: 24, legDamage: 16, rate: 600, magazine: null, fireMode: "フルオート", note: "22発でオーバーヒートする"},
    {id: 13, name: "M600スピットファイア", category: "LMG", group: "通常武器", ammo: "ライト", damage: 21, headDamage: 26, legDamage: 18, rate: 540, magazine: 35, fireMode: "フルオート", note: ""},
    {id: 14, name: "ランページLMG", category: "LMG", group: "通常武器", ammo: "ヘビー", damage: 29, headDamage: 36, legDamage: 25, rate: 300, magazine: 28, fireMode: "フルオート", note: "連射速度はチャージなしの場合"},

    // マークスマン
    {id: 15, name: "G7スカウト", category: "MR", group: "通常武器", ammo: "ライト", damage: 33, headDamage: 48, legDamage: 25, rate: 246, magazine: 10, fireMode: "単発", note: ""},
    {id: 16, name: "トリプルテイク", category: "MR", group: "通常武器", ammo: "エネルギー", damage: 66, headDamage: 99, legDamage: 60, rate: 90, magazine: 6, fireMode: "単発", note: "3発すべて命中した場合のダメージ・ADS時の連射速度"},
    {id: 17, name: "ボセックコンパウンドボウ", category: "MR", group: "通常武器", ammo: "矢", damage: 60, headDamage: 90, legDamage: 48, rate: 133.3, magazine: null, fireMode: "単発", note: "最大まで弓を引いた場合"},

    // スナイパーライフル
    {id: 18, name: "ロングボウDMR", category: "SR", group: "通常武器", ammo: "スナイパー", damage: 60, headDamage: 108, legDamage: 48, rate: 78, magazine: 6, fireMode: "単発", note: ""},
    {id: 19, name: "センチネル", category: "SR", group: "通常武器", ammo: "スナイパー", damage: 70, headDamage: 126, legDamage: 63, rate: 37.5, magazine: 4, fireMode: "単発", note: "チャージなしの場合"},
    {id: 20, name: "チャージライフル", category: "SR", group: "通常武器", ammo: "スナイパー", damage: 75, headDamage: 135, legDamage: 67, rate: 78, magazine: 6, fireMode: "単発", note: "距離によってダメージが変化する"},

    // ショットガン
    {id: 21, name: "EVA-8オート", category: "SG", group: "通常武器", ammo: "ショットガン", damage: 56, headDamage: 56, legDamage: 56, rate: 168, magazine: 8, fireMode: "フルオート", note: "8ペレットすべて命中した場合"},
    {id: 22, name: "マスティフ", category: "SG", group: "通常武器", ammo: "ショットガン", damage: 95, headDamage: 95, legDamage: 95, rate: 66, magazine: 5, fireMode: "単発", note: "5ペレットすべて命中した場合"},
    {id: 23, name: "ピースキーパー", category: "SG", group: "通常武器", ammo: "ショットガン", damage: 99, headDamage: 99, legDamage: 99, rate: 54.5, magazine: 5, fireMode: "単発", note: "9ペレットすべて命中した場合"},

    // ピストル
    {id: 24, name: "P2020", category: "HG", group: "通常武器", ammo: "ライト", damage: 24, headDamage: 30, legDamage: 22, rate: 420, magazine: 9, fireMode: "単発", note: ""},
    {id: 25, name: "P2020（アキンボ）", category: "HG", group: "通常武器", ammo: "ライト", damage: 24, headDamage: 30, legDamage: 22, rate: 480, magazine: 18, fireMode: "フルオート", note: "二丁持ち"},
    {id: 26, name: "RE-45バースト", category: "HG", group: "通常武器", ammo: "エネルギー", damage: 16, headDamage: 20, legDamage: 14, rate: 750, magazine: 15, fireMode: "3点バースト", note: ""},
    {id: 27, name: "ウィングマン", category: "HG", group: "通常武器", ammo: "ヘビー", damage: 45, headDamage: 68, legDamage: 40, rate: 168, magazine: 5, fireMode: "単発", note: "シーズン31でヘビーアモに変更"},
    {id: 28, name: "ウィングマン（アキンボ）", category: "HG", group: "通常武器", ammo: "ヘビー", damage: 45, headDamage: 56, legDamage: 40, rate: 227, magazine: 10, fireMode: "2点バースト", note: "シーズン31で追加された二丁持ち"},

    // ケアパッケージ武器
    {id: 29, name: "30-30リピーター", category: "MR", group: "ケアパッケージ武器", ammo: "専用ヘビー弾", damage: 51, headDamage: 71, legDamage: 43, rate: 87.6, magazine: 6, fireMode: "単発", note: "チャージなし・ADS時の数値"},
    {id: 30, name: "クレーバー", category: "SR", group: "ケアパッケージ武器", ammo: "専用スナイパー弾", damage: 150, headDamage: 210, legDamage: 120, rate: 37.5, magazine: 4, fireMode: "単発", note: ""},
    {id: 31, name: "モザンビーク（アキンボ）", category: "SG", group: "ケアパッケージ武器", ammo: "専用ショットガン弾", damage: 54, headDamage: 69, legDamage: 54, rate: 186, magazine: 10, fireMode: "フルオート", note: "3ペレットすべて命中した場合"},

    // 特殊武器
    {id: 32, name: "投げナイフ", category: "SP", group: "特殊武器", ammo: "なし", damage: null, headDamage: null, legDamage: null, rate: null, magazine: null, fireMode: "投擲", note: "ガンゲーム・射撃訓練場用。現行ダメージ未確認"},
    {id: 33, name: "シーラ", category: "SP", group: "特殊武器", ammo: "専用弾薬", damage: 14, headDamage: 28, legDamage: null, rate: 1200, magazine: null, fireMode: "フルオート", note: "ランパートのアルティメット"},
    {id: 34, name: "スナイパーズマーク", category: "SP", group: "特殊武器", ammo: "専用弾薬", damage: 50, headDamage: 75, legDamage: null, rate: null, magazine: null, fireMode: "単発", note: "ヴァンテージのアルティメット"},

    // 投げ物
    {id: 35, name: "フラググレネード", category: "TH", group: "投げ物", ammo: "なし", damage: null, headDamage: null, legDamage: null, rate: null, magazine: null, fireMode: "投擲", note: "爆発中心でのダメージ値は100"},
    {id: 36, name: "アークスター", category: "TH", group: "投げ物", ammo: "なし", damage: null, headDamage: null, legDamage: null, rate: null, magazine: null, fireMode: "投擲", note: "直撃と爆発でダメージが異なる"},
    {id: 37, name: "テルミットグレネード", category: "TH", group: "投げ物", ammo: "なし", damage: null, headDamage: null, legDamage: null, rate: null, magazine: null, fireMode: "投擲", note: "炎による継続ダメージ"}
];

for (let weapon of weapons) {
    weapon.season = 31;
}

let nextWeaponId = 1;

for (let weapon of weapons) {
    if (weapon.id >= nextWeaponId) {
        nextWeaponId = weapon.id + 1;
    }
}

function weaponRows() {
    return weapons.map((item, number) => {
        return {item: item, number: number};
    });
}

function weaponNumber(value) {

    if (value === "" || value === undefined) {
        return null;
    }

    return Number(value);
}

function weaponFromBody(body) {

    return {
        name: body.name.trim(),
        category: body.category,
        group: body.group,
        ammo: body.ammo,
        damage: weaponNumber(body.damage),
        headDamage: weaponNumber(body.headDamage),
        legDamage: weaponNumber(body.legDamage),
        rate: weaponNumber(body.rate),
        magazine: weaponNumber(body.magazine),
        fireMode: body.fireMode,
        season: Number(body.season),
        note: body.note
    };
}

function weaponValid(data) {

    if (data.name === "") {
        return false;
    }

    if (!weaponCategories.includes(data.category)) {
        return false;
    }

    if (!weaponGroups.includes(data.group)) {
        return false;
    }

    if (!Number.isInteger(data.season) || data.season < 1) {
        return false;
    }

    const values = [
        data.damage,
        data.headDamage,
        data.legDamage,
        data.rate,
        data.magazine
    ];

    for (let value of values) {

        if (value !== null) {

            if (!Number.isFinite(value) || value < 0) {
                return false;
            }

        }
    }

    if (data.magazine !== null &&
        !Number.isInteger(data.magazine)) {
        return false;
    }

    return true;
}

app.get("/weapon", (req, res) => {

    const category = req.query.category || "all";
    const group = req.query.group || "all";

    let data = weaponRows();

    if (category !== "all") {

        data = data.filter(row =>
            row.item.category === category
        );

    }

    if (group !== "all") {

        data = data.filter(row =>
            row.item.group === group
        );

    }

    res.render("weapon", {
        data: data,
        categories: weaponCategories,
        categoryNames: weaponCategoryNames,
        groups: weaponGroups,
        category: category,
        group: group
    });

});

app.get("/weapon/create", (req, res) => {

    res.redirect("/public/weapon_new.html");

});

app.post("/weapon", (req, res) => {

    const data = weaponFromBody(req.body);

    if (!weaponValid(data)) {
        return res.status(400).send("入力内容が正しくありません．");
    }

    data.id = nextWeaponId;
    nextWeaponId++;

    weapons.push(data);

    res.redirect("/weapon");

});

app.get("/weapon/:number", (req, res) => {

    const number = Number(req.params.number);

    if (!Number.isInteger(number) || !weapons[number]) {
        return res.status(404).send("武器が存在しません．");
    }

    const category = req.query.category || "all";
    const group = req.query.group || "all";

    res.render("weapon_detail", {
        number: number,
        data: weapons[number],
        categoryNames: weaponCategoryNames,
        category: category,
        group: group
    });

});

app.get("/weapon/edit/:number", (req, res) => {

    const number = Number(req.params.number);

    if (!Number.isInteger(number) || !weapons[number]) {
        return res.status(404).send("武器が存在しません．");
    }

    res.render("weapon_edit", {
        number: number,
        data: weapons[number],
        categories: weaponCategories,
        categoryNames: weaponCategoryNames,
        groups: weaponGroups
    });

});

app.post("/weapon/update/:number", (req, res) => {

    const number = Number(req.params.number);

    if (!Number.isInteger(number) || !weapons[number]) {
        return res.status(404).send("武器が存在しません．");
    }

    const data = weaponFromBody(req.body);

    if (!weaponValid(data)) {
        return res.status(400).send("入力内容が正しくありません．");
    }

    data.id = weapons[number].id;

    weapons[number] = data;

    res.redirect("/weapon");

});

app.get("/weapon/delete/:number", (req, res) => {

    const number = Number(req.params.number);

    if (!Number.isInteger(number) || !weapons[number]) {
        return res.status(404).send("武器が存在しません．");
    }

    weapons.splice(number, 1);

    res.redirect("/weapon");

});

app.listen(8080, () => console.log("Example app listening on port 8080!"));


