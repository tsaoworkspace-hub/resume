import hireflowScreenshot from '../assets/hireflow.webp'
import kicksScreenshot from '../assets/kicks.webp'

export const projects = [
  {
    id: 'hireflow',
    name: 'HireFlow',
    role: '個人全端專案',
    headline: '簽核流程改版後，已送審的案件怎麼辦？',
    description:
      '我在送審時保存流程版本、關卡和簽核人。後續調整範本時，在審案件仍沿原流程進行。平台也涵蓋公開職缺、履歷投遞、面試評分與 Offer 回覆。',
    stack: ['Spring Boot', 'Spring Security', 'PostgreSQL', 'Vue 3'],
    repository: 'https://github.com/tsaoworkspace-hub/HireFlow',
    screenshot: {
      src: hireflowScreenshot,
      width: 1000,
      height: 563,
      alt: 'HireFlow 簽核進度頁，顯示主管與 HR 已核准，並列出已建立的職缺。',
      caption: '簽核進度 · 本機開發版，使用展示資料',
      title: 'HireFlow 簽核進度',
    },
  },
  {
    id: 'kicks',
    name: 'KICKS',
    role: '團隊專題 · 活動、行事曆與通知模組',
    headline: '活動更新後，通知怎麼送出？',
    description:
      '我負責活動管理、個人行事曆和通知模組，串接 Google Calendar，也用 Redis Stream 把 Email 寄送交給背景工作處理。失敗可重試，寄送狀態有紀錄。',
    stack: ['Spring Boot', 'SQL Server', 'Redis Stream', 'Vue 3'],
    repository: 'https://github.com/tsaoworkspace-hub/IspanProject',
    screenshot: {
      src: kicksScreenshot,
      width: 760,
      height: 580,
      alt: 'KICKS 球鞋活動列表、會員行事曆與 Google Calendar 同步入口。',
      caption: '活動探索與會員行事曆',
      title: 'KICKS 活動探索與會員行事曆',
    },
  },
]
