export enum ApiErrorCodes {
  UNSPECIFIED = 1000,
}

export type ApiErrorResponseType = {
  error?: string
  stackTrace?: string
  errorCode: ApiErrorCodes
}

