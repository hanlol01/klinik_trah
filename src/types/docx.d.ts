declare module "docxtemplater" {
  export default class Docxtemplater {
    constructor(zip: any, options?: any);
    setData(data: Record<string, any>): void;
    render(): void;
    getZip(): { generate: (opts: any) => Blob };
  }
}

declare module "pizzip" {
  export default class PizZip {
    constructor(data?: ArrayBuffer | Uint8Array | string);
  }
}

declare module "file-saver" {
  export function saveAs(data: Blob, filename?: string, options?: any): void;
}

// Static asset imports via Vite
declare module "*.docx?url" {
  const url: string;
  export default url;
}
declare module "*.docx" {
  const url: string;
  export default url;
}

