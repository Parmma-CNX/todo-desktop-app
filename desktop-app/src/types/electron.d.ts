export interface ElectronAPI {
  ping: () => Promise<string>
  readFile: (
    filePath: string
  ) => Promise<{ success: boolean; content?: string; error?: string }>
  writeFile: (
    filePath: string,
    content: string
  ) => Promise<{ success: boolean; error?: string }>
  onMessage: (callback: (value: string) => void) => void
  platform: string
  versions: {
    node: string
    chrome: string
    electron: string
  }
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
