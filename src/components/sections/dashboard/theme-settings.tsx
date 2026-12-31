"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useIsClient } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const options = [
  { value: "light", label: "라이트", icon: Sun },
  { value: "dark", label: "다크", icon: Moon },
  { value: "system", label: "시스템", icon: Monitor },
];

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  // 저장된 테마는 브라우저만 알기 때문에, 브라우저에서 그릴 때부터 선택 표시를 합니다.
  const isClient = useIsClient();

  return (
    <Card>
      <CardHeader>
        <CardTitle>테마</CardTitle>
        <CardDescription>선택한 테마는 이 브라우저에 저장됩니다.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {options.map(({ value, label, icon: Icon }) => {
          const selected = isClient && theme === value;
          return (
            <Button
              key={value}
              variant={selected ? "default" : "outline"}
              aria-pressed={selected}
              onClick={() => setTheme(value)}
            >
              <Icon /> {label}
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}
