import {
  getAudio,
  getFolders,
  getVideos,
  search,
  SortField,
  SortOrder,
  type AudioItem,
  type DocumentItem,
  type Folder,
  type ImageItem,
  type PaginationOptions,
  type SortOptions,
  type VideoItem,
} from '@thirteen-labs/react-native-mediastore';

import type { MediaCategory } from './MediaCategoryPills';

export type MediaType = 'audio' | 'video' | 'image' | 'document' | 'folder';

export interface MediaRow {
  id: string;
  title: string;
  detail: string;
  type: MediaType;
  raw?: AudioItem | VideoItem | ImageItem | DocumentItem | Folder;
}

export interface ProbeError {
  code?: string;
  message: string;
}

const sort: SortOptions = { field: SortField.DateAdded, order: SortOrder.Descending };
const folderSort: SortOptions = { field: SortField.Name, order: SortOrder.Ascending };
const pagination: PaginationOptions = { limit: 50 };

export const formatDuration = (seconds: number): string => {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const remainder = total % 60;

  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
};

export const formatSize = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ['KB', 'MB', 'GB'] as const;
  let value = bytes / 1024;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(1)} ${units[unitIndex]}`;
};

const loaders: Record<MediaCategory, () => Promise<MediaRow[]>> = {
  music: async () => {
    const items = await getAudio(sort, undefined, pagination);

    return items.map((item) => ({
      id: item.id,
      title: item.title || item.displayName || 'Untitled',
      detail: `${item.artist || 'Unknown artist'} · ${formatDuration(item.duration)}`,
      type: 'audio' as MediaType,
      raw: item as AudioItem,
    }));
  },
  videos: async () => {
    const items = await getVideos(sort, undefined, pagination);

    return items.map((item) => ({
      id: item.id,
      title: item.title || item.displayName || 'Untitled',
      detail: `${item.resolution || 'Unknown resolution'} · ${formatSize(item.size)}`,
      type: 'video' as MediaType,
      raw: item as VideoItem,
    }));
  },
  folders: async () => {
    const items = await getFolders(folderSort, undefined, pagination);

    return items.map((item) => ({
      id: item.id,
      title: item.name || item.path,
      detail: `${item.fileCount} files · ${formatSize(item.totalSize)}`,
      type: 'folder' as MediaType,
      raw: item as Folder,
    }));
  },
};

export const loadMedia = (category: MediaCategory): Promise<MediaRow[]> => loaders[category]();

export const searchMedia = async (query: string): Promise<MediaRow[]> => {
  const result = await search({
    query,
    types: ['audio', 'video', 'image', 'document'],
    pagination,
  });

  return [
    ...result.audio.map((item) => ({
      id: `audio:${item.id}`,
      title: item.title || item.displayName || 'Untitled',
      detail: `Audio · ${item.artist || 'Unknown artist'}`,
      type: 'audio' as MediaType,
      raw: item as AudioItem,
    })),
    ...result.videos.map((item) => ({
      id: `video:${item.id}`,
      title: item.title || item.displayName || 'Untitled',
      detail: `Video · ${item.resolution || 'Unknown resolution'}`,
      type: 'video' as MediaType,
      raw: item as VideoItem,
    })),
    ...result.images.map((item) => ({
      id: `image:${item.id}`,
      title: item.displayName || item.title || 'Untitled',
      detail: `Image · ${formatSize(item.size)}`,
      type: 'image' as MediaType,
      raw: item as ImageItem,
    })),
    ...result.documents.map((item) => ({
      id: `document:${item.id}`,
      title: item.name || item.title || 'Untitled',
      detail: `Document · ${formatSize(item.size)}`,
      type: 'document' as MediaType,
      raw: item as DocumentItem,
    })),
  ];
};

export const normalizeError = (error: unknown): ProbeError => {
  if (typeof error === 'object' && error !== null) {
    const candidate = error as { code?: unknown; message?: unknown };

    return {
      code: typeof candidate.code === 'string' ? candidate.code : undefined,
      message:
        typeof candidate.message === 'string'
          ? candidate.message
          : 'Could not read this category from the media store.',
    };
  }

  return { message: 'Could not read this category from the media store.' };
};

export const buildDetailData = (row: MediaRow) => {
  const base = {
    id: row.id,
    title: row.title,
    subtitle: row.detail,
    details: [] as { label: string; value: string }[],
  };

  if (!row.raw) {
    return base;
  }

  const r = row.raw;

  switch (row.type) {
    case 'audio': {
      const a = r as AudioItem;
      base.details.push(
        { label: 'Artist', value: a.artist || 'Unknown' },
        { label: 'Album', value: a.album || 'Unknown' },
        { label: 'Duration', value: formatDuration(a.duration) },
        { label: 'Size', value: formatSize(a.size) },
        { label: 'Type', value: a.mimeType },
        { label: 'Track', value: a.trackNumber > 0 ? String(a.trackNumber) : '—' },
        { label: 'Year', value: a.year > 0 ? String(a.year) : '—' },
        { label: 'Genre', value: a.genre || '—' }
      );
      break;
    }
    case 'video': {
      const v = r as VideoItem;
      base.details.push(
        { label: 'Resolution', value: v.resolution || 'Unknown' },
        { label: 'Duration', value: formatDuration(v.duration) },
        { label: 'Size', value: formatSize(v.size) },
        { label: 'Type', value: v.mimeType },
        { label: 'Width × Height', value: `${v.width} × ${v.height}` },
        { label: 'Frame rate', value: v.frameRate ? `${v.frameRate} fps` : '—' }
      );
      break;
    }
    case 'image': {
      const i = r as ImageItem;
      base.details.push(
        { label: 'Dimensions', value: `${i.width} × ${i.height}` },
        { label: 'Size', value: formatSize(i.size) },
        { label: 'Type', value: i.mimeType },
        {
          label: 'Camera',
          value: i.cameraMake ? `${i.cameraMake} ${i.cameraModel || ''}`.trim() : '—',
        },
        { label: 'Date taken', value: i.dateTaken ? new Date(i.dateTaken).toLocaleString() : '—' }
      );
      break;
    }
    case 'document': {
      const d = r as DocumentItem;
      base.details.push(
        { label: 'Name', value: d.name },
        { label: 'Size', value: formatSize(d.size) },
        { label: 'Type', value: d.mimeType },
        { label: 'Extension', value: d.extension },
        { label: 'Path', value: d.relativePath }
      );
      break;
    }
    case 'folder': {
      const f = r as Folder;
      base.details.push(
        { label: 'Path', value: f.path },
        { label: 'Files', value: String(f.fileCount) },
        { label: 'Total size', value: formatSize(f.totalSize) }
      );
      break;
    }
  }

  return base;
};
