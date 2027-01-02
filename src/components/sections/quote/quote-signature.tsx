import { Card, CardContent } from "@/components/ui/card";
import { supplierConfig } from "@/config/supplier";

// 견적 확인 문구, 공급자 이름, 도장 자리입니다. 인쇄한 뒤 "(인)" 위에 도장을 찍습니다.
export function QuoteSignature() {
  return (
    <section aria-label="견적 확인">
      <Card className="shadow-sm">
        <CardContent className="flex flex-col items-center gap-3 text-center">
          <p className="text-base font-medium">위와 같이 견적합니다.</p>
          {/* 이름이 길면 "(인)"이 다음 줄로 넘어갑니다 */}
          <p className="flex flex-wrap items-center justify-center gap-x-3">
            <span className="font-semibold">{supplierConfig.companyName}</span>
            <span>대표 {supplierConfig.representative}</span>
            {/* 높이는 글자만큼만 두고, 도장이 이름을 가리지 않게 가로 자리만 둡니다 */}
            <span className="w-14 text-muted-foreground">(인)</span>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
