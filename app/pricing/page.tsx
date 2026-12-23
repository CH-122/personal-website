import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "个人肖像",
    price: "¥1,200",
    unit: "/ 组",
    description: "适合个人写真、头像或职业形象照。",
    features: ["1 小时拍摄", "1 个场景", "精修 10 张", "原片全送", "1 周内交付"],
  },
  {
    name: "活动记录",
    price: "¥3,800",
    unit: "/ 场",
    description: "小型聚会、展览开幕、品牌活动跟拍。",
    features: ["3 小时拍摄", "现场快修 3 张", "精修 30 张", "原片全送", "3 周内交付"],
  },
  {
    name: "旅行随拍",
    price: "¥5,500",
    unit: "/ 天",
    description: "城市漫游、户外徒步、旅拍定制。",
    features: ["全天 8 小时", "多场景切换", "精修 50 张", "原片全送", "4 周内交付"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <header className="mb-12 text-center">
        <h1 className="font-serif text-4xl font-medium">价格</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          价格表放在独立页面，结构清晰，便于你根据实际套餐随时修改。
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-serif">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4 flex items-baseline">
                <span className="font-serif text-3xl font-medium">{plan.price}</span>
                <span className="ml-1 text-sm text-muted-foreground">{plan.unit}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <div className="p-6 pt-0">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/contact">预约</Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
