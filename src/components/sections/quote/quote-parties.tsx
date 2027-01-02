import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supplierConfig } from "@/config/supplier";

// 공급자(보내는 쪽)와 클라이언트(받는 쪽)를 보여줍니다.
export function QuoteParties({ clientName }: { clientName: string }) {
  const supplierRows = [
    { label: "상호", value: supplierConfig.companyName },
    { label: "사업자등록번호", value: supplierConfig.businessNumber },
    { label: "대표자", value: supplierConfig.representative },
    { label: "주소", value: supplierConfig.address },
    { label: "연락처", value: supplierConfig.contact },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section aria-labelledby="quote-supplier-title">
        <Card className="h-full shadow-sm">
          <CardHeader>
            <CardTitle>
              <h2 id="quote-supplier-title">공급자</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
              {supplierRows.map((row) => (
                <div key={row.label} className="contents">
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="quote-client-title">
        <Card className="h-full shadow-sm">
          <CardHeader>
            <CardTitle>
              <h2 id="quote-client-title">클라이언트</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">{clientName}</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
