import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSiteAction } from "@/app/actions/sites";

export default async function AdminSitesPage() {
  const sites = await prisma.site.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-semibold">站点管理</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 px-3 py-2 text-sm md:px-4">
              <span className="md:inline">新建站点</span>
              <span className="inline md:hidden text-lg leading-none">＋</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>新建站点</DialogTitle>
            </DialogHeader>
            <form action={createSiteAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">名称</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  name="slug"
                  required
                  placeholder="仅小写字母、数字和中划线"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="domain">域名（可选）</Label>
                <Input id="domain" name="domain" placeholder="例如: example.com" />
              </div>
              {/* 简化：当前不展示后端错误信息，如需可配合 useFormState 扩展 */}
              <DialogFooter>
                <Button type="submit">创建</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Domain</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sites.map((site) => (
              <TableRow key={site.id}>
                <TableCell>{site.name}</TableCell>
                <TableCell>{site.slug}</TableCell>
                <TableCell>{site.domain ?? "-"}</TableCell>
                <TableCell>
                  {site.createdAt instanceof Date
                    ? site.createdAt.toISOString().slice(0, 10)
                    : String(site.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}


