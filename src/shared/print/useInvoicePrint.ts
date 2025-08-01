import { useCallback } from "react";
import type { PrintDataType } from "./types";

export const useInvoicePrint = () => {
  const formatJapaneseDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
  };

  const generateInvoiceHTML = (data: PrintDataType): string => {
    const formatItemDate = (dateStr?: string): string => {
      if (!dateStr) {
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        const day = currentDate.getDate();
        return `${year}/${month.toString().padStart(2, "0")}/${day.toString().padStart(2, "0")}`;
      }
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      return `${year}/${month.toString().padStart(2, "0")}/${day.toString().padStart(2, "0")}`;
    };

    const itemsHtml = data.items
      .map((item, index) => {
        const currentItemDate = formatItemDate(item.date);
        const previousItem = index > 0 ? data.items[index - 1] : null;
        const previousItemDate = previousItem
          ? formatItemDate(previousItem.date)
          : null;

        const showDate = !previousItem || currentItemDate !== previousItemDate;

        return `
      <tr>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; text-align: center;">${showDate ? currentItemDate : ""}</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; text-align: center;">${item.productCode}</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">${item.productName}</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; text-align: center;">${item.quantity.toLocaleString()}</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; text-align: center;">L</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; text-align: right;">${item.unitPrice.toLocaleString()}</td>
        <td style="padding: 6px 4px; font-size: 12px; text-align: right;">${item.amount.toLocaleString()}</td>
      </tr>
    `;
      })
      .join("");

    const emptyRows = Math.max(0, 28 - data.items.length);
    const emptyRowsHtml = Array(emptyRows)
      .fill(
        `
      <tr>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px;">&nbsp;</td>
        <td style="padding: 6px 4px; font-size: 12px;">&nbsp;</td>
      </tr>
    `
      )
      .join("");

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>請求書</title>
          <style>
            @page {
              size: A4;
              margin: 0;
            }
            body {
              margin: 15mm;
              padding: 0;
              font-family: "MS Gothic", monospace;
              font-size: 10px;
              line-height: 1.2;
              color: black;
              background: white;
            }
            table {
              border-collapse: collapse;
              width: 100%;
            }

          </style>
        </head>
        <body>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
            <div style="flex: 1;">
              <div style="font-size: 14px; margin-bottom: 2px;">お客様コード No.000100</div>
              <div style="font-size: 14px; margin-bottom: 2px;">〒940-2127</div>
              <div style="font-size: 14px; margin-bottom: 40px;">新潟県長岡市新産2-11-11</div>
              
              <div style="position: relative; margin-bottom: 15px; height: 20px;">
                <div style="position: absolute; font-size: 16px; font-weight: bold; white-space: nowrap;">株式会社ホクショク（醤油部門）様</div>
              </div>
              <div style="font-size: 14px; margin-bottom: 2px;">TEL 0258-46-5155 FAX 0258-46-4918</div>
            </div>

            <div style="text-align: center; margin: 0 15px;">
              <div style="display: inline-block;">
                <div style="border: 2px solid #000000; font-size: 24px; font-weight: bold; color: #ffffff !important; background-color: #000000 !important; padding: 10px 30px; text-align: center; -webkit-print-color-adjust: exact;">
                  請 求 書
                </div>
                <div style="font-size: 14px; text-align: center; margin-top: 3px;">
                  (${new Date(data.date).getFullYear()}年 ${new Date(data.date).getMonth() + 1}月 ${new Date(data.date).getDate()}日 締切分)
                </div>
              </div>
            </div>
            
            <div style="text-align: right; font-size: 12px; flex: 1;">
              <div style="margin-bottom: 2px; padding-left: 15px; font-size: 14px;">発行日 ${formatJapaneseDate(data.date)}　　Page 1</div>
              <div style="margin-bottom: 15px;"></div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 15px; font-size: 14px;">新 潟 県 醤 油 協 業 組 合</div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 15px;">〒940-1131</div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 20px;">新潟県長岡市十日町1901番地1</div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 20px;">TEL 0258-22-2106 FAX 0258-22-2108</div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 20px;">取引銀行 第四北越銀行 長岡本店営業部</div>
              <div style="margin-bottom: 2px; text-align: left; padding-left: 120px;">(普通) 2174340</div>
              <div style="margin-bottom: 10px; text-align: left; padding-left: 20px;">登録番号 T7110005011371</div>
            </div>
          </div>

          <div style="font-size: 12px; margin-bottom: 4px; text-align: left;">　毎度ありがとうございます。下記の通りご請求申し上げます。</div>
          
          <table style="width: 100%; border: 1px solid black; font-size: 12px; margin-bottom: 15px;">
            <thead>
              <tr style="background-color: black !important; color: white !important; -webkit-print-color-adjust: exact;">
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 14%;">前月請求額</th>
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 14%;">入金額</th>
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 14%;">調整額</th>
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 14%;">繰越残高額</th>
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 14%;">売上額</th>
                <th style="border-right: 1px solid white; padding: 4px 2px; font-size: 10px; background-color: black !important; color: white !important; text-align: center; width: 15%;">消費税額等</th>
                <th style="padding: 4px 2px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 15%;">今回請求額</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid black;">
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right;"></td>
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right;"></td>
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right;"></td>
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right;"></td>
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right; font-weight: bold;">${data.subtotal.toLocaleString()}</td>
                <td style="border-right: 1px solid black; padding: 4px 2px; text-align: right; font-weight: bold;">${data.taxAmount.toLocaleString()}</td>
                <td style="padding: 4px 2px; text-align: right; font-weight: bold;">${data.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <table style="width: 100%; border: 1px solid black; font-size: 12px; margin-bottom: 10px;">
            <thead>
              <tr style="background-color: black !important; color: white !important; -webkit-print-color-adjust: exact;">
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">年月日</th>
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 12%;">伝票No.</th>
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 40%;">商品名</th>
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">数量</th>
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 8%;">単位</th>
                <th style="border-right: 1px solid white; padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">単価</th>
                <th style="padding: 6px 4px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">金額</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
              ${emptyRowsHtml}
            </tbody>
          </table>
        </body>
      </html>
    `;
  };

  const printInvoice = useCallback((data: PrintDataType) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      throw new Error("ポップアップウィンドウを開けませんでした");
    }

    const htmlContent = generateInvoiceHTML(data);
    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  }, []);

  return {
    printInvoice,
  };
};
