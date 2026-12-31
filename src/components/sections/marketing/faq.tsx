import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "사이트 이름과 메뉴는 어디서 바꾸나요?",
    a: "src/config/site.ts 파일에서 바꿉니다.",
  },
  {
    q: "필요 없는 대시보드는 지워도 되나요?",
    a: "네. app/dashboard 폴더와 관련 메뉴, 첫 화면의 대시보드 링크를 함께 지우세요. 자세한 방법은 README.md에 있습니다.",
  },
  {
    q: "로그인 기능이 있나요?",
    a: "로그인 화면만 있고 실제 인증은 없습니다. 대시보드는 누구나 열 수 있으므로 실제 데이터를 넣기 전에 인증을 추가하세요.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-2xl py-12">
      <h2 className="mb-4 text-center text-2xl font-semibold">
        자주 묻는 질문
      </h2>
      <Accordion>
        {faqs.map((faq) => (
          <AccordionItem key={faq.q} value={faq.q}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
