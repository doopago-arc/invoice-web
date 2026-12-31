"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type LoginErrors = { email?: string; password?: string };

// "글자@글자.글자" 모양인지 확인합니다.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력값을 검사해 문제가 있는 칸의 안내 문구를 돌려줍니다.
function validate(email: string, password: string) {
  const errors: LoginErrors = {};

  if (!email) {
    errors.email = "이메일을 입력해 주세요.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "이메일 형식이 올바르지 않습니다.";
  }

  if (!password) {
    errors.password = "비밀번호를 입력해 주세요.";
  }

  return errors;
}

export function LoginForm() {
  const [errors, setErrors] = useState<LoginErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  // useId: 화면에서 겹치지 않는 id를 만들어 줍니다.
  const emailId = useId();
  const passwordId = useId();
  const emailErrorId = useId();
  const passwordErrorId = useId();

  // 다른 페이지로 이동해도 이 화면은 남아 있으므로, 떠날 때 입력값(비밀번호)을 지웁니다.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      form?.reset();
      setErrors({});
    };
  }, []);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // 브라우저가 페이지를 새로고침하지 않게 막습니다.
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password"));

    const nextErrors = validate(email, password);
    setErrors(nextErrors);

    // 문제가 있으면 첫 번째 문제 칸으로 커서를 옮기고 멈춥니다.
    const firstInvalid = nextErrors.email
      ? "email"
      : nextErrors.password
        ? "password"
        : null;
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLInputElement).focus();
      return;
    }

    // TODO: 실제 인증을 연결하는 자리입니다.
    toast.info("아직 인증이 연결되지 않았습니다.");
  }

  return (
    // w-full max-w-sm: 좁은 화면에서는 꽉 차고, 넓은 화면에서는 일정 폭에서 멈춥니다.
    <Card className="w-full max-w-sm [--card-spacing:--spacing(6)]">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          <h1>로그인</h1>
        </CardTitle>
        <CardDescription>이메일과 비밀번호를 입력해 주세요.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* method="post": JavaScript가 준비되기 전에 눌러도 비밀번호가 주소창에 남지 않습니다. */}
        <form ref={formRef} method="post" noValidate onSubmit={handleSubmit}>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor={emailId}>이메일</FieldLabel>
              <Input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                className="h-10"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? emailErrorId : undefined}
              />
              <FieldError id={emailErrorId}>{errors.email}</FieldError>
            </Field>
            <Field data-invalid={Boolean(errors.password)}>
              <FieldLabel htmlFor={passwordId}>비밀번호</FieldLabel>
              <Input
                id={passwordId}
                name="password"
                type="password"
                autoComplete="current-password"
                className="h-10"
                required
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? passwordErrorId : undefined}
              />
              <FieldError id={passwordErrorId}>{errors.password}</FieldError>
            </Field>
            <Field>
              <Button type="submit" size="lg" className="h-10">
                로그인
              </Button>
              <FieldDescription className="text-center">
                계정이 없으신가요?{" "}
                <Link href="/signup" prefetch={false}>
                  회원가입
                </Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
