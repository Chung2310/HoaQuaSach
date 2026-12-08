'use client';
import { save } from '@/lib/api';

import { useState, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import Link from 'next/link';
import * as XLSX from 'xlsx';

export default function ImportProductsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [importedCount, setImportedCount] = useState(0);

  const { toast } = useToast();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleImport = async () => {
    if (!file) {
      setError('Vui lòng chọn một tệp Excel và đảm bảo đã kết nối API.');
      return;
    }

    setIsImporting(true);
    setProgress(0);
    setImportedCount(0);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const buffer = event.target?.result;
        if (!buffer) {
          throw new Error('Không thể đọc nội dung tệp.');
        }

        const workbook = XLSX.read(buffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const productsToImport: any[] = XLSX.utils.sheet_to_json(worksheet);

        if (productsToImport.length === 0) {
            throw new Error('Tệp Excel không chứa sản phẩm nào để nhập.');
        }

        let currentImportedCount = 0;
        let skippedCount = 0;

        for (let i = 0; i < productsToImport.length; i++) {
          const product = productsToImport[i];
          const rawPrice = product['Giá'];
          const rawStock = product['Tồn kho'];
          const price = rawPrice === undefined || rawPrice === null || String(rawPrice).trim() === '' ? NaN : Number(rawPrice);
          const stock = rawStock === undefined || rawStock === null || String(rawStock).trim() === '' ? undefined : Number(rawStock);
          const name = String(product['Tên sản phẩm'] ?? '').trim();
          const category = String(product['Danh mục'] ?? '').trim();
          const description = String(product['Mô tả'] ?? '').trim();
          const imageUrl = String(product['URL Hình ảnh'] ?? '').trim();

          if (!name || !Number.isFinite(price) || price < 0 || !category || !description || !imageUrl || (stock !== undefined && (!Number.isFinite(stock) || stock < 0))) {
            skippedCount++;
            console.warn(`Bỏ qua sản phẩm ở dòng ${i + 2} do thiếu hoặc sai thông tin bắt buộc.`);
            setProgress(((i + 1) / productsToImport.length) * 100);
            continue;
          }

          const productData: { [key: string]: any } = { name, price, category, description, imageUrl };
          if (product['Đơn vị']) productData.unit = String(product['Đơn vị']).trim();
          if (stock !== undefined) productData.stock = stock;
          if (product['SKU']) productData.sku = String(product['SKU']).trim();
          if (product['Nguồn gốc']) productData.origin = String(product['Nguồn gốc']).trim();
          
          await save('products', 'POST', productData);
          
          currentImportedCount++;
          setImportedCount(currentImportedCount);
          setProgress(((i + 1) / productsToImport.length) * 100);
        }

        toast({
          title: skippedCount ? 'Đã hoàn tất nhập Excel' : 'Nhập thành công!',
          description: `Đã nhập ${currentImportedCount}/${productsToImport.length} sản phẩm${skippedCount ? `; bỏ qua ${skippedCount} dòng thiếu hoặc sai dữ liệu.` : '.'}`,
        });

      } catch (e: any) {
        setError(`Lỗi xử lý tệp: ${e.message}`);
        toast({
          title: 'Nhập thất bại',
          description: `Có lỗi xảy ra. Vui lòng kiểm tra lại tệp Excel và thử lại. Lỗi: ${e.message}`,
          variant: 'destructive',
        });
      } finally {
        setIsImporting(false);
      }
    };

    reader.onerror = () => {
      setError('Không thể đọc tệp.');
      setIsImporting(false);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Nhập sản phẩm từ Excel</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Tải lên tệp Excel</CardTitle>
            <CardDescription>Chọn tệp .xlsx hoặc .xls chứa danh sách sản phẩm của bạn.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="excel-file" className="text-sm font-medium">Tệp sản phẩm</label>
              <Input id="excel-file" type="file" accept=".xlsx, .xls" onChange={handleFileChange} disabled={isImporting} suppressHydrationWarning={true} />
            </div>
            <Button onClick={handleImport} disabled={!file || isImporting} className="w-full" suppressHydrationWarning={true}>
              {isImporting ? 'Đang nhập...' : 'Bắt đầu Nhập'}
            </Button>
            {isImporting && (
              <div className="space-y-2 pt-2">
                <Progress value={progress} />
                <p className="text-sm text-center text-muted-foreground">Đã nhập {importedCount} sản phẩm...</p>
              </div>
            )}
             {error && (
                <p className="text-sm font-medium text-destructive">{error}</p>
            )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
           <CardHeader>
            <CardTitle>Hướng dẫn định dạng tệp Excel</CardTitle>
            <CardDescription>
                Tệp của bạn phải có dòng đầu tiên là tiêu đề của các cột. Các cột phải khớp với tên dưới đây.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Các cột bắt buộc và tùy chọn:</AlertTitle>
              <AlertDescription asChild>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-xs">
                    <li><code className="font-mono">Tên sản phẩm</code> (Bắt buộc)</li>
                    <li><code className="font-mono">Giá</code> (Bắt buộc)</li>
                    <li><code className="font-mono">Danh mục</code> (Bắt buộc)</li>
                    <li><code className="font-mono">Mô tả</code> (Bắt buộc)</li>
                    <li><code className="font-mono">URL Hình ảnh</code> (Bắt buộc)</li>
                    <li><code className="font-mono">Đơn vị</code> (Tùy chọn, vd: kg, quả, bó)</li>
                    <li><code className="font-mono">Tồn kho</code> (Tùy chọn)</li>
                     <li><code className="font-mono">SKU</code> (Tùy chọn)</li>
                     <li><code className="font-mono">Nguồn gốc</code> (Tùy chọn)</li>
                </ul>
              </AlertDescription>
            </Alert>
            <h4 className="font-semibold text-sm mt-6 mb-2">Lưu ý</h4>
            <p className="text-xs text-muted-foreground">
              - Dòng đầu tiên của file Excel sẽ được coi là dòng tiêu đề và sẽ không được nhập.
              <br/>
              - Các sản phẩm thiếu thông tin ở các cột bắt buộc sẽ bị bỏ qua.
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="text-center">
        <Button variant="outline" asChild suppressHydrationWarning={true}>
          <Link href="/admin/products">Quay lại danh sách sản phẩm</Link>
        </Button>
      </div>
    </div>
  );
}
