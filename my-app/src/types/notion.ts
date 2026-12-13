// /api/events が返す Notion のデータ（ページ 1 件）の型
// 画面で使っているプロパティだけを定義している

type NotionText = { plain_text: string };
type NotionUrl = { url: string | null }; // URL 欄が空なら null

export type NotionItem = {
  id: string;
  properties: {
    タイトル: { title: NotionText[] };
    日付: { date: { start: string } | null }; // 日付が空なら null
    プロジェクトについて: { rich_text: NotionText[] };
    タグ: { multi_select: { name: string }[] };
    "ファイル&メディア": NotionUrl;
    github: NotionUrl;
    記事: NotionUrl;
  };
};
