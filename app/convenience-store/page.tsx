import type { Metadata } from "next";
import Image from "next/image";
import EmailCapture from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "超商速查表｜蛋白質、熱量排行一次看｜Axion Fit",
  description:
    "外食族直接照抄，每週更新一份。數字為常見品項估算值，以包裝營養標示為準。",
};

const sheets = [
  {
    title: "#1 超商早餐蛋白質排行",
    image: "/images/cheatsheets/cs-01-breakfast-protein.png",
    rows: [
      { item: "舒肥雞胸 1 包", value: "22g" },
      { item: "高蛋白飲 1 瓶", value: "20g" },
      { item: "茶葉蛋 ×2", value: "14g" },
      { item: "無糖豆漿 400ml", value: "13g" },
      { item: "三明治", value: "8–12g" },
      { item: "鮪魚飯糰", value: "7g" },
      { item: "菠蘿麵包", value: "5g" },
    ],
  },
  {
    title: "#2 看起來健康的熱量排行",
    image: "/images/cheatsheets/cs-02-healthy-calories.png",
    rows: [
      { item: "堅果 1 小包", value: "≈200 大卡" },
      { item: "燕麥飲", value: "≈180 大卡" },
      { item: "優酪乳", value: "≈170 大卡" },
      { item: "地瓜 1 條", value: "≈170 大卡" },
      { item: "沙拉＋和風醬", value: "≈150 大卡" },
      { item: "無糖豆漿", value: "≈140 大卡" },
    ],
  },
  {
    title: "#3 超商點心蛋白質排行",
    image: "/images/cheatsheets/cs-03-snack-protein.png",
    rows: [
      { item: "毛豆 1 盒", value: "11g" },
      { item: "無糖希臘優格", value: "10g" },
      { item: "鮮奶 290ml", value: "9g" },
      { item: "豆干 2 片", value: "8g" },
      { item: "茶葉蛋 1 顆", value: "7g" },
      { item: "洋芋片 1 包", value: "2g" },
    ],
  },
  {
    title: "#4 超商飲料熱量排行",
    image: "/images/cheatsheets/cs-04-drink-calories.png",
    rows: [
      { item: "全糖奶茶", value: "≈300 大卡" },
      { item: "果汁", value: "≈200 大卡" },
      { item: "優酪乳", value: "≈170 大卡" },
      { item: "無糖豆漿", value: "≈140 大卡" },
      { item: "無糖茶", value: "0 大卡" },
    ],
  },
];

export default function ConvenienceStorePage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <header className="mb-10">
        <p className="font-data text-xs uppercase tracking-widest text-signal">
          外食族超商指南
        </p>
        <h1 className="font-display mt-3 text-3xl font-black leading-tight sm:text-4xl">
          超商速查表｜蛋白質、熱量排行一次看
        </h1>
        <p className="mt-4 leading-relaxed text-text-dim">
          外食族直接照抄，每週更新一份。數字為常見品項估算值，以包裝營養標示為準。
        </p>
      </header>

      <div className="space-y-12">
        {sheets.map((sheet, index) => (
          <section key={sheet.title} aria-labelledby={`sheet-title-${index + 1}`}>
            <h2
              id={`sheet-title-${index + 1}`}
              className="font-display mb-4 text-xl font-bold text-text sm:text-2xl"
            >
              {sheet.title}
            </h2>

            <Image
              src={sheet.image}
              alt={sheet.title}
              width={1080}
              height={1350}
              sizes="(max-width: 768px) 100vw, 768px"
              priority={index === 0}
              className="h-auto w-full rounded-sm border border-line"
            />

            <div className="mt-4 w-full max-w-full overflow-x-auto rounded-sm border border-line bg-surface">
              <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
                <caption className="sr-only">{sheet.title}資料表</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-14 border-b border-line px-3 py-3 font-semibold text-signal"
                    >
                      排名
                    </th>
                    <th
                      scope="col"
                      className="border-b border-line px-3 py-3 font-semibold text-signal"
                    >
                      品項
                    </th>
                    <th
                      scope="col"
                      className="w-28 border-b border-line px-3 py-3 text-right font-semibold text-signal"
                    >
                      數值
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sheet.rows.map((row, rowIndex) => (
                    <tr key={row.item}>
                      <td className="w-14 border-b border-line px-3 py-3 text-text-dim">
                        {rowIndex + 1}
                      </td>
                      <td className="break-words border-b border-line px-3 py-3 text-text">
                        {row.item}
                      </td>
                      <td className="w-28 whitespace-nowrap border-b border-line px-3 py-3 text-right font-semibold text-text">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14">
        <EmailCapture />
        <div className="border-t border-line pt-4">
          <a
            href="https://axionfit.gumroad.com/l/12week?utm_source=convenience_store"
            className="text-sm text-signal transition-colors hover:text-signal-hover"
          >
            想照著吃、照著追蹤？12 週減脂計畫表 US$15 →
          </a>
        </div>
      </div>
    </article>
  );
}
