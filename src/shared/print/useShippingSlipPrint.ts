import { useCallback } from "react";
import type { PrintDataType } from "./types";

export const useShippingSlipPrint = () => {
  const formatJapaneseDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
  };

  const generateShippingSlipHTML = (data: PrintDataType): string => {
    const itemsHtml = data.items
      .map(
        (item) => `
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center;">${item.productCode}</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;">${item.productName}</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right;">${item.quantity.toLocaleString()}</td>
        <td style="padding: 2px 4px; font-size: 12px; text-align: center;">L</td>
      </tr>
    `
      )
      .join("");

    const emptyRows = Math.max(0, 6 - data.items.length);
    const emptyRowsHtml = Array(emptyRows)
      .fill(
        `
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;">&nbsp;</td>
        <td style="padding: 2px 4px; font-size: 12px;">&nbsp;</td>
      </tr>
    `
      )
      .join("");

    const sectionHtml = (title: string) => `
      <div style="height: 47%; margin-bottom: 6px; padding: 2px 0;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
          <div style="flex: 1;"></div>
          <div style="font-size: 24px; font-weight: bold; border-bottom: 2px solid black; display: inline-block; padding-bottom: 4px; text-align: center;">
            ${title}
          </div>
          <div style="text-align: right; font-size: 14px; flex: 1;">
            <div style="margin-bottom: 2px;">発行日 ${formatJapaneseDate(data.date)}</div>
            <div style="margin-bottom: 10px;">No.${data.slipNo}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; border: 1px solid black; margin-bottom: 15px;">
          <tr style="border-bottom: 1px solid black;">
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; font-weight: bold; width: 12%;">出荷年月日</td>
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; width: 15%;">${formatJapaneseDate(data.date)}</td>
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; font-weight: bold; width: 12%;">到着予定日</td>
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; width: 15%;">　　　年　　月　　日</td>
            <td rowspan="3" style="padding: 0; font-size: 14px; font-weight: bold; text-align: center; width: 20%;">
              <div style="padding: 2px; border-bottom: 1px solid black; font-size: 12px;">受領印</div>
              <div style="height: 120px; padding: 2px;"></div>
            </td>
          </tr>
          <tr style="border-bottom: 1px solid black;">
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; font-weight: bold; vertical-align: top;">依頼主</td>
            <td colspan="3" style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; vertical-align: top; position: relative;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; padding-top: 4px;">
                <span>株式会社ホクショク（醤油部門）</span>
                <span style="padding-right: 50px;">様</span>
              </div>
              <div style="text-align: right; padding-top: 8px; padding-right: 50px; font-size: 12px;">TEL 0258-46-5155</div>
            </td>
          </tr>
          <tr>
            <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; font-weight: bold; vertical-align: top;">直送先</td>
            <td colspan="3" style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; vertical-align: top;">
              <div style="padding-top: 4px;">〒018-1401　秋田県大館市大子内字長根子北野白洲野高端32</div>
              <div style="padding-top: 12px; font-size: 14px;">${data.customerName}　　　　　　　　　　　　様</div>
              <div style="padding-top: 10px;">TEL 018-877-2558　FAX 018-877-2558</div>
            </td>
          </tr>
        </table>

        <table style="width: 100%; border-collapse: collapse; border: 1px solid black; margin-bottom: 15px;">
          <thead>
            <tr style="border-bottom: 1px solid black;">
              <th style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; width: 15%;">コード</th>
              <th style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; width: 55%;">品名・荷姿</th>
              <th style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; width: 15%;">数量</th>
              <th style="padding: 2px 4px; font-size: 12px; text-align: center; width: 15%;">単位</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            ${emptyRowsHtml}
          </tbody>
        </table>

        <div style="display: flex; justify-content: space-between;">
          <div style="padding: 8px; width: 45%;">
            <div style="font-size: 16px; text-align: center; margin-bottom: 4px;">新潟県醤油協業組合</div>
            <div style="font-size: 14px; text-align: center;">〒940-1131 新潟県長岡市十日町1901番地1</div>
            <div style="font-size: 14px; text-align: center;">TEL 0258-22-2106</div>
            <div style="font-size: 14px; text-align: center;">TEL 0258-22-2108</div>
          </div>
          <div style="width: 45%;">
            <div style="font-size: 14px; margin-bottom: 4px;">〇 コンテナNo.</div>
            <table style="width: 100%; border-collapse: collapse; border: 1px solid black;">
              <thead>
                <tr>
                  <th colspan="3" style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; font-size: 14px; font-weight: normal; width: 50%;">納品</th>
                  <th colspan="3" style="border-bottom: 1px solid black; padding: 4px; font-size: 14px; font-weight: normal; width: 50%;">引取</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-bottom: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                </tr>
                <tr>
                  <td style="border-right: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="border-right: 1px solid black; padding: 4px; height: 18px; width: 16.66%;"></td>
                  <td style="padding: 4px; height: 18px; width: 16.66%;"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>送り状/配送</title>
          <style>
            @page {
              size: A4;
              margin: 0;
            }
            body {
              margin: 15mm;
              padding: 0;
              font-family: Arial, sans-serif;
              font-size: 14px;
              line-height: 1.2;
              color: black;
              background: white;
            }
            table {
              border-collapse: collapse;
              width: 100%;
            }
            th, td {
              padding: 2px 4px;
              font-size: 14px;
              line-height: 1.2;
            }
          </style>
        </head>
        <body>
          ${sectionHtml("送 り 状")}
          <div style="border-top: 1px dashed black; margin: 30px 0;"></div>
          ${sectionHtml("配 送 確 認 書")}
        </body>
      </html>
    `;
  };

  const printShippingSlip = useCallback((data: PrintDataType) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      throw new Error("ポップアップウィンドウを開けませんでした");
    }

    const htmlContent = generateShippingSlipHTML(data);
    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  }, []);

  return {
    printShippingSlip,
  };
};
