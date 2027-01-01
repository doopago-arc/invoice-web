// 없는 견적서와 미발행 견적서는 존재 여부가 드러나지 않도록 같은 문구를 씁니다.
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">견적서를 확인할 수 없습니다.</h1>
      <p className="text-muted-foreground">링크를 보낸 분에게 문의해 주세요.</p>
    </main>
  );
}
