declare global {
  interface Window {
    LogRocket: {
      init: (appId: string, options?: any) => void
      identify: (userId: string, traits?: Record<string, any>) => void
      track: (eventName: string, properties?: Record<string, any>) => void
      captureException: (error: Error, options?: any) => void
      captureMessage: (message: string, options?: any) => void
      getSessionURL: (callback: (url: string) => void) => void
      log: (...args: any[]) => void
      warn: (...args: any[]) => void
      error: (...args: any[]) => void
    }
  }
}

export {}