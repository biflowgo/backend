import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';
import { Response } from 'express';
import { EntityNotFoundException } from 'src/shared/domain/entity-not-found.exception';

@Catch(EntityNotFoundException)
export class EntityNotFoundFilter implements ExceptionFilter {
  catch(exception: EntityNotFoundException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const httpException = new NotFoundException(exception.message);
    response
      .status(httpException.getStatus())
      .json(httpException.getResponse());
  }
}
