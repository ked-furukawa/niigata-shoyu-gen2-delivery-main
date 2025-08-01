import { useCallback } from "react";
import type { PrintDataType } from "./types";

export const useDeliveryNotePrint = () => {
  const formatJapaneseDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
  };

  const generateDeliveryNoteHTML = (data: PrintDataType): string => {
    const itemsHtml = data.items
      .map(
        (item) => `
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: center;">${item.productCode}</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">${item.productName}</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: right;">${item.quantity.toLocaleString()}</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: center;">L</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: center;">1</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: right;">${item.unitPrice.toLocaleString()}</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; text-align: right;">${item.amount.toLocaleString()}</td>
        <td style="padding: 4px 6px; font-size: 12px;"></td>
      </tr>
    `
      )
      .join("");

    const emptyRows = Math.max(0, 5 - data.items.length);
    const emptyRowsHtml = Array(emptyRows)
      .fill(
        `
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px;">&nbsp;</td>
        <td style="padding: 4px 6px; font-size: 12px;">&nbsp;</td>
      </tr>
    `
      )
      .join("");

    const remarksRowHtml = `
      <tr style="border-bottom: 1px solid black; border-top: 2px solid black;">
        <td rowspan="3" style="border-right: 1px solid black; padding: 6px 4px; font-size: 12px; font-weight: bold; vertical-align: top;">備考</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center;">外税8%対象</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; font-weight: bold;">合計</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right; font-weight: bold;">${data.subtotal.toLocaleString()}</td>
        <td style="padding: 2px 4px; font-size: 12px;"></td>
      </tr>
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right; font-weight: bold;">計</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right;">${data.subtotal.toLocaleString()}</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; font-weight: bold;">消費税</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right; font-weight: bold;">${data.taxAmount.toLocaleString()}</td>
        <td style="padding: 2px 4px; font-size: 12px;"></td>
      </tr>
      <tr style="border-bottom: 1px solid black;">
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right; font-weight: bold;">税</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right;">${data.taxAmount.toLocaleString()}</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px;"></td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: center; font-weight: bold;">伝票合計</td>
        <td style="border-right: 1px solid black; padding: 2px 4px; font-size: 12px; text-align: right; font-weight: bold;">${data.total.toLocaleString()}</td>
        <td style="padding: 2px 4px; font-size: 12px;"></td>
      </tr>
    `;

    const sectionHtml = (title: string) => `
      <div style="height: 47%; margin-bottom: 6px; padding: 2px 0;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
          <div style="flex: 1;">
            <div style="font-size: 14px; margin-bottom: 2px;">お客様コード: No.000100</div>
            <div style="font-size: 14px; margin-bottom: 2px;">〒940-2127</div>
            <div style="font-size: 14px; margin-bottom: 35px">新潟県長岡市新産2-11-11</div>
            <div style="font-size: 16px; margin-bottom: 8px;">${data.customerName}様</div>
            <div style="font-size: 14px; margin-bottom: 15px; white-space: nowrap;">TEL 0258-46-5155　FAX 0258-46-4918</div>
            <div style="font-size: 14px; position: relative; overflow: visible;">【お届け先】新潟県各販売店<span style="position: absolute; left: 390px;">様</span></div>
          </div>
          <div style="text-align: center; margin: 0 15px;">
            <div style="display: inline-block;">
              <div style="border: 2px solid #000000; font-size: 24px; font-weight: bold; color: #ffffff !important; background-color: #000000 !important; padding: 10px 30px; text-align: center; -webkit-print-color-adjust: exact;">
                ${title}
              </div>
              <div style="font-size: 14px; text-align: center; margin-top: 3px;">
                  (出荷日: ${formatJapaneseDate(data.date)})
                </div>
            </div>
          </div>
          <div style="text-align: right; font-size: 14px; flex: 1;">
            <div style="margin-bottom: 2px;">発行日 ${formatJapaneseDate(data.date)}</div>
            <div style="margin-bottom: 15px;">No.${data.slipNo}</div>
            <div style="margin-bottom: 2px; text-align: left; padding-left: 30px; font-size: 16px;">新潟県醤油醸造業組合</div>
            <div style="margin-bottom: 2px; text-align: left; padding-left: 30px;">〒940-1131</div>
            <div style="margin-bottom: 2px; text-align: left; padding-left: 45px;">新潟県長岡市十日町1901番地1</div>
            <div style="margin-bottom: 2px; text-align: left; padding-left: 45px;">TEL 0258-22-2106</div>
            <div style="margin-bottom: 4px; text-align: left; padding-left: 45px;">FAX 0258-22-2108</div>
            <div style="display: flex; justify-content: flex-end; margin-top: 10px; margin-bottom: 8px;">
              <div style="border: 1px solid black; width: 100px; height: 40px; display: flex;">
                <div style="width: 50px; height: 100%;"></div>
                <div style="width: 50px; height: 100%; border-left: 1px solid black; display: flex; align-items: center; justify-content: center;">
                  <span style="font-size: 12px;">営業</span>
                </div>
              </div>
              </div>
            </div>
        </div>
        <div style="font-size: 12px; margin-bottom: 4px; text-align: center;">毎度ありがとうございます。下記の通り納品致しますので御査収のほどよろしくお願い申し上げます。</div>
        <table style="width: 100%; border-collapse: collapse; border: 1px solid black;">
          <thead>
            <tr style="border-bottom: 1px solid black; background-color: black !important; color: white !important; -webkit-print-color-adjust: exact;">
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">コード</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 28%;">商品名</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">数量</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 6%;">単位</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 6%;">入数</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">単価</th>
              <th style="border-right: 1px solid black; padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">金額</th>
              <th style="padding: 4px 6px; font-size: 12px; background-color: black !important; color: white !important; text-align: center; width: 10%;">摘要</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            ${emptyRowsHtml}
            ${remarksRowHtml}
          </tbody>
        </table>
      </div>
    `;

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>納品書/控え</title>
          <style>
            @page {
              size: A4;
              margin: 0;
            }
            body {
              margin: 15mm;
              padding: 0;
              font-family: Arial, sans-serif;
              font-size: 12px;
              line-height: 1.3;
              color: black;
              background: white;
            }
            table {
              border-collapse: collapse;
              width: 100%;
            }
            th, td {
              padding: 4px 6px;
              font-size: 12px;
              line-height: 1.3;
            }
          </style>
        </head>
        <body>
          ${sectionHtml("納 品 書")}
          <div style="border-top: 1px dashed black; margin: 30px 0;"></div>
          ${sectionHtml("納 品 書 (控)")}
        </body>
      </html>
    `;
  };

  const printDeliveryNote = useCallback((data: PrintDataType) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      throw new Error("ポップアップウィンドウを開けませんでした");
    }

    const htmlContent = generateDeliveryNoteHTML(data);
    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  }, []);

  return {
    printDeliveryNote,
  };
};
