import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
//  NO es necesario agregar los Pipes al AppModule
// A menos que quieras usar el Pipe de forma global, lo cual se hace en el main.ts
@Injectable()
export class UppercasepipePipe implements PipeTransform {
  transform(value: String) {
    return value.toUpperCase();
  }
}
