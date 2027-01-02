// 견적서를 보내는 공급자 정보를 한곳에서 관리합니다.
// 아래 값은 모두 임시입니다. 배포 전에 실제 값으로 바꿉니다(Task 017).
// 화면과 PDF에 보여줄 범위는 로드맵의 결정 1번에서 정합니다.
export const supplierConfig = {
  companyName: "(임시) 상호",
  businessNumber: "(임시) 000-00-00000",
  representative: "(임시) 대표자",
  address: "(임시) 주소",
  contact: "(임시) 연락처",
};

// 웹과 PDF가 같은 항목을 같은 순서로 보여주도록 한곳에 둡니다.
export const supplierRows = [
  { label: "상호", value: supplierConfig.companyName },
  { label: "사업자등록번호", value: supplierConfig.businessNumber },
  { label: "대표자", value: supplierConfig.representative },
  { label: "주소", value: supplierConfig.address },
  { label: "연락처", value: supplierConfig.contact },
];
