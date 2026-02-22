import JSZip from 'jszip';

const STORAGE_KEY = 'yh_files';
const ANIMATIONS_KEY = 'yh_animations';

export interface StoredFile {
  id: string;
  name: string;
  data: ArrayBuffer;
  type: string;
  uploadedAt: string;
}

export interface StoredAnimation {
  id: string;
  fileId: string;
  prompt: string;
  data: ArrayBuffer;
  createdAt: string;
}

/**
 * 파일을 IndexedDB에 저장합니다.
 */
export const saveFile = async (file: File): Promise<StoredFile> => {
  const id = `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const arrayBuffer = await file.arrayBuffer();
  const ext = file.name.split('.').pop()?.toLowerCase() || '';

  const storedFile: StoredFile = {
    id,
    name: file.name,
    data: arrayBuffer,
    type: ext,
    uploadedAt: new Date().toISOString(),
  };

  // IndexedDB에 저장
  const db = await openDB();
  const tx = db.transaction(STORAGE_KEY, 'readwrite');
  const store = tx.objectStore(STORAGE_KEY);
  await store.add(storedFile);

  return storedFile;
};

/**
 * 저장된 파일 목록을 조회합니다.
 */
export const listFiles = async (): Promise<StoredFile[]> => {
  const db = await openDB();
  const tx = db.transaction(STORAGE_KEY, 'readonly');
  const store = tx.objectStore(STORAGE_KEY);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

/**
 * 파일을 삭제합니다.
 */
export const deleteFile = async (id: string): Promise<void> => {
  const db = await openDB();
  const tx = db.transaction(STORAGE_KEY, 'readwrite');
  const store = tx.objectStore(STORAGE_KEY);
  await store.delete(id);
};

/**
 * ZIP 파일을 압축 해제합니다.
 */
export const extractZip = async (arrayBuffer: ArrayBuffer): Promise<ArrayBuffer[]> => {
  const zip = new JSZip();
  await zip.loadAsync(arrayBuffer);

  const files: ArrayBuffer[] = [];
  for (const [, file] of Object.entries(zip.files)) {
    if (!file.dir) {
      const data = await file.async('arraybuffer');
      files.push(data);
    }
  }

  return files;
};

/**
 * 애니메이션을 저장합니다.
 */
export const saveAnimation = async (
  fileId: string,
  prompt: string,
  data: ArrayBuffer
): Promise<StoredAnimation> => {
  const id = `anim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const animation: StoredAnimation = {
    id,
    fileId,
    prompt,
    data,
    createdAt: new Date().toISOString(),
  };

  const db = await openDB();
  const tx = db.transaction(ANIMATIONS_KEY, 'readwrite');
  const store = tx.objectStore(ANIMATIONS_KEY);
  await store.add(animation);

  return animation;
};

/**
 * 저장된 애니메이션 목록을 조회합니다.
 */
export const listAnimations = async (): Promise<StoredAnimation[]> => {
  const db = await openDB();
  const tx = db.transaction(ANIMATIONS_KEY, 'readonly');
  const store = tx.objectStore(ANIMATIONS_KEY);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

/**
 * 애니메이션을 삭제합니다.
 */
export const deleteAnimation = async (id: string): Promise<void> => {
  const db = await openDB();
  const tx = db.transaction(ANIMATIONS_KEY, 'readwrite');
  const store = tx.objectStore(ANIMATIONS_KEY);
  await store.delete(id);
};

/**
 * IndexedDB를 엽니다.
 */
let db: IDBDatabase | null = null;

const openDB = async (): Promise<IDBDatabase> => {
  if (db) return db;

  return new Promise((resolve, reject) => {
    const request = indexedDB.open('yh_db', 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;
      if (!database.objectStoreNames.contains(STORAGE_KEY)) {
        database.createObjectStore(STORAGE_KEY, { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains(ANIMATIONS_KEY)) {
        database.createObjectStore(ANIMATIONS_KEY, { keyPath: 'id' });
      }
    };
  });
};

/**
 * 파일을 다운로드합니다.
 */
export const downloadFile = (data: ArrayBuffer, fileName: string) => {
  const blob = new Blob([data]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
