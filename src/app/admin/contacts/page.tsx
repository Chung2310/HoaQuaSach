'use client';
import { useResource } from '@/lib/api';


import type { Contact } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function ViewContactsPage() {
  const {data: contacts, loading} = useResource<Contact[]>('contacts', []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Hòm thư Liên hệ</h1>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Ngày gửi</TableHead>
              <TableHead className="w-[250px]">Tên</TableHead>
              <TableHead className="w-[250px]">Email</TableHead>
              <TableHead>Nội dung</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-6 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-48" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-full" /></TableCell>
                </TableRow>
              ))
            ) : contacts.length > 0 ? (
              contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell>
                    {contact.createdAt ? format(new Date(contact.createdAt as any), 'PPP, p', { locale: vi }) : '...'}
                  </TableCell>
                  <TableCell className="font-medium">{contact.name}</TableCell>
                  <TableCell><a className="text-primary hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></TableCell>
                  <TableCell className="max-w-md truncate" title={contact.message}>{contact.message}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  Không có liên hệ nào.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
