const express = require("express")/*expressを読み込み使えるように
(Node.jsでモジュールを使う時の基本の書き方*/
const app = express();/*expressを使ってアプリ本体（サーバーの入れ物)をappに作成*/
app.use(express.json());/*ﾘｸｴｽﾄのJSON文を読み取ってreq.bodyに入れる*/

// prismaの読み込み
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


// 全タスクの取得処理
app.get("/tasks", async(req, res) => {
  try {
  const AllTasks = await prisma.task.findMany();
  res.json(AllTasks)
  } catch(error) {
  console.log(error)
  }
})


// 全ジャンルの取得処理
app.get("/genres", async(req, res) => {
  try {
  const AllGenres = await prisma.genre.findMany();
  res.json(AllGenres)
  } catch(error) {
  console.log(error)
  }
})


app.listen(3000, () => {
  console.log("listening on localhost 3000")
})

