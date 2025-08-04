import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencypractice'
})
export class CurrencypracticePipe implements PipeTransform {

  transform(value: number):string {
    if(!value) return '';
    const converteddata  =(value/85)
    return `$${converteddata} USD`
  }
  //   transform(value: number): string {
//     if (!value) return '';
//     const convertedValue = (value / 86).toFixed(2);
//     return `$${convertedValue} USD`;
//   }

}



// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'currencyPipe'
// })
// export class CurrencyPipePipe implements PipeTransform {

//   // transform(value: any, ...args: any[]) {
//   //   console.log("Pipe",value);
//   //   value = value/5;
//   //   console.log("Pipe in doller",value);
//   //   return null;
//   // }
//   transform(value: number): string {
//     if (!value) return '';
//     const convertedValue = (value / 86).toFixed(2);
//     return `$${convertedValue} USD`;
//   }

// }