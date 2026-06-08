# React Ant Design + SQLite 學生資料 CRUD 範例

本專案將 React Ant Design CRUD 範例改成「前端 + 後端 + SQLite 資料庫」版本，適合課堂教學示範。

## 功能

- 新增學生資料
- 查詢學生資料
- 修改學生資料
- 刪除學生資料
- Ant Design 表單驗證
- SQLite 資料庫永久保存資料
- Express RESTful API

## 專案架構

```text
react_antd_student_sqlite/
├─ server/
│  ├─ db.js              # SQLite 連線、建表、初始化資料
│  └─ server.js          # Express API
├─ src/
│  ├─ App.jsx            # React + Ant Design 主要畫面
│  ├─ App.css            # 畫面樣式
│  └─ main.jsx           # React 進入點
├─ index.html
├─ vite.config.js        # Vite proxy 設定
└─ package.json
```

## 安裝與執行

請先確認已安裝 Node.js。

```bash
cd react_antd_student_sqlite
npm install
npm run dev
```

執行後會同時啟動：

- React 前端：http://localhost:5173
- Express API：http://localhost:3001

## SQLite 資料庫

第一次執行時會自動建立：

```text
server/students.sqlite
```

資料表欄位：

```sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  department TEXT NOT NULL,
  course TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

## API 一覽

| 方法 | 路徑 | 功能 |
|---|---|---|
| GET | /api/students | 查詢全部學生 |
| GET | /api/students?keyword=王 | 關鍵字查詢 |
| POST | /api/students | 新增學生 |
| PUT | /api/students/:id | 修改學生 |
| DELETE | /api/students/:id | 刪除學生 |

## 常見問題

### 1. vite is not recognized

請先執行：

```bash
npm install
```

再執行：

```bash
npm run dev
```

### 2. Port 3001 already in use

代表 3001 連接埠被其他程式占用，請關閉該程式，或修改 `server/server.js` 中的 port。

### 3. npm install sqlite3 失敗

請確認 Node.js 版本為 LTS 版本，並重新執行：

```bash
npm install
```
