class MyNumber extends Number {
  private currencyFormatter = Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    notation: 'compact',
  });

  private shortFormatter = Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  });

  private numberFormatter = Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
  });

  format(hideCurrencyIcon = false) {
    if (Number.isNaN(this.valueOf())) {
      return '--';
    }
    if (hideCurrencyIcon) {
      return this.numberFormatter.format(this.valueOf());
    } else if (Math.abs(this.valueOf()) >= 1_00_000) {
      return this.currencyFormatter.format(this.valueOf());
    } else {
      return this.shortFormatter.format(this.valueOf());
    }
  }

  plus(anotherStringOrNumber: string | number | undefined): MyNumber {
    const parsed = new MyNumber(anotherStringOrNumber);
    const result = +this + +parsed;
    return new MyNumber(result);
  }

  minus(anotherStringOrNumber: string | number | undefined): MyNumber {
    const parsed = new MyNumber(anotherStringOrNumber);
    const result = +this - +parsed;
    return new MyNumber(result);
  }

  div(anotherStringOrNumber: string | number | undefined): MyNumber {
    const parsed = new MyNumber(anotherStringOrNumber);
    const result = +this / +parsed;
    return new MyNumber(result);
  }

  times(anotherStringOrNumber: string | number | undefined): MyNumber {
    const parsed = new MyNumber(anotherStringOrNumber);
    const result = +this * +parsed;
    return new MyNumber(result);
  }
}

export const N = (stringOrNumber: string | number | undefined) => {
  return new MyNumber(stringOrNumber);
};
