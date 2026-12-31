import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { stats } from "@/lib/demo-data";
import { formatCurrency, formatNumber } from "@/lib/format";

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-2xl">
              {stat.kind === "currency" ? formatCurrency(stat.value) : formatNumber(stat.value)}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
