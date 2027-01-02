// 견적서 A4 PDF 문서입니다. 웹과 같은 값을 받아 그대로 보여주며 다시 계산하지 않습니다.
import "server-only";

import path from "node:path";

import {
  Document,
  Font,
  Page,
  renderToBuffer,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { supplierConfig, supplierRows } from "@/config/supplier";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import type { QuoteView } from "@/lib/quote/types";

const FONT_FOLDER = path.join(process.cwd(), "src/assets/fonts");

Font.register({
  family: "Pretendard",
  fonts: [
    { src: path.join(FONT_FOLDER, "Pretendard-Regular.ttf") },
    { src: path.join(FONT_FOLDER, "Pretendard-Bold.ttf"), fontWeight: "bold" },
  ],
});

// 띄어쓰기 없는 긴 글자는 칸을 넘치므로 글자 단위로 나눕니다. 붙임표는 넣지 않습니다.
Font.registerHyphenationCallback((word) =>
  word.length > 10
    ? Array.from(word, (letter) => ({ string: letter, hyphen: null }))
    : [word],
);

const styles = StyleSheet.create({
  page: {
    fontFamily: "Pretendard",
    fontSize: 10,
    color: "#171717",
    paddingTop: 40,
    paddingHorizontal: 40,
    paddingBottom: 56,
  },
  // 줄 간격은 본문에만 줍니다. 쪽 전체에 주면 쪽 번호의 위치가 어긋납니다.
  body: { fontSize: 10, lineHeight: 1.4 },
  bold: { fontWeight: "bold" },
  muted: { color: "#666666" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 16,
    marginBottom: 20,
  },
  headerTitle: { flex: 1 },
  title: { fontSize: 22, fontWeight: "bold", lineHeight: 1.2 },
  expired: { color: "#c10007", fontWeight: "bold" },
  parties: { flexDirection: "row", gap: 20, marginBottom: 20 },
  party: { flex: 1 },
  sectionTitle: { fontSize: 11, fontWeight: "bold", marginBottom: 6 },
  infoRow: { flexDirection: "row", gap: 8 },
  infoLabel: { width: 80, color: "#666666" },
  infoValue: { flex: 1 },
  row: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: "#d4d4d4",
  },
  tableHead: { fontWeight: "bold", borderBottomColor: "#171717" },
  nameCell: { flex: 1 },
  quantityCell: { width: 55, textAlign: "right" },
  priceCell: { width: 105, textAlign: "right" },
  amountCell: { width: 110, textAlign: "right" },
  summary: { marginTop: 12, marginLeft: "auto", width: 240 },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#171717",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 4,
    paddingTop: 6,
  },
  note: { marginTop: 20 },
  signature: { marginTop: 32, alignItems: "center", gap: 10 },
  signatureNames: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  stamp: { width: 48, color: "#666666" },
  pageNumber: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 9,
    color: "#666666",
  },
});

function QuoteDocument({ quote }: { quote: QuoteView }) {
  return (
    <Document title="견적서" language="ko">
      <Page size="A4" style={styles.page}>
        <View style={styles.body}>
          <View style={styles.header}>
            <View style={styles.headerTitle}>
              {quote.isExpired && <Text style={styles.expired}>기간 만료</Text>}
              <Text style={styles.title}>견적서</Text>
              <Text style={styles.muted}>{quote.quoteNumber}</Text>
            </View>
            <View>
              <Text>발행일 {formatDate(quote.issueDate)}</Text>
              <Text>유효기간 {formatDate(quote.validUntil)}</Text>
            </View>
          </View>

          <View style={styles.parties}>
            <View style={styles.party}>
              <Text style={styles.sectionTitle}>공급자</Text>
              {supplierRows.map((row) => (
                <View key={row.label} style={styles.infoRow}>
                  <Text style={styles.infoLabel}>{row.label}</Text>
                  <Text style={styles.infoValue}>{row.value}</Text>
                </View>
              ))}
            </View>
            <View style={styles.party}>
              <Text style={styles.sectionTitle}>클라이언트</Text>
              <Text style={styles.bold}>{quote.clientName}</Text>
            </View>
          </View>

          <View>
            <Text style={styles.sectionTitle}>견적 항목</Text>
            {/* fixed: 표가 다음 쪽으로 이어지면 머리글을 다시 보여줍니다 */}
            <View style={[styles.row, styles.tableHead]} fixed>
              <Text style={styles.nameCell}>항목</Text>
              <Text style={styles.quantityCell}>수량</Text>
              <Text style={styles.priceCell}>단가</Text>
              <Text style={styles.amountCell}>금액</Text>
            </View>
            {quote.items.map((item) => (
              // wrap={false}: 한 행이 두 쪽으로 잘리지 않게 합니다
              <View key={item.id} style={styles.row} wrap={false}>
                <Text style={styles.nameCell}>{item.name}</Text>
                <Text style={styles.quantityCell}>
                  {formatNumber(item.quantity)}
                </Text>
                <Text style={styles.priceCell}>
                  {formatCurrency(item.unitPrice)}
                </Text>
                <Text style={styles.amountCell}>
                  {formatCurrency(item.amount)}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.summary} wrap={false}>
            <View style={styles.summaryRow}>
              <Text style={styles.muted}>공급가액</Text>
              <Text>{formatCurrency(quote.supplyAmount)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.muted}>부가세</Text>
              <Text>{formatCurrency(quote.vat)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text>합계</Text>
              <Text>{formatCurrency(quote.total)}</Text>
            </View>
          </View>

          {quote.note && (
            <View style={styles.note}>
              <Text style={styles.sectionTitle} minPresenceAhead={30}>
                비고
              </Text>
              <Text>{quote.note}</Text>
            </View>
          )}

          <View style={styles.signature} wrap={false}>
            <Text>위와 같이 견적합니다.</Text>
            <View style={styles.signatureNames}>
              <Text style={styles.bold}>{supplierConfig.companyName}</Text>
              <Text>대표 {supplierConfig.representative}</Text>
              <Text style={styles.stamp}>(인)</Text>
            </View>
          </View>
        </View>

        <Text
          fixed
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) =>
            `${pageNumber} / ${totalPages}`
          }
        />
      </Page>
    </Document>
  );
}

export function renderQuotePdf(quote: QuoteView) {
  return renderToBuffer(<QuoteDocument quote={quote} />);
}
