'use client';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { getStorage, deleteObject, ref } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { NewsForm } from '@/components/admin/news-form';
import { NewsTable } from '@/components/admin/news-table';
import { PlusCircle } from 'lucide-react';
import type { NewsArticle } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function ManageNewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [articleToDelete, setArticleToDelete] = useState<NewsArticle | null>(null);
  const firestore = useFirestore();
  const storage = getStorage();

  const { toast } = useToast();
  
  const newsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'news'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  useEffect(() => {
    if (!newsQuery) return;
    const unsubscribe = onSnapshot(newsQuery, (snapshot) => {
      const articles = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() // Convert Firestore Timestamp to Date
      } as NewsArticle));
      setNews(articles);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [newsQuery]);

  const handleEdit = (article: NewsArticle) => {
    setSelectedArticle(article);
    setIsFormOpen(true);
  };

  const handleDelete = async () => {
    if (!articleToDelete || !firestore) return;

    try {
      await deleteDoc(doc(firestore, 'news', articleToDelete.id));

      // Delete image from Storage only if it's a Firebase Storage URL
      if (articleToDelete.imageUrl && articleToDelete.imageUrl.includes('firebasestorage.googleapis.com')) {
        const imageRef = ref(storage, articleToDelete.imageUrl);
        await deleteObject(imageRef).catch(err => {
            // It's okay if the object doesn't exist, but log other errors.
            if(err.code !== 'storage/object-not-found') {
                console.warn('Could not delete image from storage:', err);
            }
        });
      }

      toast({ title: 'Thành công', description: 'Bài viết đã được xóa.' });
    } catch (error) {
      console.error('Error deleting article:', error);
      toast({ title: 'Lỗi', description: 'Không thể xóa bài viết.', variant: 'destructive' });
    } finally {
        setArticleToDelete(null);
    }
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setSelectedArticle(null);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Quản lý Tin tức</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedArticle(null)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Thêm Tin tức
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[725px]">
            <DialogHeader>
              <DialogTitle>{selectedArticle ? 'Chỉnh sửa Tin tức' : 'Thêm Tin tức mới'}</DialogTitle>
            </DialogHeader>
            <NewsForm article={selectedArticle} onFinished={closeForm} />
          </DialogContent>
        </Dialog>
      </div>
      <NewsTable
        articles={news}
        onEdit={handleEdit}
        onDelete={(article) => setArticleToDelete(article)}
        loading={loading}
      />
       <AlertDialog open={!!articleToDelete} onOpenChange={() => setArticleToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể được hoàn tác. Thao tác này sẽ xóa vĩnh viễn bài viết
              "{articleToDelete?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
