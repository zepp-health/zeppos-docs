declare namespace HmWearableProgram {
  namespace MobileSide {
    namespace SideService {
      type OptionalInterface<T> = { [K in keyof T]?: T[K] }
      type SideServiceOptions<TCustom extends CustomOption = CustomOption> = Partial<ILifeCycle> &
        TCustom

      type SideServiceInstance<TCustom extends CustomOption = CustomOption> =
        OptionalInterface<ILifeCycle> & InstanceProperties & TCustom

      interface ILifeCycle {
        onInit: (...args: any[]) => void
        onRun: (...args: any[]) => void
        onDestroy: (...args: any[]) => void
        onError: (...args: any[]) => void
      }

      interface InstanceProperties {
        _options: SideServiceOptions
      }

      type CustomOption = Record<string, any>

      type Constructor = {
        (opts: SideServiceOptions): void
      }
    }
  }
}

declare let AppSideService: HmWearableProgram.MobileSide.SideService.Constructor
/**
 * Public Side Service (`app-side`) runtime APIs aligned with docs.zepp.com/docs/reference/side-service-api/.
 * Intentionally excludes internal bridge helpers and unconfirmed runtime modules.
 */
declare namespace ZeppSideServiceApi {
  interface FetchOptions {
    url: string
    method?: string
    headers?: Record<string, string>
    body?: string | ArrayBuffer | Record<string, unknown>
  }

  interface FetchResponse<T = any> {
    status: number
    statusText?: string
    headers?: Record<string, string>
    body: T
  }

  interface PeerSocket {
    addListener(event: 'message' | 'open' | 'close' | 'error' | string, callback: (payload: any) => void): void
    removeListener(event: string, callback?: (payload: any) => void): void
    send(data: ArrayBuffer | Uint8Array | any): void
  }

  interface SettingsStorageChangeEvent {
    key: string
    newValue: string | null
    oldValue: string | null
  }

  interface SettingsStorage {
    readonly length: number
    setItem(key: string, value: string): void
    getItem(key: string): string | null
    removeItem(key: string): void
    clear(): void
    toObject(): Record<string, any>
    addListener(event: 'change', listener: (event: SettingsStorageChangeEvent) => void): void
    removeListener(event: 'change', listener: (event: SettingsStorageChangeEvent) => void): void
  }

  interface LaunchReasons {
    fileTransfer?: boolean
    appWakeup?: boolean
    [key: string]: any
  }

  interface FileObject {
    readonly sessionId: string
    readonly fileName: string
    readonly filePath: string
    readonly params?: Record<string, any>
    readonly readyState: 'pending' | 'transferring' | 'transferred' | 'error' | 'canceled' | string
    on(eventName: 'progress' | 'change', callback: (event: any) => void): void
    off(eventName: 'progress' | 'change', callback?: (event: any) => void): void
  }

  interface OutboxOptions {
    appId?: number
    compress?: boolean
  }

  interface Outbox {
    enqueueFile(fileName: string, params?: Record<string, any>, opts?: OutboxOptions): FileObject
    cancel(fileObject: FileObject): boolean
  }

  interface Inbox {
    getNextFile(): FileObject | undefined
    on(eventName: 'file', callback: (file?: FileObject) => void): void
    off(eventName: 'file', callback?: (file?: FileObject) => void): void
  }

  interface LocalFileTransferMode {
    readonly UNKNOWN: -1
    readonly AUTO: 0
    readonly BT: 1
    readonly WIFI: 2
    readonly FTP: 21
    readonly HTTP: 22
  }

  type LocalTransferConnectState =
    | 'disconnected'
    | 'connecting'
    | 'connected'
    | 'connect_error'
    | 'disconnect_error'
    | 'error'
    | 'init'
    | 'disconnecting'

  interface LocalTransferConnectOptions {
    timeout?: number
    mode?: number
  }

  interface LocalTransferTaskOptions {
    taskId: string
    filePath: string
    params?: string
    appId?: number
    options?: {
      compress: boolean
    }
  }

  interface LocalFileObject {
    readonly taskId: string
    readonly type: 'sender' | 'receiver' | 'unknown'
    readonly code: number
    readonly errMsg: string
    readonly fileName?: string
    readonly filePath?: string
    readonly url?: string
    readonly params: Record<string, unknown>
    readonly fileSize?: number
    readonly readyState: 'init' | 'pending' | 'transferring' | 'transferred' | 'error' | 'canceled' | string
    cancel(): boolean
    on(eventName: 'progress' | 'change', callback: (event: any) => void): void
    off(eventName: 'progress' | 'change', callback?: (event: any) => void): void
  }

  interface LocalOutbox {
    readonly readyState: LocalTransferConnectState
    readonly mode: number
    readonly Mode: LocalFileTransferMode
    isAvailable(): Promise<unknown>
    enqueueFile(fileName: string, params?: Record<string, unknown>, opts?: OutboxOptions): LocalFileObject
    cancel(fileObject: LocalFileObject): boolean
    getTaskInfo(fileObject: LocalFileObject): Promise<unknown>
    getAllTasks(): Promise<unknown>
    connect(opts: LocalTransferConnectOptions): Promise<unknown>
    disconnect(): Promise<unknown>
    getStatus(): Promise<unknown>
  }

