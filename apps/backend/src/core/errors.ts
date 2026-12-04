import { StatusCodes } from "http-status-codes";

export type ServerErrorOptions = {
  statusCode?: number;
  code?: string;
  cause?: unknown;
};

export class ServerError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  public constructor(message: string, options?: ServerErrorOptions) {
    super(
      message,
      options?.cause !== undefined ? { cause: options.cause } : undefined,
    );
    this.name = `ServerError`;
    this.statusCode = options?.statusCode ?? StatusCodes.INTERNAL_SERVER_ERROR;
    this.code = options?.code ?? `INTERNAL_SERVER_ERROR`;
  }
}
