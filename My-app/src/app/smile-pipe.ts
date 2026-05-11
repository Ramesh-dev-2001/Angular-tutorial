import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'smile',
})
export class SmilePipe implements PipeTransform {
  transform(value: string): string {
    return value + '❤️';
  }
}