  interface SideLocalTransferFile {
    getOutbox(): LocalOutbox
    isAvailable(): Promise<unknown>
    connect(opts: LocalTransferConnectOptions): Promise<unknown>
    disconnect(): Promise<unknown>
    getStatus(): Promise<unknown>
    transferFile(opts: LocalTransferTaskOptions): Promise<unknown>
    cancelTransferFile(taskId: string): Promise<unknown>
    cancelAllTransferFile(): Promise<unknown>
    getTaskInfo(taskId: string): Promise<unknown>
    getAllTasks(): Promise<unknown>
  }

  interface DownloadFileOptions {
    url: string
    timeout: number
    headers?: Record<string, string>
    filePath?: string
  }

  interface DownloadProgressEvent {
    progress: number
    total: number
    loaded: number
  }

  interface DownloadSuccessEvent {
    filePath?: string
    tempFilePath?: string
    statusCode: number
  }

  interface DownloadFailEvent {
    code: number
    message: string
  }

  interface DownloadTask {
    cancel(): void
    onProgress?: (event: DownloadProgressEvent) => void
    onSuccess?: (event: DownloadSuccessEvent) => void
    onFail?: (event: DownloadFailEvent) => void
    onComplete?: () => void
  }

  interface ImageConvertOptions {
    filePath: string
    targetFilePath?: string
  }

  interface ImageConvertResult {
    filePath: string
    targetFilePath: string
    options: {
      size: number
    }
  }

  interface FsFileStat {
    isDirectory: boolean
    isFile: boolean
    size: number
    /** Unix timestamp in milliseconds. */
    createdAt: number
    /** Unix timestamp in milliseconds. */
    updatedAt: number
  }

  interface FsDirEntry {
    name: string
    isDirectory: true
    isFile: false
    /** Unix timestamp in milliseconds. */
    createdAt: number
    /** Unix timestamp in milliseconds. */
    updatedAt: number
  }

  interface FsFileEntry extends FsFileStat {
    name: string
    isDirectory: false
    isFile: true
  }

  interface FsReadFileOptions {
    encoding?: 'base64' | 'hex' | string
    [key: string]: unknown
  }

  interface FsDirectoryOptions {
    recursive?: boolean
  }

  interface FsRemoveResult {
    code: number
    message: string
  }

  interface SideFs {
    read(fileName: string, opts?: unknown): Promise<ArrayBuffer>
    remove(fileName: string): FsRemoveResult
    readFile(filePath: string, options?: FsReadFileOptions): Promise<ArrayBuffer>
    writeFile(filePath: string, data: ArrayBuffer, options?: Record<string, unknown>): Promise<Record<string, unknown>>
    removeFile(filePath: string): Promise<FsRemoveResult>
    stat(filePath: string): Promise<FsFileStat>
    copyFile(srcPath: string, destPath: string): Promise<[]>
    rename(oldPath: string, newPath: string): Promise<[]>
    mkdir(path: string, options?: FsDirectoryOptions): Promise<[]>
    rmdir(path: string, options?: FsDirectoryOptions): Promise<[]>
    readdir(path: string): Promise<Array<FsDirEntry | FsFileEntry>>
  }

  interface SideLogger {
    log(...args: unknown[]): void
    debug(...args: unknown[]): void
    info(...args: unknown[]): void
    warn(...args: unknown[]): void
    error(error: Error, message?: string, ...extras: unknown[]): void
    error(message: string, ...extras: unknown[]): void
    fatal(error: Error, message?: string, ...extras: unknown[]): void
    fatal(message: string, ...extras: unknown[]): void
    getLogger(key: string, opts?: { name?: string }): SideLogger
  }
}

declare function fetch<T = any>(urlOrOptions: string | ZeppSideServiceApi.FetchOptions): Promise<ZeppSideServiceApi.FetchResponse<T>>
declare const messaging: { peerSocket: ZeppSideServiceApi.PeerSocket }
declare const settings: { settingsStorage: ZeppSideServiceApi.SettingsStorage }
declare const settingsStorage: ZeppSideServiceApi.SettingsStorage
declare const sideService: { launchReasons: ZeppSideServiceApi.LaunchReasons }
declare const fs: ZeppSideServiceApi.SideFs
declare const Logger: ZeppSideServiceApi.SideLogger
declare const transferFile: {
  getOutbox(): ZeppSideServiceApi.Outbox
  getInbox(): ZeppSideServiceApi.Inbox
}
declare const localTransferFile: ZeppSideServiceApi.SideLocalTransferFile
declare const network: {
  downloader: {
    downloadFile(options: ZeppSideServiceApi.DownloadFileOptions): ZeppSideServiceApi.DownloadTask
  }
}
declare const image: {
  convert(options: ZeppSideServiceApi.ImageConvertOptions): Promise<ZeppSideServiceApi.ImageConvertResult>
}

