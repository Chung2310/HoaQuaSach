'use client';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { save, uploadImage } from '@/lib/api';
import { useUser } from '@/lib/session';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { NewsArticle } from '@/lib/types';
import { useState } from 'react';
import { translateToVietnamese } from '@/ai/flows/translate-to-vietnamese';
import { Languages } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(5, 'Tiêu đề phải có ít nhất 5 ký tự.'),
  content: z.string().min(20, 'Nội dung phải có ít nhất 20 ký tự.'),
  image: z.any(),
});

interface NewsFormProps {
  article?: NewsArticle | null;
  onFinished: () => void;
}

export function NewsForm({ article, onFinished }: NewsFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const { user, isUserLoading } = useUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: article?.title || '',
      content: article?.content || '',
      image: null,
    },
  });
  
  async function handleTranslate() {
    const content = form.getValues('content');
    if (!content) {
      toast({ title: 'Chưa có nội dung', description: 'Vui lòng nhập nội dung trước khi dịch.', variant: 'destructive' });
      return;
    }
    setIsTranslating(true);
    try {
      const result = await translateToVietnamese({ text: content });
      if (result.translatedText) {
        form.setValue('content', result.translatedText);
        toast({ title: 'Dịch thành công!', description: 'Nội dung đã được dịch sang tiếng Việt.' });
      }
    } catch (error) {
      toast({ title: 'Lỗi dịch', description: 'Không thể dịch văn bản. Vui lòng thử lại.', variant: 'destructive' });
    } finally {
      setIsTranslating(false);
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({ title: 'Chưa xác thực', description: 'Vui lòng đăng nhập để thực hiện thao tác này.', variant: 'destructive' });
      return;
    }
    setIsSubmitting(true);
    try {
      let imageUrl = article?.imageUrl || '';
      if (values.image && values.image.length > 0) {
        const file = values.image[0] as File;
        imageUrl = await uploadImage(file);
      } else if (!article) {
        toast({ title: 'Thiếu hình ảnh', description: 'Vui lòng chọn hình ảnh cho bài viết mới.', variant: 'destructive'});
        setIsSubmitting(false);
        return;
      }
      
      const articleData = {
        title: values.title,
        content: values.content,
        imageUrl,
        author: user?.displayName || user?.email || 'Admin',
      };

      if (article) {
        // Update existing article
        const articleRef = 'news/' + encodeURIComponent(article.id);
        await save(articleRef, 'PATCH', articleData);
        toast({ title: 'Thành công', description: 'Bài viết đã được cập nhật.' });
      } else {
        // Add new article
        await save('news', 'POST', articleData);
        toast({ title: 'Thành công', description: 'Bài viết mới đã được thêm.' });
      }
      onFinished();
    } catch (error) {
      console.error('Error submitting form: ', error);
      toast({ title: 'Có lỗi xảy ra', description: error instanceof Error ? error.message : 'Không thể lưu bài viết.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tiêu đề</FormLabel>
              <FormControl><Input placeholder="Lợi ích của việc ăn trái cây" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
                <div className="flex justify-between items-center">
                    <FormLabel>Nội dung</FormLabel>
                    <Button type="button" variant="ghost" size="sm" onClick={handleTranslate} disabled={isTranslating}>
                      <Languages className="mr-2 h-4 w-4" />
                      {isTranslating ? 'Đang dịch...' : 'Dịch sang tiếng Việt'}
                    </Button>
                </div>
              <FormControl><Textarea placeholder="Nội dung chi tiết của bài viết..." {...field} className="min-h-[200px]" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field: { onChange, value, ...rest } }) => (
            <FormItem>
              <FormLabel>Hình ảnh</FormLabel>
              <FormControl>
                <Input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => onChange(e.target.files)} {...rest} />
              </FormControl>
               {article?.imageUrl && !value && (
                <div className='mt-2 text-sm text-muted-foreground'>
                  <p>Hình ảnh hiện tại:</p>
                  <ImageWithFallback src={article.imageUrl} alt={article.title} width={80} height={80} className="h-20 w-20 rounded-md object-cover mt-1" />
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting || isUserLoading}>
            {isSubmitting ? 'Đang lưu...' : 'Lưu Bài viết'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
