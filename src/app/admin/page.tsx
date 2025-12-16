import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>欢迎回来，管理员</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            这里是后台仪表盘，你可以在左侧导航中快速进入站点管理与媒体库。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}


