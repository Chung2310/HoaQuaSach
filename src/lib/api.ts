'use client';

import { useEffect, useState } from 'react';
import { toast } from '@/hooks/use-toast';

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch('/api/' + path, {
    ...options, cache: 'no-store',
    headers: { 'X-Shop-Request': '1', ...options.headers },
  });
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || 'Không thể tải dữ liệu (' + response.status + ').');
  if (response.status === 204) return undefined as T;
  return JSON.parse(await response.text(), (key, value) => key === 'createdAt' && typeof value === 'string' ? new Date(value) : value);
}

export async function save(path: string, method: 'POST' | 'PATCH' | 'DELETE', data?: unknown) {
  const result = await request(path, { method, headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
  window.dispatchEvent(new Event('shop-data-change'));
  return result;
}

export async function uploadImage(file: File) {
  const image = await request<{url:string}>('images', {method:'POST', headers:{'Content-Type':file.type}, body:file});
  return image.url;
}

export function useResource<T>(path: string, initial: T) {
  const [result, setResult] = useState<{path:string,data:T} | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!path) return;
    let revision = 0;
    let failed = false;
    const refresh = async () => {
      const current = ++revision;
      try {
        const result = await request<T>(path);
        if (current === revision) { setResult({path, data:result}); failed = false; }
      } catch (error) {
        if (current === revision && !failed) {
          toast({title:'Không thể tải dữ liệu', description: String(error), variant:'destructive'});
          failed = true;
        }
      } finally {
        if (current === revision) setLoading(false);
      }
    };
    setLoading(true);
    refresh();
    const timer = window.setInterval(refresh, 30000);
    window.addEventListener('shop-data-change',refresh);
    return () => { revision++; clearInterval(timer); window.removeEventListener('shop-data-change',refresh); };
  }, [path]);
  return {data: result?.path === path ? result.data : initial, loading: Boolean(path) && loading};
}
