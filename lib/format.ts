/** 5490 → «5 490 ₽» (неразрывные пробелы, как в брендбуке) */
export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value).replace(/\s/g, " ")} ₽`;
}
